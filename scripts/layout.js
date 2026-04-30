(function () {
  const top = document.querySelector('[data-site-header]');
  if (top) top.innerHTML = '<header><nav><a href="/index.html">Accueil</a> · <a href="/pages/index.html">Pages</a></nav></header>';
  const foot = document.querySelector('[data-site-footer]');
  if (foot) foot.innerHTML = '<footer>Archive Dofus réorganisée</footer>';
})();
