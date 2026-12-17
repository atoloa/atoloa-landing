/* Atoloa progressive-enhancement scripts (Scheme B Tactical Sonar):
   - Mobile menu toggle
   - Copy install command button
   - Accessible tablists (hidden="until-found" + beforematch + Arrow keys)
     with Bathymetric Atoll Sonar SVG node sync
   - Pricing Fleet Cost Estimator driven strictly by data/pricing.json
*/
(() => {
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
      try {
        await navigator.clipboard.writeText(btn.getAttribute('data-copy-text') || '');
      } catch (_) {}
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

    function activate(idx, moveFocus) {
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
      if (moveFocus) tabs[idx].focus();
    }

    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => activate(i, false));
      tab.addEventListener('keydown', (e) => {
        let next = i;
        if (e.key === 'ArrowRight') next = (i + 1) % tabs.length;
        else if (e.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = tabs.length - 1;
        else return;
        e.preventDefault();
        activate(next, true);
      });
    });

    svgNodes.forEach((node) => {
      const trigger = () => {
        const target = Number(node.getAttribute('data-node-target'));
        if (!Number.isNaN(target) && target < tabs.length) activate(target, false);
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
    }

    if (slider) {
      slider.addEventListener('input', (e) => update(Number(e.target.value)));
      update(Number(slider.value));
    }
  }

  // 5. Footer language dropdown (outside-click, Escape & arrow-key support)
  document.querySelectorAll('details[data-lang-menu]').forEach((menu) => {
    const summary = menu.querySelector('summary');
    const items = Array.from(menu.querySelectorAll('.footer-lang-option'));
    const close = (restoreFocus) => {
      if (!menu.open) return;
      menu.open = false;
      if (restoreFocus && summary) summary.focus();
    };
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
})();
