(() => {
  'use strict';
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
