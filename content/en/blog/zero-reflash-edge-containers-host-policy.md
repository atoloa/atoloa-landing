---
title: "Zero-Reflash Edge Containers & 180s Anti-Brick Rollback"
draft: true
date: 2026-12-15
lastmod: 2026-12-30
author: "Atoloa Engineering"
tags: ["containers", "edge-fleet", "security", "linux", "watchdog"]
description: "How Atoloa enforces dual-layer container host policies for /dev hardware without reflashing Linux, plus a 180-second anti-brick agent rollback watchdog."
image: "/images/blog/zero-reflash-edge-containers-host-policy.svg"
---

Teams shipping Docker workloads to NVIDIA Jetsons, Raspberry Pis, industrial IPCs, and customer-owned Ubuntu or Debian servers usually get pushed into a bad binary choice:

1. **Reflash every machine onto a proprietary embedded OS** (such as balenaOS) just to get structured container rollouts and recovery — breaking vendor JetPack BSPs, specialized PCIe/CAN kernel drivers, and customer IT mandates that require standard Debian or Ubuntu.
2. **Keep standard Linux and push raw Docker Compose files over SSH**, where engineers casually slap `privileged: true` and `/dev:/dev` into specs to talk to a serial sensor or GPU — and one bad image tag or agent update bricks an appliance five hundred miles from the nearest technician.

Atoloa rejects both compromises. You keep your existing Linux distribution (`amd64`, `arm64`, or `armv7`), keep Docker or Podman untouched, and get **three defense-in-depth engineering primitives** built straight into the platform:

1. A **dual-enforced Container Host Security Policy** (`000016_container_security_policy.up.sql`, `internal/devicecontract/app_admission.go`, `internal/backend/modules/apps/service.go`, `internal/agent/plugins/container/plugin.go`) that denies `privileged`, arbitrary mounts, and unsafe `/dev` nodes by default while safely allowlisting real edge hardware.
2. A **pull-before-stop container swap with automatic previous-container recovery** inside `AppReconciler` (`internal/agent/apps/reconciler.go`).
3. A **180-second / 3-boot-attempt SHA-256 anti-brick watchdog** (`internal/agent/watchdog/watchdog.go`) that restores known-good agent binaries and state snapshots automatically if an upgrade fails to reconnect.

## Why `privileged: true` Is an Unnecessary Edge Antipattern

Almost nobody *wants* privileged containers on field hardware. Engineers turn on `privileged: true` because a PLC collector needs `/dev/ttyUSB0`, an inference box needs `/dev/nvidia0` or `/dev/hailo0`, a camera pipeline needs `/dev/video0`, or a Modbus bridge needs `/srv/plc-data` and host networking for mDNS discovery.

In Atoloa, `DefaultAppAdmissionPolicy()` is strictly fail-closed at its Go zero value: `AllowPrivileged`, `AllowHostNetwork`, `AllowCapAdd`, `AllowUnsafeHostMounts`, and `AllowScripts` are all **`false`**. Even when a tenant opts into controlled hardware access, two immutable guardrails in `internal/devicecontract/app_admission.go` can **never** be overridden by any tenant, application, or cloud policy:

### 1. Permanent Forbidden Host Zones & Runtime Sockets

These host paths and substrings are permanently banned from bind mounts:

- System & runtime roots: `/etc`, `/root`, `/proc`, `/sys`, `/boot`, `/var/run`, `/run`, `/usr`, `/bin`, `/sbin`, `/lib`, `/lib32`, `/lib64`, `/libx32`
- Container & agent state dirs: `/var/lib/docker`, `/var/lib/containerd`, `/var/lib/atoloa`, `/var/lib/atoloa-agent` (plus the agent's live `--data-dir` and `appsRoot` added dynamically via `WithLocalForbiddenHostPaths`)
- Control sockets anywhere in a path: `docker.sock`, `podman.sock`, `containerd.sock`, `crio.sock`
- High-risk `/dev` nodes: `/dev` itself, `/dev/mem`, `/dev/kmem`, `/dev/port`, block storage (`/dev/sd*`, `/dev/nvme*`, `/dev/mmcblk*`, `/dev/loop*`, `/dev/disk/*`, `/dev/mapper/*`, `/dev/dm-*`), `/dev/kvm`, `/dev/fuse`, `/dev/console`, `/dev/ptmx`, `/dev/pts/*`, `/dev/shm/*`, `/dev/vhost-*`

### 2. Controlled Safe Hardware Allowlist (Never Broad `/dev/*`)

To support real robotics, AI boxes, and industrial gateways without opening the door to container escape, Atoloa maintains an explicit allowlist of safe edge hardware families (`safeHardwareDevicePatterns` & `approvedDeviceWildcardPatterns`):

- **Serial / UART**: `/dev/ttyUSB*`, `/dev/ttyACM*`, `/dev/ttyS*`, `/dev/ttyAMA*`, `/dev/ttyTHS*`, `/dev/serial/by-id/*`
- **GPU / NPU / Video**: `/dev/dri*`, `/dev/nvidia*` (`nvidiactl`, `nvidia-uvm`, `nvidia-modeset`, `nvidia-caps`), `/dev/video*`, `/dev/apex_*` (Coral), `/dev/hailo*`, `/dev/rknpu*`
- **Industrial Buses & USB**: `/dev/i2c-*`, `/dev/spidev*`, `/dev/gpiochip*`, `/dev/can*`, `/dev/bus/usb/*`

Broad globs like `/dev/*` are explicitly rejected, and `DeviceMapping` cgroup permissions default to `rw` and **never permit `m` (`mknod`)**.

## Dual Enforcement: Cloud Policy Intersection + Edge Host Re-Verification

Authorizing hardware access uses a strict three-way intersection (`IntersectEffectivePolicy` in `internal/backend/modules/apps/service.go`):

```text
Effective Policy = ServerCeiling ∩ TenantPolicy ∩ ApplicationPolicy
```

1. **Tenant Ceiling (`tenant_container_security_policies`)**: A tenant administrator opts into specific safe host paths (e.g., `/srv/plc-data`), safe device families (e.g., `/dev/ttyUSB*`, `/dev/nvidia*`), or `allow_host_network` in PostgreSQL (protected by `FORCE ROW LEVEL SECURITY` in migration `000016`).
2. **Application Allowlist (`applications`)**: Each application can request only a **subset** of the tenant's ceiling (`ValidateSubPolicy`), so granting `/dev/nvidia*` to your vision inference container never exposes the GPU to your telemetry collector.
3. **Trusted Out-of-Band Delivery to the Edge**: The control plane pushes the tenant's `ContainerSecurityPolicyOverlay` (`container_security_policy`) over the trusted `cfg.plugins.v1.set` channel — **never through the device shadow**, so mutating shadow desired state out-of-band cannot escalate host permissions.
4. **Edge Host Defense-in-Depth**: Before touching Docker or Podman, `AppReconciler.reconcileContainer` re-runs `devicecontract.ValidateContainerSpecOnHost(spec, activePolicy)` locally on the device. For high-assurance environments, setting `ATOLOA_AGENT_LOCKDOWN=true` (`ContainerPlugin.WithLockdown`) instructs the agent to ignore cloud policy overlays altogether and enforce only local `ATOLOA_AGENT_*` environment rules.

When an application mounts inline `config_files` or references secrets (`${secret-ref:<name>}`), `AppReconciler` resolves secret references and materializes read-only files under `<appsRoot>/<slug>/config` **before** computing the SHA-256 spec hash (using `InternalMaterializedPrefixes` so user mounts still cannot touch `/var/lib/atoloa-agent`). That guarantees a secret rotation or config edit changes the hash and triggers a clean container rollout without leaking secrets into server-side `spec_json`.

## Pull-Before-Stop Container Upgrades (No Half-Dead Restarts)

A classic edge-deployment disaster happens when an updater stops the running container first, then tries to `docker pull` a typoed image tag over a flaky 4G link — leaving the factory line dead until someone drives out with a laptop.

In `AppReconciler.upgradeContainer` (`internal/agent/apps/reconciler.go`), managed containers follow an explicit four-step swap:

```text
1. swapper.Pull(newImage)          ──► Fails? Return error. Live container untouched!
2. runtime.Stop(name) + Rename     ──► Running container preserved as "<name>-atoloa-prev"
3. runtime.Run(name, newSpec)      ──► Starts new container with validated host policy
4. Outcome branch:
   ├── Success ─► Remove "<name>-atoloa-prev"
   └── Failure ─► Remove broken container → Rename "<name>-atoloa-prev" back → Start previous!
```

Equally important: `reconcileContainer` checks `info.Managed` before upgrading or undeploying. Atoloa will never stomp on pre-existing containers that an operator or vendor installed manually outside the control plane.

## The 180-Second / 3-Boot-Attempt Anti-Brick Watchdog

Container swaps protect your workloads, but what protects **`atoloa-agent` itself** when you upgrade the agent binary or apply a breaking local config change on a remote host?

Package `internal/agent/watchdog/watchdog.go` implements a deterministic anti-brick safety net with two hard constants:

- **`DefaultHealthDeadline = 180 * time.Second`**
- **`DefaultMaxBootAttempts = 3`**

Here is how the lifecycle runs inside `<dataDir>/rollback/`:

1. **Snapshot & Arm (`StageUpgrade` or Auto-Detection)**: Before an upgrade restarts the agent — and even automatically on boot if the running binary's SHA-256 differs from `KnownGoodBinarySHA` in `state.json` — the watchdog ensures verified snapshots exist for `atoloa-agent.good`, `config.json.good`, and `shadow.json.good`, records `known_good_binary_sha256`, and arms a 180-second countdown.
2. **Crash-Loop & Deadline Guard (`Start`)**: Every boot increments `BootAttempts` atomically in `state.json`. If the candidate crash-loops past **3 boot attempts** or fails to reach healthy state before the **180-second** deadline expires, `Rollback` fires immediately.
3. **Careful Definition of "Healthy" (`MarkHealthy`)**: The watchdog disarms and promotes the new binary to known-good only after the agent connects over mTLS, authenticates, and completes its **first full shadow sync round trip** (receiving desired state, running reconcile, and reporting state back). Notice a deliberate design boundary documented in `watchdog.go`: *whether an individual app container inside desired state failed to start is reported to the server and does NOT trigger an agent rollback* — because you want a reachable agent to diagnose and fix a broken app, not an endless agent rollback loop.
4. **Atomic SHA-256 Verified Restore (`Rollback`)**: Before restoring, `hasVerifiedBackupLocked()` recomputes the SHA-256 of `atoloa-agent.good` against `KnownGoodBinarySHA`. It then atomically restores `config.json` and `shadow.json` first (so binary and state match), atomically replaces the binary (`0o755`), logs `last_rollback_reason` and `last_rolled_back_version` in `state.json`, and restarts clean.

(Note an honest operational detail: this anti-brick watchdog protects agent upgrades and config transitions on the host, including externally replaced binaries; Atoloa does not claim one-click cloud-pushed OS or agent OTA updates yet.)

### Concrete Example: Passing `/dev/nvidia0` and `/srv/models` Safely

Suppose an OEM deploys two containers onto a fleet of Jetson Orin boxes running standard Ubuntu + JetPack: `vision-worker` (needs GPU inference and read-only weights in `/srv/models`) and `modbus-bridge` (needs `/dev/ttyUSB0` only).

1. **Tenant policy ceiling (`tenant_container_security_policies`)** authorizes `allowed_host_paths: ["/srv/models"]` and `allowed_device_paths: ["/dev/nvidia*", "/dev/ttyUSB*"]`, keeping `allow_host_network: false`.
2. The control plane syncs that tenant ceiling over `cfg.plugins.v1.set` as a `ContainerSecurityPolicyOverlay`:

```json
{
  "allow_host_network": false,
  "allowed_host_paths": ["/srv/models"],
  "allowed_device_paths": ["/dev/nvidia*", "/dev/ttyUSB*"],
  "policy_version": 4
}
```

3. **Per-application subset (`applications`)** grants `vision-worker` only `["/srv/models"]` + `["/dev/nvidia*"]`, and grants `modbus-bridge` only `["/dev/ttyUSB*"]`. If a misconfigured `modbus-bridge` release tries to mount `/dev/nvidia0`, `/etc/shadow`, or `/var/run/docker.sock`, `apps/service.go` rejects the version at cloud admission (`ErrAppSpecPolicyDenied`) — and even if a shadow payload were tampered out-of-band, `ValidateContainerSpecOnHost` on the Jetson rejects it before Docker ever sees the spec.

### Inspecting Watchdog State on Disk (`<dataDir>/rollback/state.json`)

Operators auditing an edge upgrade can inspect the exact persisted watchdog record in `<dataDir>/rollback/state.json` (defined in `internal/agent/watchdog/watchdog.go`):

```json
{
  "known_good_version": "0.14.2",
  "known_good_binary_sha256": "9c3f8a7d...e104",
  "pending": false,
  "last_healthy_at": "2026-12-15T04:12:08Z",
  "last_rollback_at": "2026-12-15T04:08:51Z",
  "last_rollback_reason": "agent failed to complete cloud sync within 3m0s",
  "last_rolled_back_version": "0.14.3-rc1"
}
```

Notice how explicit that post-mortem trail is: when a bad candidate triggers a rollback after 180 seconds or 3 crash-loop boots, the restored `0.14.2` agent comes back online with `last_rollback_reason` and `last_rolled_back_version` preserved on disk so your team knows immediately why the host recovered itself.

## Zero-Reflash Linux vs. Custom OS Platforms

| Dimension | Custom Embedded OS (e.g. balenaOS) | Raw SSH + Docker Compose | Atoloa Zero-Reflash Agent |
| :--- | :--- | :--- | :--- |
| **Keep Ubuntu / Debian / JetPack** | No (requires full disk reflash) | Yes | **Yes (single outbound binary)** |
| **Default Container Isolation** | Compose-defined (often `privileged`) | Unenforced | **Fail-closed (`privileged: false`) + `/dev` allowlist** |
| **Upgrade Failure Recovery** | Host OS A/B partition rollback | Manual SSH recovery | **Pull-before-stop swap + 180s SHA-256 watchdog** |
| **Platform Scope** | Dedicated Linux SBCs | Any SSH host | **Containers on Linux (`amd64`/`arm64`/`armv7`); remote access on Linux/macOS/Win** |

## Deploy Safely Without Touching Your Base Image

If your hardware already ships with Ubuntu, Debian, JetPack, or Raspberry Pi OS, you do not need to rebuild your golden image just to run governed containers at the edge. Enroll up to 10 Linux nodes on the permanent Free tier, test dual-layer `/dev` allowlists, and watch pull-before-stop swaps recover cleanly from a deliberately broken image tag.

- Compare architecture trade-offs in [Atoloa vs balena](/compare/balena/).
- Pair governed containers with isolated customer dashboards on [B2B2X Customer Portals](/solutions/b2b2x-customer-portals/) and [Remote Access](/solutions/remote-access/).
- Grab the Linux installer on [Download](/download/), review [Pricing](/pricing/), or [book a 15-minute Fleet Pilot](/contact/#pilot) to validate your exact `/dev` hardware requirements.
