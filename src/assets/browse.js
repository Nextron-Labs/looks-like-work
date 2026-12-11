// Filters the example cards by channel and role. Without JavaScript every
// example is simply listed.
(function () {
  var panel = document.getElementById('filters');
  if (!panel) return;
  panel.hidden = false;
  var state = { channel: 'all', role: 'all' };
  var status = panel.querySelector('.filter-status');
  // Wording in the page's language, from the build.
  var text = JSON.parse(panel.getAttribute('data-text') || '{}');
  function fill(template, values) {
    return String(template).replace(/\{(\w+)\}/g, function (m, k) { return k in values ? values[k] : m; });
  }
  var cards = Array.prototype.slice.call(document.querySelectorAll('.ex-card'));

  function apply() {
    var shown = 0;
    cards.forEach(function (card) {
      var ch = (card.getAttribute('data-channels') || '').split(' ');
      var ro = (card.getAttribute('data-roles') || '').split(' ');
      var ok = (state.channel === 'all' || ch.indexOf(state.channel) !== -1) &&
        (state.role === 'all' || ro.indexOf(state.role) !== -1 || ro.indexOf('everyone') !== -1);
      card.parentNode.hidden = !ok;
      if (ok) shown++;
    });
    document.querySelectorAll('.examples-group').forEach(function (g) {
      var any = g.querySelector('.card-grid > li:not([hidden])');
      g.hidden = !any;
    });
    var values = { shown: shown, total: cards.length };
    status.textContent = shown === cards.length
      ? fill(text.all, values)
      : fill(state.role !== 'all' && state.role !== 'everyone' ? text.someEveryone : text.some, values);
  }

  panel.addEventListener('click', function (e) {
    var btn = e.target.closest('.chip');
    if (!btn) return;
    var kind = btn.getAttribute('data-filter');
    state[kind] = btn.getAttribute('data-value');
    panel.querySelectorAll('.chip[data-filter="' + kind + '"]').forEach(function (b) {
      b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
    });
    apply();
  });
  apply();
})();
