/*  Marks: what this reader has read or listened to, kept in this browser and nowhere else. Nothing is sent.
    This file is the store and the wording; static/js/marks-list.js draws the marks on a list of entries,
    marks-entry.js watches an entry's page and draws its two lines, marks-about.js is the About page's section.

    One record per entry, whichever text (full or younger) and whichever way (read or heard), all under one key,
    "marks", as JSON:

      { v: 1, e: { "<entry slug>": {
          read:      { at, text, by },         finished reading; by "page" (the page saw it) or "hand" (the press)
          heard:     { at, text },             the narration played into its sign-off
          reading:   { at, text, heading, title, part, spent, words }   started and not finished: the furthest heading passed
          listening: { at, text, sec, of },    started and not finished: where the narration stands
          cleared:   at                        "Mark as unread" was pressed then
      } } }

    `at` is milliseconds; `text` is "full" or "young". Everything a page draws comes from Marks.state(slug).
    Each field carries its own time so that two copies (two devices, if the marks are ever synced) can be merged
    by keeping the later of each; `cleared` is there so a merge does not undo a "Mark as unread".

    "marks-off" = "1" is the About page's switch: nothing is noted and nothing is shown while it is set.
    Where the browser gives no storage the marks live for the page only. Safari clears a site's storage after a
    week of use without a visit, so a mark is a convenience, not a record.
*/
(function () {
  var KEY = 'marks', OFF = 'marks-off';
  var memory = null;                       // the fallback when storage refuses
  var listeners = [];

  function empty() { return { v: 1, e: {} }; }
  function load() {
    if (memory) return memory;
    try {
      var d = JSON.parse(localStorage.getItem(KEY));
      if (d && d.v === 1 && d.e) return d;
    } catch (e) {}
    return empty();
  }
  function tell() { listeners.forEach(function (fn) { try { fn(); } catch (e) {} }); }
  function save(d) {
    try { localStorage.setItem(KEY, JSON.stringify(d)); memory = null; }
    catch (e) { memory = d; }
    tell();
  }
  function on() {
    try { return localStorage.getItem(OFF) !== '1'; } catch (e) { return true; }
  }
  function change(slug, fn) {
    if (!on()) return;
    var d = load();
    var rec = d.e[slug] || {};
    fn(rec);
    if (Object.keys(rec).length) d.e[slug] = rec; else delete d.e[slug];
    save(d);
  }

  /* What a page needs to know about one entry.
     kind: "none", "started" or "done". A finished entry stays "done" while it is being read or heard again.
     For "done": ways ("read", "heard" or both, the later last), each of them, and at (the later).
     For "started": way ("read" or "listen") and the places. */
  function state(slug) {
    var rec = on() ? load().e[slug] : null;
    if (!rec) return { kind: 'none' };
    var done = [];
    if (rec.read) done.push({ way: 'read', at: rec.read.at, text: rec.read.text, by: rec.read.by });
    if (rec.heard) done.push({ way: 'heard', at: rec.heard.at, text: rec.heard.text });
    done.sort(function (a, b) { return a.at - b.at; });
    if (done.length) {
      return { kind: 'done', ways: done.map(function (x) { return x.way; }), each: done, at: done[done.length - 1].at,
               reading: rec.reading, listening: rec.listening };
    }
    var listen = rec.listening && (!rec.reading || rec.listening.at >= rec.reading.at);
    if (rec.reading || rec.listening) {
      return { kind: 'started', way: listen ? 'listen' : 'read', at: (listen ? rec.listening : rec.reading).at,
               reading: rec.reading, listening: rec.listening };
    }
    return { kind: 'none' };
  }

  /* When, in words: today, yesterday, 3 days ago; from a week on the date itself (on 9 December); once it is most
     of a year old, the month (in December 2026). A date does not go stale the way "7 weeks ago" does. */
  var READING_PACE = 250;                  // words a minute, for "about 14 min left to read"
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  function when(at) {
    var a = new Date(at), b = new Date();
    a.setHours(0, 0, 0, 0); b.setHours(0, 0, 0, 0);
    var days = Math.round((b - a) / 86400000), d = new Date(at);
    if (days <= 0) return 'today';
    if (days === 1) return 'yesterday';
    if (days < 7) return days + ' days ago';
    if (days < 300) return 'on ' + d.getDate() + ' ' + MONTHS[d.getMonth()];
    return 'in ' + MONTHS[d.getMonth()] + ' ' + d.getFullYear();
  }
  function minutes(seconds) {               // "16 min", never "0 min"
    return Math.max(1, Math.round(seconds / 60)) + ' min';
  }

  /* The short note for a list ("read on 30 November", "16 min left to hear"), and the sentence for the entry's
     own page ("You read this on 12 November and listened to it 3 days ago."). */
  function note(slug) {
    var s = state(slug);
    if (s.kind === 'done') {
      return (s.ways.length === 2 ? 'read and listened' : s.ways[0] === 'read' ? 'read' : 'listened') + ' ' + when(s.at);
    }
    if (s.kind === 'started') {
      if (s.way === 'listen') return minutes(s.listening.of - s.listening.sec) + ' left to hear';
      return s.reading.words ? 'about ' + minutes(s.reading.words * (1 - (s.reading.part || 0)) / READING_PACE * 60) + ' left to read' : 'started';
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

  window.Marks = {
    on: on,
    setOn: function (yes) {
      try { if (yes) localStorage.removeItem(OFF); else localStorage.setItem(OFF, '1'); } catch (e) {}
      tell();
    },
    state: state,
    note: note,
    sentence: sentence,
    when: when,
    count: function () {                    // { done, started } over everything kept, switch or no switch
      var e = load().e, n = { done: 0, started: 0 };
      Object.keys(e).forEach(function (slug) {
        var r = e[slug];
        if (r.read || r.heard) n.done++; else if (r.reading || r.listening) n.started++;
      });
      return n;
    },
    setRead: function (slug, text, by) {
      change(slug, function (r) { r.read = { at: Date.now(), text: text || 'full', by: by || 'page' }; delete r.reading; delete r.cleared; });
    },
    setHeard: function (slug, text) {
      change(slug, function (r) { r.heard = { at: Date.now(), text: text || 'full' }; delete r.listening; delete r.cleared; });
    },
    setReading: function (slug, place) {    // { text, heading, title, part, spent, words }
      change(slug, function (r) { place.at = Date.now(); r.reading = place; });
    },
    setListening: function (slug, place) {  // { text, sec, of }
      change(slug, function (r) { place.at = Date.now(); r.listening = place; });
    },
    clear: function (slug) {                // "Mark as unread": forgets the entry, and remembers that it was asked
      change(slug, function (r) { Object.keys(r).forEach(function (k) { delete r[k]; }); r.cleared = Date.now(); });
    },
    forgetAll: function () {                // the About page's "Forget everything"
      memory = null;
      try { localStorage.removeItem(KEY); } catch (e) {}
      tell();
    },
    onChange: function (fn) { listeners.push(fn); }
  };
  window.addEventListener('storage', function (e) {   // another tab changed the marks
    if (e.key === KEY || e.key === OFF || e.key === null) tell();
  });
})();
