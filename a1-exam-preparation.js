/* Language selection is owned by site-i18n.js; keep guide navigation highlighting. */
(() => {
  const currentFile = location.pathname.split('/').pop();
  document.querySelectorAll('.guide-sidebar nav a').forEach(link => {
    if (link.getAttribute('href') === currentFile) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
})();
