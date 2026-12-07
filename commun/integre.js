// Page affichée dans le site élèves (dans un cadre, avec son propre bouton « ← Retour ») :
// on cache le lien « ← Toutes les simulations » de la page, qui mènerait au site public.
// Ouverte seule (hors cadre), la page ne change pas.
(function () {
  // Thème choisi sur le site élèves (Clair ou Sombre), transmis dans l'adresse : ?theme=light ou ?theme=dark.
  // La page le suit (ses couleurs sombres sont déjà prévues pour :root[data-theme="dark"]). Sans ce réglage,
  // la page suit le thème de l'appareil, comme avant.
  try {
    var th = new URLSearchParams(location.search).get("theme");
    if (th === "dark" || th === "light") {
      document.documentElement.setAttribute("data-theme", th);
      document.documentElement.style.colorScheme = th;
    }
  } catch (e) {}
  var dansUnCadre;
  try { dansUnCadre = window.self !== window.top; } catch (e) { dansUnCadre = true; }
  if (!dansUnCadre) return;
  function cacher() {
    document.querySelectorAll('a[href^="../"]').forEach(function (a) {
      if (/^\s*←/.test(a.textContent)) a.style.display = "none";
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", cacher); else cacher();
})();
