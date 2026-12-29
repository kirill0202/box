(() => {
  'use strict';

  const COUNTER_ID = 116240542;
  const METRIKA_SCRIPT = 'https://mc.yandex.ru/metrika/tag.js?id=116240542';
  const CONSENT_KEY = 'azimovboxing_analytics_consent';
  const GOALS = new Set(['click_phone', 'click_telegram', 'click_registration', 'click_prices']);
  if (window.__boxingAnalyticsLoaded) return;
  window.__boxingAnalyticsLoaded = true;

  let consent = null;
  let initialized = false;
  let priceSeen = false;
  let priceObserver;
  let sectionObserver;

  try { consent = localStorage.getItem(CONSENT_KEY); } catch (_) { /* consent lasts only for this page */ }

  function goal(name) {
    if (consent !== 'accepted' || !initialized || !GOALS.has(name) || typeof window.ym !== 'function') return;
    try { window.ym(COUNTER_ID, 'reachGoal', name); } catch (_) { /* analytics must not affect navigation */ }
  }

  function observePrices() {
    if (priceSeen || typeof IntersectionObserver !== 'function') return;
    let currentSection = null;
    priceObserver = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      priceSeen = true;
      goal('click_prices');
      priceObserver.disconnect();
      if (sectionObserver) sectionObserver.disconnect();
    }, { threshold: 0.25 });
    const attach = () => {
      const section = document.querySelector('[data-analytics-view="click_prices"]');
      const target = section && (section.querySelector('.gym-pricing-heading') || section);
      if (!target || target === currentSection) return;
      if (currentSection) priceObserver.unobserve(currentSection);
      currentSection = target;
      priceObserver.observe(target);
    };
    attach();
    sectionObserver = new MutationObserver(attach);
    sectionObserver.observe(document.body, { childList: true, subtree: true });
  }

  function startMetrika() {
    if (initialized || consent !== 'accepted') return;
    initialized = true;
    (function(m, e, t, r, i, k, a) {
      m[i] = m[i] || function() { (m[i].a = m[i].a || []).push(arguments); };
      m[i].l = 1 * new Date();
      for (let j = 0; j < e.scripts.length; j++) if (e.scripts[j].src === r) return;
      k = e.createElement(t); a = e.getElementsByTagName(t)[0];
      k.async = true; k.src = r; a.parentNode.insertBefore(k, a);
    })(window, document, 'script', METRIKA_SCRIPT, 'ym');
    let referrer = '';
    try { if (document.referrer) referrer = new URL(document.referrer).origin + '/'; } catch (_) { /* leave empty */ }
    window.ym(COUNTER_ID, 'init', {
      ssr: true,
      clickmap: false,
      webvisor: false,
      ecommerce: false,
      disableYtm: true,
      trackLinks: false,
      accurateTrackBounce: true,
      url: location.origin + location.pathname,
      referrer
    });
    observePrices();
  }

  document.addEventListener('click', event => {
    if (consent !== 'accepted' || !event.isTrusted || !event.target || typeof event.target.closest !== 'function') return;
    const element = event.target.closest('a[href], [data-analytics-goal]');
    if (!element) return;
    const goals = new Set((element.dataset.analyticsGoal || '').split(/\s+/).filter(Boolean));
    if (element.matches('a[href]')) {
      const href = element.getAttribute('href') || '';
      if (/^tel:/i.test(href)) goals.add('click_phone');
      try {
        const url = new URL(href, location.href);
        if (/^(?:www\.)?t\.me$/i.test(url.hostname)) goals.add('click_telegram');
      } catch (_) { /* ignore invalid links */ }
    }
    goals.forEach(goal);
  }, true);

  function initConsent() {
    const banner = document.createElement('section');
    banner.className = 'analytics-consent';
    banner.setAttribute('aria-label', 'Настройки аналитических cookies');
    banner.hidden = true;
    banner.innerHTML = '<p>Разрешить аналитические cookies Яндекс Метрики? Они помогают понять, как посетители пользуются сайтом.</p><div class="analytics-consent-actions"><button type="button" data-consent="accept">Разрешить</button><button type="button" data-consent="reject">Отклонить</button></div>';
    document.body.append(banner);

    function setConsent(value) {
      const wasInitialized = initialized;
      consent = value;
      try { localStorage.setItem(CONSENT_KEY, value); } catch (_) { /* consent lasts only for this page */ }
      banner.hidden = true;
      if (value === 'accepted') startMetrika();
      else if (wasInitialized) location.reload();
    }
    banner.addEventListener('click', event => {
      const button = event.target.closest('[data-consent]');
      if (button) setConsent(button.dataset.consent === 'accept' ? 'accepted' : 'rejected');
    });

    function addSettings() {
      const footer = document.getElementById('school-copyright');
      if (!footer) return false;
      if (!footer.querySelector('.analytics-consent-settings')) {
        const button = document.createElement('button');
        button.type = 'button'; button.className = 'analytics-consent-settings'; button.textContent = 'Настройки cookies';
        button.addEventListener('click', () => { banner.hidden = false; banner.querySelector('button').focus(); });
        footer.append(' ', button);
      }
      return true;
    }
    if (!addSettings()) {
      const footerObserver = new MutationObserver(() => { if (addSettings()) footerObserver.disconnect(); });
      footerObserver.observe(document.body, { childList: true, subtree: true });
    }
    if (consent === 'accepted') startMetrika();
    else if (consent !== 'rejected') banner.hidden = false;
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initConsent, { once: true });
  else initConsent();
})();
