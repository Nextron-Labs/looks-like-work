// The language chooser at the top of the site: sends visitors on to the
// guide in their browser's language. Opening it as index.html#choose shows
// the choice instead. Nothing is stored.
(function () {
  if (location.hash === '#choose') return;
  var main = null;
  var available = [];
  var fallback = '';
  function pick() {
    main = document.getElementById('main');
    if (!main) return;
    available = (main.getAttribute('data-languages') || '').split(' ');
    fallback = main.getAttribute('data-default') || available[0];
    var wanted = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''];
    for (var i = 0; i < wanted.length; i++) {
      var code = String(wanted[i]).toLowerCase().split('-')[0];
      if (available.indexOf(code) !== -1) { location.replace(code + '/index.html'); return; }
    }
    location.replace(fallback + '/index.html');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pick);
  else pick();
})();
