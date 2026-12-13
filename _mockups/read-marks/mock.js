/*  Mock-up only. Stands in for Jekyll: builds the page that _layouts/default.html, index.html and post.html
    would build (from data/site.js, which build.py writes), adds the two or three elements a real build would add
    for the marks, and draws the control bar across the top. None of this would ship; marks.js, marks-list.js,
    marks-entry.js and marks.css are the part that would.
*/
(function () {
  var SITE = window.MOCK_SITE, MOCK = window.MOCK, Marks = window.Marks;
  var settings = MOCK.settings;
  var DAY = 86400000;
  Marks.style = settings.style || 'date';

  function esc(text) { return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function keep() {                          // settings the address gave stay in the links between pages
    var out = [];
    ['t', 'theme', 'bare', 'f'].forEach(function (k) { if (MOCK.params.get(k)) out.push(k + '=' + encodeURIComponent(MOCK.params.get(k))); });
    return out.join('&');
  }
  function entryHref(e) { var k = keep(); return 'entry.html?e=' + e.slug + (k ? '&' + k : ''); }
  function listHref() { var k = keep(); return 'list.html' + (k ? '?' + k : ''); }
  function find(slug) { return SITE.entries.filter(function (e) { return e.slug === slug; })[0]; }

  function shell(main) {
    return '<div class="container"><div class="col-sm-3">' + SITE.sidebar + '</div>' +
      '<div class="col-sm-8 col-offset-1 main-layout">' + main + '<footer></footer></div></div>';
  }

  /* ---------- The front page (index.html) ---------- */
  function list() {
    var rows = SITE.entries.map(function (e) {
      return '<li data-entry="' + e.slug + '"><a href="' + entryHref(e) + '">' + esc(e.title) + '</a></li>';
    }).join('');
    document.getElementById('mock-page').innerHTML = shell(
      '<div id="home"><h2 class="section-title">Experiments</h2>' +
      '<div id="js-marks-tools" hidden></div>' +
      '<ol class="posts" id="js-marks-list">' + rows + '</ol></div>');
    document.title = 'Journal of Experiments (mock-up)';
  }

  /* ---------- An entry (post.html) ---------- */
  function entry() {
    var slug = MOCK.params.get('e') || SITE.entries[0].slug;
    var e = find(slug) || SITE.entries[0];
    var i = SITE.entries.indexOf(e);
    var text = SITE.texts[e.slug];
    var month = new Date(e.date + 'T12:00:00').toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
    var card = '<div class="audio-card" id="js-audio-player" data-title="' + esc(e.title) + '" data-artist="Journal of Experiments · HumansTest.com"' +
      ' data-full-src="' + e.audio + '?v=' + e.audioLength + '" data-full-duration="' + e.duration + '"' +
      ' data-young-src="' + e.audioYoung + '?v=' + e.audioYoungLength + '" data-young-duration="' + e.durationYoung + '">' +
      '<audio class="audio-card__native" controls preload="none" src="' + e.audio + '?v=' + e.audioLength + '"></audio>' + SITE.audioCardUi + '</div>';
    var toggle = '<p class="reader-toggle" id="js-reader-toggle" hidden><span class="reader-toggle__state">Reading the full piece</span>' +
      '<span class="reader-toggle__sep" aria-hidden="true">·</span>' +
      '<button type="button" class="reader-toggle__button" aria-pressed="false" aria-controls="reader-full reader-young">Read a version for younger readers</button></p>';
    var body;
    if (text) {
      body = '<div class="post" id="reader-full">' + text.full + '</div>' +
        '<div class="post post--young" id="reader-young" hidden>' + text.young + '</div>';
    } else {
      window.MARKS_NO_READING = true;        // nothing to read here, so nothing to watch
      var real = Object.keys(SITE.texts).map(function (s) { return '<a href="' + entryHref(find(s)) + '">' + esc(find(s).title) + '</a>'; }).join(', ');
      body = '<div class="post" id="reader-full"><p class="mock-stub">The mock-up carries the text of three entries only: ' + real +
        '. This page has this entry’s real narration above and the by-hand press below, so listening and marking can be tried here; reading can be tried on those three.</p></div>' +
        '<div class="post post--young" id="reader-young" hidden><p class="mock-stub">The younger version’s text is not in the mock-up either; its narration is.</p></div>';
    }
    var more = SITE.entries.filter(function (x) { return x !== e; }).slice(0, 3).map(function (x) {
      return '<li><a href="' + entryHref(x) + '">' + esc(x.title) + '</a></li>';
    }).join('');
    var prev = SITE.entries[i + 1], next = SITE.entries[i - 1];
    document.body.setAttribute('data-entry', e.slug);
    document.body.setAttribute('data-words', e.words);
    document.body.setAttribute('data-words-young', e.wordsYoung);
    document.getElementById('mock-page').innerHTML = shell(
      '<header class="post-header"><h1 class="post-title">' + esc(e.title) + '</h1>' +
      '<p class="post-subtitle">' + esc(e.subtitle) + '</p>' + card + toggle +
      '<p class="marks-line" id="js-marks-line" hidden></p>' +                       /* new: the line under the header */
      '</header>' +
      '<span class="time">' + month + '</span> <span class="categories">&raquo; <a href="' + listHref() + '">experiments</a></span>' +
      '<div class="content">' + body +
      '<p class="marks-foot" id="js-marks-foot" hidden></p>' +                        /* new: the press at the foot of the text */
      SITE.improve + '</div>' +
      '<div class="more-in"><div class="more-in__label">More in experiments</div><ul>' + more + '</ul></div>' +
      '<div class="PageNavigation">' +
      (prev ? '<a class="prev" href="' + entryHref(prev) + '">&laquo; ' + esc(prev.title) + '</a>' : '') +
      (next ? '<a class="next" href="' + entryHref(next) + '">' + esc(next.title) + ' &raquo;</a>' : '') + '</div>');
    document.title = e.title + ' - Journal of Experiments (mock-up)';
  }

  /* ---------- Sample marks ---------- */
  function sample() {
    var now = Date.now();
    function ago(days, hour) { var d = new Date(now - days * DAY); if (days) d.setHours(hour || 21, 14, 0, 0); return d.getTime(); }
    var ship = find('ship-twenty-nine');
    var e = {
      'ship-twenty-nine':     { listening: { at: ago(1), text: 'full', sec: 1570, of: 2559 } },
      'seven-feet':           { reading: { at: ago(2), text: 'full', heading: 'the-second-heating', title: 'The second heating', part: 0.47, spent: 620, words: 6494 } },
      'sixty-two-volunteers': { read: { at: ago(1, 8), text: 'full', by: 'page' } },
      'sixty-feet':           { heard: { at: ago(3), text: 'full' } },
      'three-eggs':           { read: { at: ago(12), text: 'full', by: 'page' }, heard: { at: ago(3, 7), text: 'full' } },
      'rod-nine':             { read: { at: ago(12), text: 'young', by: 'page' } },
      'twenty-five-hundred':  { heard: { at: ago(5), text: 'young' } },
      'eight-percent':        { read: { at: ago(20), text: 'full', by: 'page' } },
      'a-million-tons':       { read: { at: ago(34), text: 'full', by: 'hand' } },
      'sixteen-reindeer':     { read: { at: ago(49), text: 'full', by: 'page' } },
      'dive-eighty-eight':    { heard: { at: ago(50), text: 'full' } }
    };
    forgetPositions();
    try { localStorage.setItem('listening-position:' + ship.audio, '1570'); } catch (err) {}   // the site's player resumes from its own key
    Marks.replace({ v: 1, e: e });
  }
  function forgetPositions() {
    try {
      Object.keys(localStorage).forEach(function (k) { if (k.indexOf('listening-position:') === 0) localStorage.removeItem(k); });
      sessionStorage.removeItem('marks-filter');
    } catch (err) {}
  }

  /* ---------- The control bar ---------- */
  function bar(page) {
    if (MOCK.bare) return;
    var el = document.createElement('div');
    el.className = 'mock-bar';
    function group(label, options, current, pick) {
      var g = document.createElement('span');
      g.className = 'mock-bar__group';
      g.appendChild(document.createTextNode(label + ' '));
      options.forEach(function (o) {
        var b = document.createElement('button');
        b.type = 'button'; b.textContent = o[1];
        if (o[2]) b.title = o[2];
        if (current !== null) b.setAttribute('aria-pressed', String(o[0]) === String(current) ? 'true' : 'false');
        b.addEventListener('click', function () { pick(o[0]); });
        g.appendChild(b);
      });
      el.appendChild(g);
    }
    function set(key, value) { settings[key] = value; MOCK.save(); location.reload(); }
    var home = document.createElement('a');
    home.href = 'index.html'; home.className = 'mock-bar__home'; home.textContent = 'Mock-up';
    home.title = 'About this mock-up';
    el.appendChild(home);
    group('Treatment', [['a', 'A Margin note'], ['b', 'B Ticks'], ['c', 'C Shelf']], MOCK.treatment, function (v) {
      if (MOCK.params.get('t')) { MOCK.params.set('t', v); location.search = MOCK.params.toString(); } else set('t', v);
    });
    group('Marks', [['sample', 'Sample', 'Eleven entries in every state'], ['none', 'None', 'A first visit: nothing kept']], null, function (v) {
      if (v === 'sample') sample(); else { forgetPositions(); Marks.forgetAll(); }
      if (page === 'entry') location.reload();
    });
    group('Look', [['auto', 'Auto'], ['light', 'Light'], ['dark', 'Dark']], window.siteTheme.get(), function (v) { window.siteTheme.set(v); location.reload(); });
    group('Pretend it is', [[0, 'today'], [21, '3 weeks on'], [425, '14 months on']], settings.clockDays || 0, function (v) { set('clockDays', v); });
    group('Dates', [['days', '“3 weeks ago”'], ['date', '“on 21 November”']], Marks.style, function (v) { set('style', v); });
    if (page === 'entry') {
      group('Time to count as read', [[true, '5 seconds'], [false, 'real']], window.MARKS_FAST, function (v) { set('fast', v); });
    }
    document.body.insertBefore(el, document.body.firstChild);
  }

  window.MockPage = { list: function () { list(); bar('list'); }, entry: function () { entry(); bar('entry'); }, sample: sample };
})();
