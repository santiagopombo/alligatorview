/* English and Spanish are rendered as complete static pages, including without JS. */
(() => {
  const current = /\/es(?:\.html)?\/?$/.test(window.location.pathname) ? 'es' : 'en';
  const explicit = new URLSearchParams(window.location.search).get('lang');
  let saved;
  try { saved = localStorage.getItem('alligatorview-language'); } catch (_) {}
  const valid = value => value === 'en' || value === 'es';
  // A direct Spanish URL is always Spanish. The root detects the preferred language.
  const preferred = valid(explicit) ? explicit : current === 'es' ? 'es' :
    valid(saved) ? saved : /^es(?:-|$)/i.test(navigator.languages?.[0] || navigator.language || '') ? 'es' : 'en';
  if (valid(explicit)) {
    try { localStorage.setItem('alligatorview-language', explicit); } catch (_) {}
  }
  if (preferred !== current) {
    const target = new URL(preferred === 'es' ? '/es' : '/', location.origin);
    target.search = location.search;
    target.hash = location.hash;
    location.replace(target.href);
  }
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-language]').forEach(link => {
      link.addEventListener('click', () => {
        try { localStorage.setItem('alligatorview-language', link.dataset.language); } catch (_) {}
        const target = new URL(link.href);
        target.hash = location.hash;
        link.href = target.href;
      });
    });
  });
})();
