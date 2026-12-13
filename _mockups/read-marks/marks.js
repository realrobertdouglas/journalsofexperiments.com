/*  Marks: what this reader has read or listened to, kept in this browser and nowhere else.

    One record per entry, whichever text (full or younger) and whichever way (read or heard), under one key,
    "marks", as JSON:

      { v: 1, e: { "<entry slug>": {
          read:      { at, text, by },         finished reading; by "page" (the page saw it) or "hand" (the press)
          heard:     { at, text },             the narration played to its sign-off
          reading:   { at, text, heading, title, part, spent, words }   started and not finished: the furthest heading passed
          listening: { at, text, sec, of },    started and not finished: where the narration stands
          cleared:   at                        "Mark as unread" was pressed then (so a later sync does not undo it)
      } } }

    `at` is milliseconds; `text` is "full" or "young". Everything a page draws comes from Marks.state(slug).
    One blob under one key is the shape a sync would send as it is: each field carries its own time, so two
    devices merge by keeping the later of each (Marks.merge).

    Where the browser gives no storage (some private windows, storage switched off) the marks live for the page
    only and Marks.kept is false, so a page can stay quiet rather than promise what it cannot keep.
*/
(function () {
  var KEY = 'marks';
  var memory = null;                       // the fallback when storage refuses
  var kept = true;
  var listeners = [];

  function now() { return Date.now() + (window.MARKS_CLOCK_OFFSET || 0); }   // the offset is the mock-up's clock

  function empty() { return { v: 1, e: {} }; }
  function load() {
    if (memory) return memory;
    try {
      var d = JSON.parse(localStorage.getItem(KEY));
      if (d && d.v === 1 && d.e) return d;
    } catch (e) {}
    return empty();
  }
  function save(d) {
    try { localStorage.setItem(KEY, JSON.stringify(d)); memory = null; kept = true; }
    catch (e) { memory = d; kept = false; }
    listeners.forEach(function (fn) { try { fn(); } catch (e) {} });
  }
  function change(slug, fn) {
    var d = load();
    var rec = d.e[slug] || {};
    fn(rec);
    if (Object.keys(rec).length) d.e[slug] = rec; else delete d.e[slug];
    save(d);
  }

  /* What a page needs to know about one entry.
     kind: "none", "started" or "done". A finished entry stays "done" while it is being read or heard again.
     For "done": ways ("read", "heard" or both, the later last), at (the later of them), text, by.
     For "started": way ("read" or "listen") and the place. */
  function state(slug) {
    var rec = load().e[slug];
    if (!rec) return { kind: 'none' };
    var done = [];
    if (rec.read) done.push({ way: 'read', at: rec.read.at, text: rec.read.text, by: rec.read.by });
    if (rec.heard) done.push({ way: 'heard', at: rec.heard.at, text: rec.heard.text });
    done.sort(function (a, b) { return a.at - b.at; });
    var places = [];
    if (rec.reading) places.push({ way: 'read', at: rec.reading.at, place: rec.reading });
    if (rec.listening) places.push({ way: 'listen', at: rec.listening.at, place: rec.listening });
    places.sort(function (a, b) { return b.at - a.at; });
    if (done.length) {
      var last = done[done.length - 1];
      return { kind: 'done', ways: done.map(function (x) { return x.way; }), each: done, at: last.at, text: last.text,
               youngOnly: done.every(function (x) { return x.text === 'young'; }), reading: rec.reading, listening: rec.listening };
    }
    if (places.length) return { kind: 'started', way: places[0].way, at: places[0].at, reading: rec.reading, listening: rec.listening };
    return { kind: 'none' };
  }

  /* Merging two copies (this browser's and another device's): for each entry and each field, the later wins;
     a later "Mark as unread" removes what was finished before it. Not used until there is a sync. */
  function merge(a, b) {
    var out = empty();
    var slugs = {};
    Object.keys(a.e).concat(Object.keys(b.e)).forEach(function (s) { slugs[s] = true; });
    Object.keys(slugs).forEach(function (slug) {
      var x = a.e[slug] || {}, y = b.e[slug] || {}, rec = {};
      ['read', 'heard', 'reading', 'listening'].forEach(function (f) {
        var later = !x[f] ? y[f] : !y[f] ? x[f] : (x[f].at >= y[f].at ? x[f] : y[f]);
        if (later) rec[f] = later;
      });
      var cleared = Math.max(x.cleared || 0, y.cleared || 0);
      if (cleared) {
        rec.cleared = cleared;
        ['read', 'heard', 'reading', 'listening'].forEach(function (f) { if (rec[f] && rec[f].at <= cleared) delete rec[f]; });
      }
      if (Object.keys(rec).length) out.e[slug] = rec;
    });
    return out;
  }

  /* When, in words. Two ways of saying it, so the mock-up can show both:
     "days":  today, yesterday, 3 days ago, 3 weeks ago, 2 months ago, over a year ago
     "date":  today, yesterday, 3 days ago, then from a week on the date itself: on 9 December, in December 2025 */
  var READING_PACE = 250;                  // words a minute, for "about 14 min left to read"
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  function daysSince(at) {
    var a = new Date(at), b = new Date(now());
    a.setHours(0, 0, 0, 0); b.setHours(0, 0, 0, 0);
    return Math.round((b - a) / 86400000);
  }
  function when(at, style) {
    var days = daysSince(at), d = new Date(at);
    if (days <= 0) return 'today';
    if (days === 1) return 'yesterday';
    if ((style || api.style) === 'days') {
      if (days < 14) return days + ' days ago';
      if (days < 60) return Math.floor(days / 7) + ' weeks ago';
      if (days < 365) return Math.floor(days / 30.4) + ' months ago';
      return 'over a year ago';
    }
    if (days < 7) return days + ' days ago';
    if (days < 300) return 'on ' + d.getDate() + ' ' + MONTHS[d.getMonth()];
    return 'in ' + MONTHS[d.getMonth()] + ' ' + d.getFullYear();
  }
  function minutes(seconds) {               // "16 min", never "0 min"
    return Math.max(1, Math.round(seconds / 60)) + ' min';
  }

  /* The short label for a list, and the sentence for the entry's own page. */
  function label(slug) {
    var s = state(slug);
    if (s.kind === 'done') {
      var verb = s.ways.length === 2 ? 'Read and listened' : s.ways[0] === 'read' ? 'Read' : 'Listened';
      return verb + ' ' + when(s.at);
    }
    if (s.kind === 'started') {
      if (s.way === 'listen') return minutes(s.listening.of - s.listening.sec) + ' left to hear';
      return s.reading.words ? 'About ' + minutes(s.reading.words * (1 - (s.reading.part || 0)) / READING_PACE * 60) + ' left to read' : 'Started';
    }
    return '';
  }
  function sentence(slug) {
    var s = state(slug);
    if (s.kind !== 'done') return '';
    var parts = s.each.map(function (x, i) {
      var what = x.text === 'young' ? 'the younger version' : (i === 0 ? 'this' : 'it');
      return (x.way === 'read' ? 'read ' + what : 'listened to ' + what) + ' ' + when(x.at);
    });
    return 'You ' + parts.join(' and ') + '.';
  }

  var api = {
    style: 'days',
    get kept() { return kept; },
    now: now,
    all: function () { return load().e; },
    state: state,
    label: label,
    sentence: sentence,
    when: when,
    minutes: minutes,
    merge: merge,
    count: function () {                    // { done, started } over everything kept
      var e = load().e, n = { done: 0, started: 0 };
      Object.keys(e).forEach(function (slug) { var k = state(slug).kind; if (k !== 'none') n[k]++; });
      return n;
    },
    setRead: function (slug, text, by) {
      change(slug, function (r) { r.read = { at: now(), text: text || 'full', by: by || 'page' }; delete r.reading; delete r.cleared; });
    },
    setHeard: function (slug, text) {
      change(slug, function (r) { r.heard = { at: now(), text: text || 'full' }; delete r.listening; delete r.cleared; });
    },
    setReading: function (slug, place) {    // { text, heading, title, part, spent, words }
      change(slug, function (r) { place.at = now(); r.reading = place; });
    },
    setListening: function (slug, place) {  // { text, sec, of }
      change(slug, function (r) { place.at = now(); r.listening = place; });
    },
    clear: function (slug) {                // "Mark as unread": forgets the entry, and remembers that it was asked
      change(slug, function (r) { Object.keys(r).forEach(function (k) { delete r[k]; }); r.cleared = now(); });
    },
    forgetAll: function () { save(empty()); },
    replace: function (d) { save(d); },     // the mock-up's sample marks; a sync would use it after merge
    onChange: function (fn) { listeners.push(fn); }
  };
  window.addEventListener('storage', function (e) {   // another tab changed the marks
    if (e.key === KEY || e.key === null) listeners.forEach(function (fn) { try { fn(); } catch (err) {} });
  });
  window.Marks = api;
})();
