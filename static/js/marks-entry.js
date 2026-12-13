/*  Marks on an entry's page (_layouts/post.html). Needs static/js/marks.js, and reads the page as the layout
    builds it: the texts (#reader-full and #reader-young, or the single div.post), their h2 headings, the audio
    card (#js-audio-player and its <audio>) and the reader toggle's "reader:change" event. It changes none of them:
    the player (audio-player.js) and the toggle (reader-toggle.js) are left as they are.

    The layout hands over <div class="content" id="js-marks-entry" data-entry="<slug>">, each text's length as
    data-words on its div, an empty <p id="js-marks-line"> under the header and an empty <p id="js-marks-foot">
    at the foot of the text.

    Read: the reader has come to the end of the lesson (the Sources heading has reached the window in the full
    text; the end of the text in the younger one) and has spent a believable time with the page, a quarter of
    what the text takes at 250 words a minute (about five minutes for a full entry, two for a younger version).
    Time counts only while the tab is showing, the narration is not playing and the reader has moved in the last
    three minutes; two sittings add up.
    Started reading: past the first section heading, with half a minute on the page. The furthest heading passed
    is kept, so the page can offer "Carry on from there".
    Listened: the narration plays into its last twelve seconds. Every narration ends with a sign-off ("That was …,
    from Journal of Experiments …"); measured on eight files, the lesson's last word falls 11 to 13 seconds before
    the end of the file. Dragging to the end and playing counts, as it does in a podcast app.
    Started listening: fifteen seconds played. Where it stands is kept beside the mark for the list's "16 min left
    to hear"; the player keeps its own position to resume from.
    By hand: "Mark as read" at the foot of the text, for an entry heard in a podcast app or read elsewhere, and
    "Mark as unread" to undo any of it.
    Styles: main.css .marks-line, .marks-foot.
*/
(function () {
  var Marks = window.Marks;
  var page = document.getElementById('js-marks-entry');
  var slug = page && page.getAttribute('data-entry');
  if (!Marks || !slug) return;

  var WORDS_PER_MINUTE = 250, SHARE = 0.25;
  var START_AFTER = 30;                    // seconds on the page before "started"
  var IDLE_AFTER = 180;                    // seconds without a movement before the clock stops
  var LISTEN_AFTER = 15;                   // seconds played before "started"
  var SIGN_OFF = 12;                       // the narration's last seconds, after the lesson

  var full = document.getElementById('reader-full') || page.querySelector('div.post');
  var young = document.getElementById('reader-young');
  var card = document.getElementById('js-audio-player');
  var audio = card && card.querySelector('audio');
  var top = document.getElementById('js-marks-line');
  var foot = document.getElementById('js-marks-foot');
  if (!full) return;

  function showing() { return young && !young.hidden ? 'young' : 'full'; }
  function textEl() { return showing() === 'young' ? young : full; }
  function wordCount() { return Number(textEl().getAttribute('data-words')) || 3000; }
  function needed() { return Math.round(wordCount() / WORDS_PER_MINUTE * 60 * SHARE); }   // seconds of believable time
  function playing() { return !!(audio && !audio.paused && !audio.ended); }

  /* ---------- Reading ---------- */
  var spent = { full: 0, young: 0 };
  var lastMove = Date.now();
  var saved = Marks.state(slug).reading;
  if (saved && saved.spent) spent[saved.text === 'young' ? 'young' : 'full'] = saved.spent;   // a second sitting counts
  ['scroll', 'keydown', 'pointerdown', 'pointermove', 'touchstart'].forEach(function (name) {
    window.addEventListener(name, function () { lastMove = Date.now(); }, { passive: true });
  });

  function lastHeadingPassed() {            // the last heading above two fifths of the window
    var line = window.innerHeight * 0.4, found = null;
    Array.prototype.forEach.call(textEl().querySelectorAll('h2[id]'), function (h) {
      if (h.getBoundingClientRect().top <= line) found = h;
    });
    return found;
  }
  function lessonEnd() {                    // where the lesson ends: the Sources heading, or the end of the text
    var el = textEl();
    var sources = el.querySelector('h2#sources');
    return sources ? sources.getBoundingClientRect().top : el.getBoundingClientRect().bottom;
  }
  function part() {                         // 0 to 1 through the text
    var box = textEl().getBoundingClientRect();
    return Math.max(0, Math.min(1, (window.innerHeight * 0.4 - box.top) / Math.max(1, box.height)));
  }
  function tick() {
    if (!Marks.on() || document.visibilityState !== 'visible' || playing()) return;
    if (Date.now() - lastMove > IDLE_AFTER * 1000) return;
    var text = showing();
    spent[text] += 1;
    var s = Marks.state(slug);
    if (s.kind === 'done' && s.ways.indexOf('read') >= 0) return;
    if (spent[text] >= needed() && lessonEnd() <= window.innerHeight) {
      said = 'Marked as read.';
      Marks.setRead(slug, text, 'page');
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
    var version = function () {
      var youngSrc = (card.getAttribute('data-young-src') || '').split('?')[0];
      return youngSrc && (audio.getAttribute('src') || '').split('?')[0] === youngSrc ? 'young' : 'full';
    };
    var length = function () { return isFinite(audio.duration) && audio.duration > 0 ? audio.duration : 0; };
    var keepPlace = function () {
      var of = length(), t = audio.currentTime || 0;
      if (!of || played < LISTEN_AFTER || t < 1 || of - t <= SIGN_OFF) return;
      lastKept = t;
      Marks.setListening(slug, { text: version(), sec: Math.floor(t), of: Math.round(of) });
    };
    var heard = function () {
      var s = Marks.state(slug);
      var already = s.kind === 'done' && s.each.some(function (x) { return x.way === 'heard' && Date.now() - x.at < 60000; });
      if (already) return;                  // the last seconds fire many times; one mark is enough
      said = 'Marked as listened.';
      Marks.setHeard(slug, version());
    };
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
  var said = '';                            // "Marked as read." just after the page marks it; the dated sentence afterwards
  function button(text, fn) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'marks-press'; b.textContent = text;
    b.addEventListener('click', fn);
    return b;
  }
  function span(text, cls) { var s = document.createElement('span'); if (cls) s.className = cls; s.textContent = text; return s; }
  function sep() { var s = span('·', 'marks-sep'); s.setAttribute('aria-hidden', 'true'); return s; }
  function then(b) { var t = document.createElement('span'); t.className = 'marks-then'; t.appendChild(sep()); t.appendChild(b); return t; }   // the dot stays with its press when the line wraps

  function carryOn(place) {
    if (place.text !== showing() && young) {
      try { document.dispatchEvent(new CustomEvent('reader:set', { detail: { mode: place.text } })); } catch (e) {}
    }
    var h = null;                           // looked up inside the text that is showing: the two texts may share an id
    Array.prototype.forEach.call(textEl().querySelectorAll('h2[id]'), function (x) { if (x.id === place.heading) h = x; });
    if (!h) return;
    h.scrollIntoView({ behavior: 'smooth', block: 'start' });
    [900, 2200].forEach(function (ms) {     // pictures above may still be loading and move it; settle on the heading
      setTimeout(function () {
        var off = Math.abs(h.getBoundingClientRect().top);
        if (off > 12 && off < 400) h.scrollIntoView({ block: 'start' });   // not if the reader has scrolled away
      }, ms);
    });
  }
  function draw() {
    var s = Marks.state(slug), on = Marks.on();
    if (top) {
      top.textContent = '';
      top.hidden = true;
      if (s.kind === 'done') {
        top.appendChild(span(Marks.sentence(slug)));
        top.hidden = false;
      } else if (s.kind === 'started' && s.reading && s.reading.title && s.reading.part > 0.02) {
        var here = lastHeadingPassed();
        if (!here || here.id !== s.reading.heading) {   // not offered once the reader is already there
          top.appendChild(span('You stopped at “' + s.reading.title + '” ' + Marks.when(s.reading.at) + '.'));
          top.appendChild(then(button('Carry on from there', function () { carryOn(s.reading); })));
          top.hidden = false;
        }
      }
    }
    if (foot) {
      foot.textContent = '';
      foot.hidden = !on;
      if (!on) return;
      if (s.kind === 'done') {
        foot.appendChild(span(said || Marks.sentence(slug)));
        foot.appendChild(then(button('Mark as unread', function () { said = ''; Marks.clear(slug); })));
      } else {
        foot.appendChild(button('Mark as read', function () { said = ''; Marks.setRead(slug, showing(), 'hand'); }));
        foot.appendChild(span('if you heard it in a podcast app, or read it somewhere else', 'marks-foot__hint'));
      }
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
