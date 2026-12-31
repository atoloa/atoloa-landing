#!/usr/bin/env node
/**
 * Production build OpSec, privacy, draft-asset, and security-header audit gate
 * for atoloa.com (Hugo output in ./public).
 *
 * Zero external dependencies. Runs as part of `npm run audit:dist` and `npm run workers:build`.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'public');
const CONTENT = path.join(ROOT, 'content');
const STATIC = path.join(ROOT, 'static');
const WRANGLER = path.join(ROOT, 'wrangler.jsonc');

const TEXT_EXTS = new Set(['.html', '.htm', '.js', '.mjs', '.cjs', '.css', '.svg', '.xml', '.json', '.txt']);
const NON_EXEC_SCRIPT_TYPES = new Set([
  'application/ld+json',
  'application/json',
  'importmap',
  'speculationrules',
  'text/template',
  'text/x-template',
  'text/html',
  'text/plain',
]);

const failures = [];

function fail(category, file, detail) {
  failures.push({ category, file, detail });
}

function rel(p) {
  return path.relative(ROOT, p).split(path.sep).join('/');
}

function walk(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full, acc);
    } else if (entry.isFile()) {
      acc.push(full);
    }
  }
  return acc;
}

function stripJsonc(raw) {
  let out = '';
  let inStr = false;
  let escape = false;
  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    if (inStr) {
      out += ch;
      if (escape) escape = false;
      else if (ch === '\\') escape = true;
      else if (ch === '"') inStr = false;
      continue;
    }
    if (ch === '"') {
      inStr = true;
      out += ch;
    } else if (ch === '/' && raw[i + 1] === '/') {
      i += 2;
      while (i < raw.length && raw[i] !== '\n') i++;
      if (i < raw.length) out += '\n';
    } else if (ch === '/' && raw[i + 1] === '*') {
      i += 2;
      while (i + 1 < raw.length && !(raw[i] === '*' && raw[i + 1] === '/')) i++;
      i += 1;
    } else {
      out += ch;
    }
  }
  return out.replace(/,(\s*[}\]])/g, '$1');
}

function snippetAround(text, idx, len) {
  const start = Math.max(0, idx - 40);
  const end = Math.min(text.length, idx + len + 60);
  return text.slice(start, end).replace(/\s+/g, ' ').trim();
}

function parseHeadersBlocks(raw) {
  const blocks = new Map();
  let current = null;
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    if (!/^\s/.test(line) && !trimmed.includes(':')) {
      current = trimmed;
      if (!blocks.has(current)) blocks.set(current, new Map());
    } else if (current && trimmed.includes(':')) {
      const sep = trimmed.indexOf(':');
      const key = trimmed.slice(0, sep).trim().toLowerCase();
      const val = trimmed.slice(sep + 1).trim();
      blocks.get(current).set(key, val);
    }
  }
  return blocks;
}

function parseCsp(csp) {
  const directives = new Map();
  for (const part of csp.split(';')) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    const tokens = trimmed.split(/\s+/);
    directives.set(tokens[0].toLowerCase(), tokens.slice(1));
  }
  return directives;
}

// 1. Verify required build outputs exist
if (!fs.existsSync(DIST)) {
  console.error(`FAIL: build directory not found: ${DIST}`);
  process.exit(1);
}

for (const requiredRel of [
  'index.html',
  'zh/index.html',
  '_headers',
  '.well-known/security.txt',
  'llms.txt',
  'llms-full.txt',
  'zh/llms.txt',
  'zh/llms-full.txt',
]) {
  const p = path.join(DIST, requiredRel);
  if (!fs.existsSync(p)) {
    fail('missing-artifact', `public/${requiredRel}`, 'Required production build file is missing');
  }
}

// 2. Closed-source OpSec, internal binary, route, threshold & brand denylist
const OPSEC_RULES = [
  { label: 'Parent brand (Grainpeak)', re: /\bgrainpeak\b/i },
  { label: 'Legacy brand / domain', re: /(?:\bweave\.yun\b|\bedge\.atoloa\.com\b|\badmin\.atoloa\.com\b|\bweave-agent\b|\bWEAVE_[A-Z0-9_]+\b|\bweave_(?:device|fleet|tenant)_|weave:\/\/)/i },
  { label: 'Internal key prefix', re: /\b(?:skd|map|moa|flt|clm)_[a-z0-9]*/i },
  { label: 'Row-Level Security / RLS', re: /(?:row[- ]level security|\bPG_RLS\b|\bTENANT_RLS\b|\bRLS\b|行级安全)/ },
  { label: 'Backend data/queue/observability stack', re: /\b(?:redis|nats|jetstream|victoriametrics|victorialogs|vmalert|alertmanager|cloudflare\s*r2|connectrpc|wireguard-go|gvisor|netstack|yamux)\b/i },
  { label: 'Offline GeoIP database brand', re: /\b(?:db-?ip(?:\s+city\s+lite)?|maxmind\s+geolite)\b/i },
  { label: 'Internal daemon/binary/framework', re: /\b(?:atoloa-(?:connector|proxy|relay|netd)|NEPacketTunnelProvider)\b/i },
  { label: 'Compiler/runtime fingerprint', re: /(?:\bstatic\s+go\b|静态\s*go|\bcgo_enabled\b|\bgomips\b|\bgoroutines?\b)/i },
  { label: 'Console UI lib (xterm.js)', re: /\bxterm\.js\b/i },
  { label: 'Reserved super_admin term', re: /(?:\bsuper[_-]admin\b|平台超管)/i },
  { label: 'Internal protocol/probe identifier', re: /(?:Noise_IKhfs|\bDISCO\b)/ },
  { label: 'Internal route literal', re: /(?:\/api\/v1\/(?:plugins|metrics|alerts|billing\/webhooks|cli\/download|agent\/download)\/|\/auth\/sso\/\*|\/oauth\/mcp\/\*|\/ai-ops\b)/i },
  { label: 'Exact CRL/revocation reload interval', re: /(?:reloaded\s+every\s+\d+\s*(?:min|minute|minutes|sec|seconds)\b|每\s*\d+\s*分钟刷新)/i },
  { label: 'Exact access/refresh token TTL', re: /(?:(?:jwt|access\s+token|访问令牌)[^。\n.]{0,45}\b\d+\s*(?:min|minutes|hour|hours|分钟|小时)|(?:refresh\s+(?:token|session)s?|刷新(?:令牌|会话))[^。\n.]{0,45}\b\d+\s*(?:day|days|天))/i },
  { label: 'Exact DERP throttle/block threshold', re: /(?:\b128\s*kbps\b|hard-blocks?\s+at\s+105%|100%[–-]105%|between\s+100%\s+and\s+105%)/i },
  { label: 'Binary framing / anti-storm / watchdog / approval TTL spec', re: /(?:\b50\s*msgs?\s*\/\s*25\s*ms\b|BATCH:\s*50\s*\/\s*25\s*ms|4B\s*len\s*\+\s*4B\s*CRC32|256\s*KiB\s*segments|MAX\s*BOOTS:\s*\d|15\s*MIN\s*DEFAULT\s*APPROVAL\s*TTL)/i },
  { label: 'Cloud IMDS IP / exact AWS region', re: /(?:169\.254\.169\.254|fd00:ec2::254|\bus-east-1\b)/i },
  { label: 'Predictable /tmp installer TOCTOU', re: /curl[^\n]*-o\s+\/tmp\/[a-zA-Z0-9._-]+/i },
];

const POSTGRES_RE = /\bpostgres(?:ql)?\b/gi;
const TELEPORT_ALLOW_FILES = new Set([
  'public/compare/teleport/index.html',
  'public/zh/compare/teleport/index.html',
]);
const LLMS_FULL_FILES = new Set([
  'public/llms-full.txt',
  'public/zh/llms-full.txt',
]);

const distFiles = walk(DIST);
let scannedTextFiles = 0;
let scannedHtmlFiles = 0;

for (const fpath of distFiles) {
  const relPath = rel(fpath);
  const ext = path.extname(fpath).toLowerCase();

  // No sourcemaps anywhere in public/
  if (fpath.endsWith('.map')) {
    fail('sourcemap', relPath, 'Production sourcemap (.map) shipped in public/');
    continue;
  }

  if (!TEXT_EXTS.has(ext)) continue;
  scannedTextFiles++;

  const text = fs.readFileSync(fpath, 'utf8');

  if (['.html', '.htm', '.js', '.mjs', '.cjs', '.css'].includes(ext) && /sourceMappingURL/i.test(text)) {
    fail('sourcemap', relPath, 'sourceMappingURL comment present in built asset');
  }

  // HTML-specific checks: generator meta, unconditional analytics, inline scripts
  if (ext === '.html' || ext === '.htm') {
    scannedHtmlFiles++;

    if (/<meta\b[^>]*\bname=["']?generator["']?/i.test(text)) {
      fail('generator-meta', relPath, 'SSG <meta name="generator"> version fingerprint emitted');
    }

    const scriptRe = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
    let m;
    while ((m = scriptRe.exec(text)) !== null) {
      const attrs = m[1] || '';
      const body = (m[2] || '').trim();
      const srcMatch = attrs.match(/\bsrc\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
      const typeMatch = attrs.match(/\btype\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
      const src = srcMatch ? (srcMatch[1] || srcMatch[2] || srcMatch[3] || '') : '';
      const type = (typeMatch ? (typeMatch[1] || typeMatch[2] || typeMatch[3] || '') : '').toLowerCase().split(';')[0].trim();

      if (src) {
        if (/(?:googletagmanager\.com|google-analytics\.com|analytics\.auto7lab\.com)/i.test(src)) {
          fail('unconditional-analytics', relPath, `Unconditional analytics <script src="${src}"> in static HTML`);
        }
      } else if (body && !NON_EXEC_SCRIPT_TYPES.has(type)) {
        fail('inline-script', relPath, `Executable inline <script> found (breaks strict CSP): ${body.slice(0, 100)}`);
      }
    }
  }

  // General OpSec denylist across ALL built text files (skip minified CSS false positives only where none apply)
  for (const rule of OPSEC_RULES) {
    const match = rule.re.exec(text);
    if (match) {
      fail('opsec-leak', relPath, `${rule.label}: "${snippetAround(text, match.index, match[0].length)}"`);
    }
  }

  // PostgreSQL strict competitor-context allowlist:
  // ONLY allowed inside compare/teleport/ (and the Teleport comparison lines in llms-full.txt).
  POSTGRES_RE.lastIndex = 0;
  let pgMatch;
  while ((pgMatch = POSTGRES_RE.exec(text)) !== null) {
    if (TELEPORT_ALLOW_FILES.has(relPath)) {
      continue;
    }
    if (LLMS_FULL_FILES.has(relPath)) {
      // Find the line containing this match and ensure it is explicitly competitor-context (Teleport / PostgreSQL/MySQL)
      const lineStart = text.lastIndexOf('\n', pgMatch.index) + 1;
      const lineEndIdx = text.indexOf('\n', pgMatch.index);
      const line = text.slice(lineStart, lineEndIdx === -1 ? text.length : lineEndIdx);
      if (/Teleport|PostgreSQL\/MySQL/i.test(line)) {
        continue;
      }
    }
    fail('opsec-leak', relPath, `PostgreSQL disclosure outside compare/teleport competitor context: "${snippetAround(text, pgMatch.index, pgMatch[0].length)}"`);
    break;
  }
}

// 3. Verify analytics meta tags are present on built homepage (lazy-loaded behind GPC in site.js)
const homeHtmlPath = path.join(DIST, 'index.html');
if (fs.existsSync(homeHtmlPath)) {
  const homeHtml = fs.readFileSync(homeHtmlPath, 'utf8');
  if (!/<meta\b[^>]*\bname=["']?pvuv-site-id["']?[^>]*\bcontent=["']?[A-Za-z0-9_-]+["']?/i.test(homeHtml)) {
    fail('analytics-meta', 'public/index.html', 'Missing <meta name="pvuv-site-id"> on built homepage');
  }
}

// 4. Draft-asset leak gate: assets referenced exclusively by `draft: true` pages must NOT exist in public/ or static/
const draftAssets = new Map();
const publishedAssets = new Set();
const assetRefRe = /(?:^(?:image|cover|ogImage|banner)\s*[:=]\s*["']?(\/[^"'\s#]+)|!\[[^\]]*\]\((\/[^)\s]+)\)|src=["'](\/(?:images|img|assets|media)\/[^"']+)["'])/gm;

for (const mdPath of walk(CONTENT).filter((p) => /\.mdx?$/i.test(p))) {
  const text = fs.readFileSync(mdPath, 'utf8');
  const head = text.slice(0, 2000);
  const isDraft = /^\s*draft\s*[:=]\s*true\b/im.test(head);
  let m;
  assetRefRe.lastIndex = 0;
  while ((m = assetRefRe.exec(text)) !== null) {
    const url = (m[1] || m[2] || m[3] || '').trim();
    if (!url.startsWith('/') || url.startsWith('//')) continue;
    if (isDraft) {
      if (!draftAssets.has(url)) draftAssets.set(url, []);
      draftAssets.get(url).push(rel(mdPath));
    } else {
      publishedAssets.add(url);
    }
  }
}

for (const [assetUrl, draftSources] of draftAssets.entries()) {
  if (publishedAssets.has(assetUrl)) continue;
  const relAsset = assetUrl.replace(/^\/+/, '');
  const inDist = path.join(DIST, relAsset);
  const inStatic = path.join(STATIC, relAsset);
  if (fs.existsSync(inDist)) {
    fail('draft-asset-leak', rel(inDist), `Draft-only asset shipped to public/ (referenced by ${draftSources[0]})`);
  }
  if (fs.existsSync(inStatic)) {
    fail('draft-asset-leak', rel(inStatic), `Draft-only asset placed in static/ passthrough (referenced by ${draftSources[0]})`);
  }
}

// 5. Security headers & CSP strictness check on public/_headers
const distHeadersPath = path.join(DIST, '_headers');
if (fs.existsSync(distHeadersPath)) {
  const blocks = parseHeadersBlocks(fs.readFileSync(distHeadersPath, 'utf8'));
  const globalHdrs = blocks.get('/*');
  if (!globalHdrs) {
    fail('headers', 'public/_headers', 'Missing global /* header block');
  } else {
    const reqHeaders = [
      ['strict-transport-security', /max-age=31536000/i],
      ['x-content-type-options', /^nosniff$/i],
      ['x-frame-options', /^DENY$/i],
      ['referrer-policy', /^strict-origin-when-cross-origin$/i],
      ['permissions-policy', /camera=\(\).*microphone=\(\).*geolocation=\(\).*payment=\(\).*usb=\(\)/i],
      ['cross-origin-opener-policy', /^same-origin$/i],
      ['cross-origin-resource-policy', /^same-origin$/i],
    ];
    for (const [hdr, pat] of reqHeaders) {
      const val = globalHdrs.get(hdr);
      if (!val || !pat.test(val)) {
        fail('headers', 'public/_headers', `Missing or invalid ${hdr}: ${val || '(missing)'}`);
      }
    }

    const csp = globalHdrs.get('content-security-policy');
    if (!csp) {
      fail('headers', 'public/_headers', 'Missing Content-Security-Policy header');
    } else {
      const directives = parseCsp(csp);
      const scriptSrc = directives.get('script-src') || [];
      const connectSrc = directives.get('connect-src') || [];
      const imgSrc = directives.get('img-src') || [];
      if (scriptSrc.includes("'unsafe-inline'") || scriptSrc.includes("'unsafe-eval'") || scriptSrc.includes('*')) {
        fail('csp', 'public/_headers', `Weak script-src directive: ${scriptSrc.join(' ')}`);
      }
      if ((directives.get('frame-ancestors') || []).join(' ') !== "'none'") {
        fail('csp', 'public/_headers', "CSP must include frame-ancestors 'none'");
      }
      if ((directives.get('object-src') || []).join(' ') !== "'none'") {
        fail('csp', 'public/_headers', "CSP must include object-src 'none'");
      }
      if (!directives.has('upgrade-insecure-requests')) {
        fail('csp', 'public/_headers', 'CSP must include upgrade-insecure-requests');
      }
      for (const host of ['https://*.analytics.google.com', 'https://*.googletagmanager.com']) {
        if (!connectSrc.includes(host)) fail('csp', 'public/_headers', `CSP connect-src missing ${host}`);
        if (!imgSrc.includes(host)) fail('csp', 'public/_headers', `CSP img-src missing ${host}`);
      }
    }
  }
}

// 6. Verify wrangler.jsonc disables workers_dev and preview_urls
if (!fs.existsSync(WRANGLER)) {
  fail('wrangler', 'wrangler.jsonc', 'Missing wrangler.jsonc at repository root');
} else {
  try {
    const cfg = JSON.parse(stripJsonc(fs.readFileSync(WRANGLER, 'utf8')));
    if (cfg.workers_dev !== false) {
      fail('wrangler', 'wrangler.jsonc', `workers_dev must be false (got ${String(cfg.workers_dev)})`);
    }
    if (cfg.preview_urls !== false) {
      fail('wrangler', 'wrangler.jsonc', `preview_urls must be false (got ${String(cfg.preview_urls)})`);
    }
    if (!cfg.assets || cfg.assets.directory !== './public') {
      fail('wrangler', 'wrangler.jsonc', `assets.directory must be "./public" (got ${JSON.stringify(cfg.assets)})`);
    }
  } catch (err) {
    fail('wrangler', 'wrangler.jsonc', `Invalid JSONC: ${err.message}`);
  }
}

// 7. Verify RFC 9116 security.txt
const secTxtPath = path.join(DIST, '.well-known', 'security.txt');
if (fs.existsSync(secTxtPath)) {
  const secTxt = fs.readFileSync(secTxtPath, 'utf8');
  if (!/^Contact:\s*mailto:contact@atoloa\.com$/m.test(secTxt)) {
    fail('security-txt', 'public/.well-known/security.txt', 'Missing Contact: mailto:contact@atoloa.com');
  }
  if (!/^Canonical:\s*https:\/\/atoloa\.com\/\.well-known\/security\.txt$/m.test(secTxt)) {
    fail('security-txt', 'public/.well-known/security.txt', 'Missing Canonical URL');
  }
  if (!/^Expires:\s*\d{4}-\d{2}-\d{2}T/m.test(secTxt)) {
    fail('security-txt', 'public/.well-known/security.txt', 'Missing RFC 9116 Expires timestamp');
  }
}

if (failures.length > 0) {
  console.error(`FAIL: audit-dist found ${failures.length} issue(s) across ${scannedTextFiles} text files (${scannedHtmlFiles} HTML):`);
  for (const f of failures) {
    console.error(`  [${f.category}] ${f.file}: ${f.detail}`);
  }
  process.exit(1);
}

console.log(
  `PASS: audit-dist verified ${distFiles.length} built files (${scannedTextFiles} text assets, ${scannedHtmlFiles} HTML pages) — 0 OpSec/brand/draft/sourcemap/analytics/header/wrangler issues.`
);
