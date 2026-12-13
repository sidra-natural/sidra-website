(() => {
  'use strict';

  const root = document.documentElement;
  const themeBtn = document.querySelector('[data-theme-toggle]');
  const langBtn = document.querySelector('[data-lang-toggle]');
  const meta = document.querySelector('meta[name="theme-color"]');
  const COPY = {
    ar: { title: 'سدره | من قلب الطبيعة', desc: 'سدره، مجموعة عناية للشعر والبشرة من شجرة السدر.' },
    en: { title: 'Sidra | From the heart of nature', desc: 'Sidra, a hair and skin care collection from the sidr tree.' }
  };

  function remember(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* storage blocked: theme still works for this visit */ }
  }

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0D1811' : '#F7F0D8');
    if (!themeBtn) return;
    const en = root.getAttribute('data-lang') === 'en';
    themeBtn.setAttribute('aria-pressed', String(theme === 'dark'));
    themeBtn.setAttribute('aria-label', en
      ? (theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode')
      : (theme === 'dark' ? 'التبديل إلى الوضع النهاري' : 'التبديل إلى الوضع الليلي'));
  }

  function applyLang(lang) {
    root.setAttribute('data-lang', lang);
    root.setAttribute('lang', lang);
    root.setAttribute('dir', lang === 'en' ? 'ltr' : 'rtl');
    document.title = COPY[lang].title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', COPY[lang].desc);
    document.querySelectorAll('[data-ar-label]').forEach(el => {
      const value = el.getAttribute(lang === 'en' ? 'data-en-label' : 'data-ar-label');
      if (!value) return;
      if (el.tagName === 'IMG') el.setAttribute('alt', value);
      else el.setAttribute('aria-label', value);
    });
    if (langBtn) langBtn.setAttribute('aria-label', lang === 'en' ? 'Switch to Arabic' : 'التبديل إلى الإنجليزية');
    applyTheme(root.getAttribute('data-theme') || 'light');
  }

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      remember('sidra-theme', next);
    });
  }
  if (langBtn) {
    langBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-lang') === 'en' ? 'ar' : 'en';
      applyLang(next);
      remember('sidra-lang', next);
    });
  }
  applyLang(root.getAttribute('data-lang') === 'en' ? 'en' : 'ar');

  const stage = document.querySelector('#stage');
  const tree = document.querySelector('#tree-panel');
  const products = document.querySelector('#products');
  const open = document.querySelector('#show-products');
  const close = document.querySelector('#show-tree');
  const heading = document.querySelector('#products-title');
  if (!stage || !tree || !products || !open || !close || !heading) return;
  products.hidden = true;
  document.documentElement.classList.add('js');
  function reveal(showProducts) {
    const previousTop = stage.getBoundingClientRect().top;
    tree.hidden = showProducts;
    products.hidden = !showProducts;
    open.setAttribute('aria-expanded', String(showProducts));
    (showProducts ? heading : open).focus({ preventScroll: true });
    if (previousTop < 0 || previousTop > innerHeight - 120) {
      stage.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    }
  }
  open.addEventListener('click', () => reveal(true));
  close.addEventListener('click', () => reveal(false));
  products.addEventListener('keydown', event => {
    if (event.key === 'Escape') reveal(false);
  });
})();
