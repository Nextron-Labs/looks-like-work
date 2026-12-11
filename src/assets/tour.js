// The 10-minute tour: one stop at a time, with progress, Back/Next, browser
// history and keyboard support. Without JavaScript the page shows every stop
// in sequence and each answer sits behind a "See what happens" disclosure.
(function () {
  var tour = document.getElementById('tour');
  if (!tour) return;
  var stops = Array.prototype.slice.call(tour.querySelectorAll('.stop'));
  var total = Number(tour.getAttribute('data-total'));
  var top = document.getElementById('tour-top');
  var nav = document.getElementById('tour-nav');
  var back = document.getElementById('tour-back');
  var next = document.getElementById('tour-next');
  var label = document.getElementById('progress-label');
  var bar = document.getElementById('progress-bar');
  // Wording in the page's language, from the build.
  var text = JSON.parse(tour.getAttribute('data-text') || '{}');
  var verdictLabels = text.verdicts || {};
  function fill(template, values) {
    return String(template).replace(/\{(\w+)\}/g, function (m, k) { return k in values ? values[k] : m; });
  }
  var current = -1;

  top.hidden = false;
  nav.hidden = false;

  function indexFromHash() {
    var id = decodeURIComponent(location.hash.replace(/^#/, ''));
    if (!id) return 0;
    for (var i = 0; i < stops.length; i++) if (stops[i].id === id) return i;
    return 0;
  }

  function pauseMedia(stop) {
    if (!stop) return;
    stop.querySelectorAll('video').forEach(function (v) { if (!v.paused) v.pause(); });
  }

  function show(i, opts) {
    opts = opts || {};
    if (i < 0 || i >= stops.length) return;
    if (current !== -1) {
      pauseMedia(stops[current]);
      stops[current].classList.remove('is-active');
    }
    current = i;
    var stop = stops[i];
    stop.classList.add('is-active');

    var isIntro = i === 0;
    var isRecap = i === stops.length - 1;
    var where = isIntro ? text.start : isRecap ? text.recap : fill(text.stopOf, { n: i, total: total });
    label.textContent = where;
    bar.style.width = (isIntro ? 0 : isRecap ? 100 : Math.round((i / total) * 100)) + '%';

    back.disabled = isIntro;
    next.hidden = isRecap;
    next.textContent = (isIntro ? text.begin : i === stops.length - 2 ? text.recap : text.next) + ' ';
    var arrow = document.createElement('span');
    arrow.className = 'arrow';
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = '→';
    next.appendChild(arrow);

    var title = stop.getAttribute('data-title');
    document.title = (isIntro ? text.title : where + ': ' + title) + ' · ' + text.site;

    if (opts.push) {
      history.pushState({ stop: i }, '', '#' + stop.id);
    } else if (opts.replace) {
      history.replaceState({ stop: i }, '', '#' + stop.id);
    }
    if (opts.focus !== false) {
      try { window.scrollTo({ top: 0, left: 0, behavior: 'instant' }); } catch (e) { window.scrollTo(0, 0); }
      var heading = stop.querySelector('h2');
      if (heading) heading.focus({ preventScroll: true });
    }
  }

  function choose(btn) {
    var stop = btn.closest('.stop');
    var fieldset = btn.closest('.decision');
    var buttons = fieldset.querySelectorAll('.choice');
    buttons.forEach(function (b) {
      var chosen = b === btn;
      b.setAttribute('aria-pressed', chosen ? 'true' : 'false');
      var note = b.parentNode.querySelector('.choice-note');
      if (note) note.hidden = chosen;
    });
    fieldset.classList.add('decided');

    var verdict = btn.getAttribute('data-verdict');
    var why = btn.parentNode.querySelector('.choice-note');
    var details = stop.querySelector('.debrief-wrap');
    var out = stop.querySelector('.verdict');
    out.className = 'verdict verdict--' + verdict;
    out.textContent = verdictLabels[verdict] + '. ' + (why ? why.textContent.replace(/^[^.]*\.\s*/, '') : '');
    out.hidden = false;
    details.open = true;
    out.focus({ preventScroll: true });
    out.scrollIntoView({ block: 'center' });
  }

  tour.addEventListener('click', function (e) {
    var btn = e.target.closest('.choice');
    if (btn) { choose(btn); return; }
    var restart = e.target.closest('[data-restart]');
    if (restart) {
      e.preventDefault();
      tour.querySelectorAll('.choice').forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
      tour.querySelectorAll('.choice-note').forEach(function (n) { n.hidden = false; });
      tour.querySelectorAll('.decision').forEach(function (f) { f.classList.remove('decided'); });
      tour.querySelectorAll('.debrief-wrap').forEach(function (d) { d.open = false; });
      tour.querySelectorAll('.verdict').forEach(function (v) { v.hidden = true; });
      show(0, { push: true });
    }
  });

  back.addEventListener('click', function () { show(current - 1, { push: true }); });
  next.addEventListener('click', function () { show(current + 1, { push: true }); });

  window.addEventListener('popstate', function () { show(indexFromHash(), { focus: true }); });
  window.addEventListener('hashchange', function () {
    var i = indexFromHash();
    if (i !== current) show(i);
  });

  show(indexFromHash(), { replace: true, focus: !!location.hash });
})();
