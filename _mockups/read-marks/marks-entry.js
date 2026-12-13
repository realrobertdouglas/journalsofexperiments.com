/*  Marks on an entry's page. Needs marks.js, and reads the page as post.html builds it: the texts
    (#reader-full and #reader-young, or the single div.post), their h2 headings, the audio card
    (#js-audio-player and its <audio>) and the reader toggle's "reader:change" event. It changes none of them:
    the player and the toggle are the site's own scripts, untouched.

    The page hands over <body data-entry="<slug>" data-words="5091" data-words-young="2309">.

    Read: the reader has come to the end of the lesson (the Sources heading has reached the window in the full
    text; the end of the text in the younger one) and has spent a believable time with the page, a quarter of
    what the text takes at 250 words a minute. Time counts only while the tab is showing, the narration is not
    playing and the reader has moved in the last three minutes.
    Started reading: past the first section heading, with half a minute on the page. The last heading passed is
    kept, so the page can offer to carry on from it.
    Listened: the narration plays into its last fifteen seconds, which is the sign-off after the lesson.
    Started listening: fifteen seconds played. Where it stands is kept beside the mark; the player itself already
    keeps the position it resumes from.
    By hand: "Mark as read" at the foot of the text, for an entry heard in a podcast app or read elsewhere, and
    "Mark as unread" to undo any of it.
*/
(function () {
  var Marks = window.Marks;
  var slug = document.body.getAttribute('data-entry');
  if (!Marks || !slug) return;

  var FAST = !!window.MARKS_FAST;          // the mock-up's short timings, so a visitor need not wait six minutes
  var WORDS_PER_MINUTE = 250, SHARE = 0.25;
  var START_AFTER = FAST ? 2 : 30;         // seconds on the page before "started"
  var IDLE_AFTER = 180;                    // seconds without a movement before the clock stops
  var LISTEN_AFTER = FAST ? 3 : 15;        // seconds played before "started"
  var SIGN_OFF = 15;                       // the narration's last seconds: "That was …, from Journal of Experiments."

  var full = document.getElementById('reader-full') || document.querySelector('div.post');
  var young = document.getElementById('reader-young');
  var card = document.getElementById('js-audio-player');
  var audio = card && card.querySelector('audio');
  var top = document.getElementById('js-marks-line');     // the line under the header
  var foot = document.getElementById('js-marks-foot');    // the line at the foot of the text
  if (!full) return;

  function showing() { return young && !young.hidden ? 'young' : 'full'; }
  function textEl() { return showing() === 'young' ? young : full; }
  function wordCount() { return Number(document.body.getAttribute(showing() === 'young' ? 'data-words-young' : 'data-words')) || 3000; }
  function needed() {                       // seconds of believable time for the text that is showing
    if (FAST) return 5;
    return Math.round(wordCount() / WORDS_PER_MINUTE * 60 * SHARE);
  }
  function playing() { return !!(audio && !audio.paused && !audio.ended); }

  /* ---------- Reading ---------- */
  var spent = { full: 0, young: 0 };
  var lastMove = Date.now();
  var saved = Marks.state(slug).reading;
  if (saved && saved.spent) spent[saved.text === 'young' ? 'young' : 'full'] = saved.spent;   // a second sitting counts
  ['scroll', 'keydown', 'pointerdown', 'pointermove', 'touchstart'].forEach(function (name) {
    window.addEventListener(name, function () { lastMove = Date.now(); }, { passive: true });
  });

  function headings() { return Array.prototype.slice.call(textEl().querySelectorAll('h2[id]')); }
  function lastHeadingPassed() {            // the last heading above two fifths of the window
    var line = window.innerHeight * 0.4, found = null;
    headings().forEach(function (h) { if (h.getBoundingClientRect().top <= line) found = h; });
    return found;
  }
  function lessonEnd() {                    // where the lesson ends: the Sources heading, or the end of the text
    var el = textEl();
    var sources = el.querySelector('h2#sources');
    return sources ? sources.getBoundingClientRect().top : el.getBoundingClientRect().bottom;
  }
  function part() {
    var box = textEl().getBoundingClientRect();
    return Math.max(0, Math.min(1, (window.innerHeight * 0.4 - box.top) / Math.max(1, box.height)));
  }
  function tick() {
    if (window.MARKS_NO_READING) return;    // the mock-up's pages without a text
    if (document.visibilityState !== 'visible' || playing()) return;
    if (Date.now() - lastMove > IDLE_AFTER * 1000) return;
    var text = showing();
    spent[text] += 1;
    var s = Marks.state(slug);
    var doneReading = s.kind === 'done' && s.ways.indexOf('read') >= 0;
    if (doneReading) return;
    if (spent[text] >= needed() && lessonEnd() <= window.innerHeight) {
      Marks.setRead(slug, text, 'page');
      announce('Marked as read.');
      return;
    }
    var h = lastHeadingPassed();
    if (h && spent[text] >= START_AFTER) {
      var was = s.reading, here = Math.round(part() * 100) / 100;
      if (was && was.text === text && here < was.part - 0.01) return;   // the place only moves forward: it is the furthest reached
      var moved = !was || was.heading !== h.id || was.text !== text;
      if (moved || spent[text] - (was.spent || 0) >= 10) {
        Marks.setReading(slug, { text: text, heading: h.id, title: h.textContent.trim(), part: here, spent: spent[text], words: wordCount() });
      }
    }
  }
  setInterval(tick, 1000);

  /* ---------- Listening ---------- */
  if (audio) {
    var played = 0, lastTime = null, lastKept = 0;
    function version() {
      var youngSrc = (card.getAttribute('data-young-src') || '').split('?')[0];
      return youngSrc && (audio.getAttribute('src') || '').split('?')[0] === youngSrc ? 'young' : 'full';
    }
    function length() { return isFinite(audio.duration) && audio.duration > 0 ? audio.duration : 0; }
    function keepPlace() {
      var of = length(), t = audio.currentTime || 0;
      if (!of || played < LISTEN_AFTER || t < 1 || of - t <= SIGN_OFF) return;
      lastKept = t;
      Marks.setListening(slug, { text: version(), sec: Math.floor(t), of: Math.round(of) });
    }
    function heard() {
      var s = Marks.state(slug);
      var already = s.kind === 'done' && s.each.some(function (x) { return x.way === 'heard' && Marks.now() - x.at < 60000; });
      if (already) return;                  // the last seconds fire many times; one mark is enough
      Marks.setHeard(slug, version());
      announce('Marked as listened.');
    }
    audio.addEventListener('timeupdate', function () {
      var t = audio.currentTime || 0;
      if (playing()) {
        if (lastTime !== null && t > lastTime && t - lastTime < 2) played += t - lastTime;   // played, not scrubbed
        var of = length();
        if (of && of - t <= SIGN_OFF && played >= 1) heard();
        else if (Math.abs(t - lastKept) >= 5) keepPlace();
      }
      lastTime = t;
    });
    audio.addEventListener('ended', function () { if (played >= 1) heard(); });
    audio.addEventListener('pause', keepPlace);
    audio.addEventListener('emptied', function () { lastTime = null; });   // the other version was loaded
    window.addEventListener('pagehide', keepPlace);
  }

  /* ---------- What the page says ---------- */
  var said = '';
  function announce(text) { said = text; draw(); }
  function button(text, fn) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'marks-press'; b.textContent = text;
    b.addEventListener('click', fn);
    return b;
  }
  function sep() { var s = document.createElement('span'); s.className = 'marks-sep'; s.setAttribute('aria-hidden', 'true'); s.textContent = '·'; return s; }
  function span(text, cls) { var s = document.createElement('span'); if (cls) s.className = cls; s.textContent = text; return s; }

  function carryOn(place) {
    if (place.text !== showing() && young) {
      try { document.dispatchEvent(new CustomEvent('reader:set', { detail: { mode: place.text } })); } catch (e) {}
    }
    var h = textEl().querySelector('#' + (window.CSS && CSS.escape ? CSS.escape(place.heading) : place.heading));
    if (!h) return;
    h.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(function () {                // pictures above may have loaded and moved it; settle on the heading
      if (Math.abs(h.getBoundingClientRect().top) > 12) h.scrollIntoView({ block: 'start' });
    }, 900);
  }
  function draw() {
    var s = Marks.state(slug);
    if (top) {
      top.textContent = '';
      top.hidden = true;
      if (s.kind === 'done') {
        top.appendChild(span(Marks.sentence(slug), 'marks-line__state'));
        top.hidden = false;
      } else if (s.kind === 'started' && s.reading && s.reading.title && s.reading.part > 0.02) {
        var here = lastHeadingPassed();
        if (!here || here.id !== s.reading.heading) {   // not offered once the reader is already there
          top.appendChild(span('You stopped at “' + s.reading.title + '” ' + Marks.when(s.reading.at) + '.', 'marks-line__state'));
          top.appendChild(sep());
          top.appendChild(button('Carry on from there', function () { carryOn(s.reading); }));
          top.hidden = false;
        }
      }
    }
    if (foot) {
      foot.textContent = '';
      if (s.kind === 'done') {
        foot.appendChild(span(said || Marks.sentence(slug), 'marks-foot__state'));
        foot.appendChild(sep());
        foot.appendChild(button('Mark as unread', function () { said = ''; Marks.clear(slug); }));
      } else {
        foot.appendChild(button('Mark as read', function () { said = ''; Marks.setRead(slug, showing(), 'hand'); }));
        foot.appendChild(span('if you heard it in a podcast app, or read it somewhere else', 'marks-foot__hint'));
      }
      foot.hidden = false;
    }
  }
  var scrolled = null;                      // the offer to carry on comes and goes with where the reader is
  window.addEventListener('scroll', function () {
    if (scrolled) return;
    scrolled = setTimeout(function () { scrolled = null; if (Marks.state(slug).kind === 'started') draw(); }, 400);
  }, { passive: true });
  Marks.onChange(draw);
  document.addEventListener('reader:change', draw);
  draw();
})();
