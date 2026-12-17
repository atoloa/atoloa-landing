/* Atoloa progressive-enhancement scripts (Scheme B Tactical Sonar):
   - Live-host & GPC-gated pvuv.ai analytics loader + funnel telemetry
   - Mobile menu toggle
   - Copy install command button
   - Accessible tablists (hidden="until-found" + beforematch + Arrow keys)
     with Bathymetric Atoll Sonar SVG node sync
   - Pricing Fleet Cost Estimator driven strictly by data/pricing.json
   - Footer language dropdown
*/
(() => {
  // 0. Live-host & GPC-gated pvuv.ai loader + privacy-safe funnel event tracking
  const LIVE_HOSTS = new Set(['atoloa.com', 'www.atoloa.com']);
  const PVUV_SCRIPT_URL = 'https://analytics.auto7lab.com/f.js';
  const PVUV_API_URL = 'https://in-analytics.auto7lab.com';
  const INTERNAL_KEY = 'atoloa_landing_internal';
  const RESERVED_EVENTS = new Set(['pageview', 'page_leave', 'outbound_click', 'identify']);
  const FORBIDDEN_KEYS = new Set(['email', 'token', 'password', 'secret', 'key', 'cookie']);

  function isGpcActive() {
    try {
      return typeof navigator !== 'undefined' && navigator.globalPrivacyControl === true;
    } catch {
      return false;
    }
  }

  function isInternalSession() {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('internal') === '1') {
        sessionStorage.setItem(INTERNAL_KEY, '1');
        return true;
      }
      return sessionStorage.getItem(INTERNAL_KEY) === '1';
    } catch {
      return false;
    }
  }

  function isPvuvEligible() {
    if (!LIVE_HOSTS.has(window.location.hostname)) return false;
    if (isGpcActive()) return false;
    if (isInternalSession()) return false;
    return true;
  }

  function ensurePvuvQueue() {
    if (typeof window.pvuv !== 'function') {
      const q = [];
      const stub = (...args) => q.push(args);
      stub.q = q;
      window.pvuv = stub;
    }
    return window.pvuv;
  }

  function initPvuv() {
    if (!isPvuvEligible()) return false;
    const meta = document.querySelector('meta[name="pvuv-site-id"]');
    const siteId = meta && meta.content ? meta.content.trim() : '';
    if (!siteId) return false;

    ensurePvuvQueue();
    if (document.querySelector('script[data-pvuv-loader="atoloa-landing"]')) return true;

    const script = document.createElement('script');
    script.defer = true;
    script.src = PVUV_SCRIPT_URL;
    script.setAttribute('data-site', siteId);
    script.setAttribute('data-api', PVUV_API_URL);
    script.setAttribute('data-spa', 'false');
    script.setAttribute('data-sensors', 'off');
    script.setAttribute('data-pvuv-loader', 'atoloa-landing');
    document.head.append(script);
    return true;
  }

  function getLocale() {
    const p = window.location.pathname;
    return p === '/zh' || p.startsWith('/zh/') ? 'zh' : 'en';
  }

  function cleanText(raw, maxLen = 60) {
    return String(raw || '').replace(/\s+/g, ' ').trim().slice(0, maxLen);
  }

  function track(eventName, props = {}) {
    if (!eventName || RESERVED_EVENTS.has(eventName) || !isPvuvEligible()) return;
    try {
      const pv = ensurePvuvQueue();
      const out = {
        locale: getLocale(),
        page: window.location.pathname.replace(/\/+$/, '') || '/',
      };
      for (const [k, v] of Object.entries(props)) {
        if (!k || FORBIDDEN_KEYS.has(k.toLowerCase())) continue;
        if (v === undefined || v === null || v === '') continue;
        if (typeof v === 'string') {
          const s = v.trim();
          if (s) out[k] = s.slice(0, 120);
        } else if (typeof v === 'number' && Number.isFinite(v)) {
          out[k] = v;
        } else if (typeof v === 'boolean') {
          out[k] = v;
        }
      }
      pv('event', eventName, out);
      if (typeof window.gtag === 'function') {
        window.gtag('event', eventName, out);
      }
    } catch (_) {
      // Non-blocking analytics
    }
  }

  initPvuv();

  // 1. Mobile navigation toggle (with Escape, outside-click & link-click close)
  const header = document.getElementById('site-header');
  const toggle = document.querySelector('.nav-toggle');
  if (header && toggle) {
    const closeMenu = (restoreFocus) => {
      if (!header.classList.contains('open')) return;
      header.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      if (restoreFocus) toggle.focus();
    };
    toggle.addEventListener('click', () => {
      const open = header.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMenu(true);
    });
    document.addEventListener('click', (e) => {
      if (header.classList.contains('open') && !header.contains(e.target)) closeMenu(false);
    });
    header.querySelectorAll('.nav-wrap a').forEach((link) => {
      link.addEventListener('click', () => closeMenu(false));
    });
  }

  // 2. Copy command buttons
  document.querySelectorAll('[data-copy-text]').forEach((btn) => {
    const label = btn.textContent;
    const copied = btn.getAttribute('data-copied-label') || 'Copied';
    btn.addEventListener('click', async () => {
      const cmd = btn.getAttribute('data-copy-text') || '';
      try {
        await navigator.clipboard.writeText(cmd);
      } catch (_) {}
      const group = /\/api\/v1\/agent\/install\.sh|CLAIM_TOKEN=/i.test(cmd)
        ? 'install_agent'
        : /\/api\/v1\/cli\//i.test(cmd)
          ? 'install_cli'
          : /\bProxyCommand\b|^\s*ssh\s+/i.test(cmd)
            ? 'ssh'
            : /\batoloa-cli\b/i.test(cmd)
              ? 'cli'
              : 'other';
      const placement = btn.closest('.dl-agent-install')
        ? 'download_agent'
        : btn.closest('.dl-cli-layout')
          ? 'download_cli'
          : btn.closest('#agent, .agent-install')
            ? 'home_agent'
            : 'page';
      track('command_copy', { command_group: group, placement });
      btn.textContent = copied;
      setTimeout(() => { btn.textContent = label; }, 1800);
    });
  });

  // 3. Accessible tablists with hidden="until-found", beforematch & Sonar SVG node sync
  document.querySelectorAll('[data-tabs]').forEach((root) => {
    const tabs = Array.from(root.querySelectorAll('[role="tab"]'));
    const panels = Array.from(root.querySelectorAll('[role="tabpanel"]'));
    const svgNodes = Array.from(root.querySelectorAll('[data-node-target]'));
    const svgEdges = Array.from(root.querySelectorAll('[data-edge-target]'));
    if (!tabs.length || tabs.length !== panels.length) return;

    const widget = root.hasAttribute('data-sonar-deck')
      ? 'sonar_deck'
      : root.closest('#workbench')
        ? 'workbench'
        : 'tabs';

    function activate(idx, moveFocus, triggerSource) {
      tabs.forEach((tab, i) => {
        const on = i === idx;
        tab.setAttribute('aria-selected', String(on));
        tab.tabIndex = on ? 0 : -1;
      });
      panels.forEach((panel, i) => {
        const on = i === idx;
        if (on) {
          panel.removeAttribute('hidden');
          panel.tabIndex = 0;
        } else {
          panel.hidden = 'until-found';
          panel.removeAttribute('tabindex');
        }
      });
      svgNodes.forEach((node) => {
        const target = Number(node.getAttribute('data-node-target'));
        const active = target === idx;
        node.classList.toggle('is-active', active);
        node.setAttribute('aria-pressed', String(active));
      });
      svgEdges.forEach((edge) => {
        const target = Number(edge.getAttribute('data-edge-target'));
        edge.classList.toggle('is-active', target === idx);
      });
      if (triggerSource) {
        track('interactive_tab_select', {
          widget,
          tab_index: idx + 1,
          tab_label: cleanText(tabs[idx].textContent, 60),
          trigger: triggerSource,
        });
      }
      if (moveFocus) tabs[idx].focus();
    }

    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => activate(i, false, 'tab'));
      tab.addEventListener('keydown', (e) => {
        let next = i;
        if (e.key === 'ArrowRight') next = (i + 1) % tabs.length;
        else if (e.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = tabs.length - 1;
        else return;
        e.preventDefault();
        activate(next, true, 'tab');
      });
    });

    svgNodes.forEach((node) => {
      const trigger = () => {
        const target = Number(node.getAttribute('data-node-target'));
        if (!Number.isNaN(target) && target < tabs.length) activate(target, false, 'sonar_node');
      };
      node.addEventListener('click', trigger);
      node.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          trigger();
        }
      });
    });

    root.addEventListener('beforematch', (e) => {
      const idx = panels.indexOf(e.target);
      if (idx !== -1) activate(idx, false);
    });
  });

  // 4. Interactive Fleet Cost Estimator (reads exact numbers from data/pricing.json via data-* attrs)
  const calc = document.querySelector('[data-fleet-calc]');
  if (calc) {
    const slider = calc.querySelector('input[type="range"]');
    const numEl = calc.querySelector('[data-calc-num]');
    const planEl = calc.querySelector('[data-calc-plan]');
    const priceEl = calc.querySelector('[data-calc-price]');
    const detailEl = calc.querySelector('[data-calc-detail]');

    const cfg = JSON.parse(calc.getAttribute('data-catalog') || '{}');
    const txt = JSON.parse(calc.getAttribute('data-i18n') || '{}');

    function fmtUsd(v) {
      return Number.isInteger(v) ? '$' + v : '$' + v.toFixed(2);
    }

    function pluralizeAddon(str, count) {
      if (count !== 1) return str;
      return str
        .replace(/EXTRA DEVICES\b/g, 'EXTRA DEVICE')
        .replace(/add-on devices\b/g, 'add-on device');
    }

    function update(n) {
      if (numEl) numEl.textContent = String(n);
      const { freeMax, plusMax, plusPrice, starterMax, starterPrice, starterAddon, proMax, proPrice, proAddon, bizPrice } = cfg;

      let planName = '';
      let price = 0;
      let detail = '';

      if (n <= freeMax) {
        planName = txt.freePlan;
        price = 0;
        detail = txt.freeDetail;
      } else if (plusMax && n <= plusMax) {
        planName = txt.plusPlan;
        price = plusPrice;
        detail = txt.plusDetail.replace('{per}', fmtUsd(price / n));
      } else if (n <= starterMax) {
        planName = txt.starterPlan;
        price = starterPrice;
        detail = txt.starterDetail.replace('{per}', fmtUsd(price / n));
      } else {
        const starterTotal = starterPrice + (n - starterMax) * starterAddon;
        if (n <= proMax && starterTotal < proPrice) {
          const add = n - starterMax;
          planName = pluralizeAddon(txt.starterAddonPlan.replace('{add}', add).replace('{rate}', fmtUsd(starterAddon)), add);
          price = starterTotal;
          detail = pluralizeAddon(txt.starterAddonDetail.replace('{add}', add).replace('{per}', fmtUsd(price / n)), add);
        } else if (n <= proMax) {
          planName = txt.proPlan;
          price = proPrice;
          detail = txt.proDetail.replace('{per}', fmtUsd(price / n));
        } else {
          const proTotal = proPrice + (n - proMax) * proAddon;
          if (proTotal < bizPrice) {
            const add = n - proMax;
            planName = pluralizeAddon(txt.proAddonPlan.replace('{add}', add).replace('{rate}', fmtUsd(proAddon)), add);
            price = proTotal;
            detail = pluralizeAddon(txt.proAddonDetail.replace('{add}', add).replace('{per}', fmtUsd(price / n)), add);
          } else {
            planName = txt.bizPlan;
            price = bizPrice;
            detail = txt.bizDetail.replace('{per}', fmtUsd(price / n));
          }
        }
      }

      if (planEl) planEl.textContent = planName;
      if (priceEl) {
        const unit = price === 0 ? txt.foreverUnit : txt.monthUnit;
        priceEl.innerHTML = `${fmtUsd(price)} <small>${unit}</small>`;
      }
      if (detailEl) detailEl.textContent = detail;
      return { planName, price };
    }

    if (slider) {
      let calcDebounce = null;
      slider.addEventListener('input', (e) => {
        const devices = Number(e.target.value);
        const res = update(devices);
        if (calcDebounce) clearTimeout(calcDebounce);
        calcDebounce = setTimeout(() => {
          calcDebounce = null;
          track('fleet_calc_change', {
            devices,
            recommended_plan: cleanText(res.planName, 60),
            estimated_usd: res.price,
          });
        }, 700);
      });
      update(Number(slider.value));
    }
  }

  // 5. Footer language dropdown (outside-click, Escape, arrow-key & telemetry)
  document.querySelectorAll('details[data-lang-menu]').forEach((menu) => {
    const summary = menu.querySelector('summary');
    const items = Array.from(menu.querySelectorAll('.footer-lang-option'));
    const close = (restoreFocus) => {
      if (!menu.open) return;
      menu.open = false;
      if (restoreFocus && summary) summary.focus();
    };
    items.forEach((item) => {
      item.addEventListener('click', () => {
        if (item.classList.contains('is-active')) return;
        const href = item.getAttribute('href') || '';
        track('locale_switch', {
          from_locale: getLocale(),
          to_locale: href === '/zh' || href.startsWith('/zh/') ? 'zh' : 'en',
        });
      });
    });
    document.addEventListener('click', (e) => {
      if (menu.open && !menu.contains(e.target)) close(false);
    });
    menu.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        close(true);
        return;
      }
      if (!menu.open || !items.length) return;
      const idx = items.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        items[(idx + 1 + items.length) % items.length].focus();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        items[(idx <= 0 ? items.length : idx) - 1].focus();
      }
    });
  });

  // 6. Pricing billing toggle (monthly vs annual)
  document.querySelectorAll('input[name="billing"]').forEach((input) => {
    input.addEventListener('change', () => {
      if (!input.checked) return;
      track('pricing_billing_toggle', {
        billing: input.id === 'bill-year' ? 'annual' : 'monthly',
      });
    });
  });

  // 7. FAQ expansion tracking (once per question per page view)
  document.querySelectorAll('.faq details').forEach((details, idx) => {
    let seen = details.open;
    details.addEventListener('toggle', () => {
      if (!details.open || seen) return;
      seen = true;
      const summary = details.querySelector('summary');
      track('faq_expand', {
        index: idx + 1,
        question: cleanText(summary && summary.textContent, 90),
      });
    });
  });

  // 8. Conversion CTAs & direct binary downloads (delegated capture click)
  document.addEventListener('click', (e) => {
    const link = e.target instanceof Element ? e.target.closest('a[href]') : null;
    if (!link) return;

    const href = link.href || '';
    const dlMatch = href.match(/\/api\/v1\/(cli|agent)\/download\/([a-z0-9_-]+)\/([a-z0-9_-]+)/i);
    if (dlMatch) {
      track('binary_download', {
        artifact: dlMatch[1].toLowerCase(),
        os: dlMatch[2].toLowerCase(),
        arch: dlMatch[3].toLowerCase(),
      });
      return;
    }

    let url;
    try {
      url = new URL(href, window.location.href);
    } catch {
      return;
    }

    const isConsole = url.hostname === 'console.atoloa.com';
    const isDocs = url.hostname === 'docs.atoloa.com';
    const cleanPath = url.pathname.replace(/\/+$/, '') || '/';
    const isContact = url.origin === window.location.origin && (cleanPath === '/contact' || cleanPath === '/zh/contact');
    const isPricing = url.origin === window.location.origin && (cleanPath === '/pricing' || cleanPath === '/zh/pricing');
    const isDownload = url.origin === window.location.origin && (cleanPath === '/download' || cleanPath === '/zh/download');
    const isBtn = link.classList.contains('btn');

    if (!isConsole && !isDocs && !isContact && !isBtn) return;

    const planCard = link.closest('.plan[id^="plan-"], .enterprise-row[id^="plan-"]');
    const placement = link.closest('.site-header .nav-actions')
      ? 'header'
      : link.closest('.site-header .nav')
        ? 'nav'
        : link.closest('.hero')
          ? 'hero'
          : link.closest('.page-hero')
            ? 'page_hero'
            : planCard
              ? (planCard.classList.contains('enterprise-row') ? 'enterprise_row' : 'pricing_card')
              : link.closest('.cta-band')
                ? 'closing_cta'
                : link.closest('.site-footer')
                  ? 'footer'
                  : 'body';

    const target = isConsole
      ? (link.classList.contains('btn-wire') ? 'signin' : 'signup')
      : isDocs
        ? 'docs'
        : isContact
          ? 'contact'
          : isPricing
            ? 'pricing'
            : isDownload
              ? 'download'
              : 'internal';

    const billYear = document.getElementById('bill-year');
    const billing = planCard
      ? (planCard.id === 'plan-enterprise' ? 'annual' : billYear && billYear.checked ? 'annual' : 'monthly')
      : undefined;

    track('cta_click', {
      placement,
      target,
      plan: planCard ? planCard.id.replace(/^plan-/, '') : undefined,
      billing,
      label: cleanText(link.textContent, 60),
    });
  }, { capture: true, passive: true });
})();
