
window.RufflePlayer = window.RufflePlayer || {};

function buildHeader(prefix) {
  const swfPath = `${prefix}20040915234132/www.dofus.com/swf/bandeau__QUERY__choix1_4_choix2_7.swf`;
  return `
    <header class="site-header">
      <object
        align="middle"
        classid="clsid:d27cdb6e-ae6d-11cf-96b8-444553540000"
        codebase="http://fpdownload.macromedia.com/pub/shockwave/cabs/flash/swflash.cab#version=6,0,0,0"
        width="760"
        height="139"
      >
        <param name="movie" value="${swfPath}" />
        <param name="quality" value="high" />
        <param name="bgcolor" value="#2A2E09" />
        <embed
          src="${swfPath}"
          quality="high"
          bgcolor="#2A2E09"
          width="760"
          height="138"
          type="application/x-shockwave-flash"
        ></embed>
      </object>
      <nav class="top-nav">
        <a href="${prefix}production-site/index.html">Accueil</a>
        <a href="${prefix}production-site/pages/jouer.html">Jouer</a>
        <a href="${prefix}production-site/pages/telechargement.html">Téléchargement</a>
        <a href="${prefix}production-site/pages/inscription.html">Inscription</a>
        <a href="${prefix}production-site/pages/news.html">News</a>
        <a href="${prefix}production-site/pages/decouvrir.html">Découvrir</a>
      </nav>
    </header>
  `;
}

function buildFooter() {
  return `
    <footer class="site-footer">
      Conditions d'utilisation - Politique de confidentialité - Plan du site - Comptoir - Presse<br>
      Copyright © 2003/2004 - Ankama Studio - Tous droits réservés.
    </footer>
  `;
}

window.addEventListener('DOMContentLoaded', () => {
  const app = document.querySelector('[data-app]');
  if (!app) return;

  const prefix = app.getAttribute('data-prefix') || '../';
  const header = app.querySelector('[data-header]');
  const footer = app.querySelector('[data-footer]');

  if (header) header.innerHTML = buildHeader(prefix);
  if (footer) footer.innerHTML = buildFooter();
});
