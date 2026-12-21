/* Portfolio v6 — home boot: mount every section with its chosen direction. */
(() => {
  V6.boot();
  document.querySelectorAll('[data-sec]').forEach((el) => {
    const key = el.dataset.sec;
    V6.mount(key, el, HOME[key], { base: key === 'hero' ? 'hero' : 'sec' });
  });
  // re-measure geometry-driven scenes after the web fonts settle
  document.fonts?.ready.then(() => dispatchEvent(new Event('resize')));
})();
