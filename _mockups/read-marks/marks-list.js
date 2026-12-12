/*  Marks on a list of entries (the front page; a category page would be the same). Needs marks.js.

    The page hands over the list as Jekyll would build it, each row naming its entry:
      <div id="js-marks-tools" hidden></div>
      <ol class="posts" id="js-marks-list"><li data-entry="<slug>"><a href="…">Title</a></li> … </ol>
    and <html data-marks="a|b|c"> picks the treatment. A build would keep one of the three and drop the rest.

    A  Margin note: a quiet note after the title; one sentence above the list counts and filters.
    B  Ticks:       a tick in place of the row's number and a quieter title, no words; pills filter;
                    "Tick off several" turns the rows into checkboxes, for entries heard in a podcast app.
    C  Shelf:       the list regrouped as a podcast app does it: Carry on, Not yet read, Read.

    In all three a reader with no marks sees the list exactly as it is today.
*/
(function () {
  var Marks = window.Marks;
  var list = document.getElementById('js-marks-list');
  var tools = document.getElementById('js-marks-tools');
  if (!Marks || !list || !tools) return;
  var treatment = document.documentElement.getAttribute('data-marks') || 'a';
  var rows = Array.prototype.slice.call(list.querySelectorAll('li[data-entry]'));
  var heading = document.querySelector('#home .section-title');
  var headingText = heading ? heading.textContent : '';
  var FILTER = 'marks-filter';
  var filter = window.MARKS_FILTER || 'all';
  try { filter = window.MARKS_FILTER || sessionStorage.getItem(FILTER) || 'all'; } catch (e) {}
  var ticking = false;                      // B's "Tick off several"

  function setFilter(f) {
    filter = f;
    try { if (f === 'all') sessionStorage.removeItem(FILTER); else sessionStorage.setItem(FILTER, f); } catch (e) {}
    draw();
  }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  }
  function press(text, fn, cls) {
    var b = el('button', cls || 'marks-press', text);
    b.type = 'button';
    b.addEventListener('click', fn);
    return b;
  }
  function lower(text) { return text.charAt(0).toLowerCase() + text.slice(1); }
  function clean() {                        // back to the list as the page built it
    rows.forEach(function (li) {
      li.hidden = false;
      li.className = '';
      li.removeAttribute('title');
      Array.prototype.slice.call(li.querySelectorAll('.marks-note, .marks-mark, .marks-check, .marks-said')).forEach(function (n) { n.remove(); });
    });
    Array.prototype.slice.call(document.querySelectorAll('.marks-shelf')).forEach(function (n) { n.remove(); });
    list.classList.remove('marks-ticks', 'is-ticking');
    list.hidden = false;
    if (heading) heading.textContent = headingText;
    tools.textContent = '';
    tools.hidden = true;
    tools.className = 'marks-tools marks-tools--' + treatment;
  }
  function shown(kind) {
    return filter === 'all' || (filter === 'unread' && kind !== 'done') || (filter === 'started' && kind === 'started');
  }
  function progress(s) {                    // 0 to 1 through a started entry
    if (s.way === 'listen') return s.listening.of ? s.listening.sec / s.listening.of : 0;
    return s.reading.part || 0;
  }
  function resumeHref(li, s) {              // a started reading opens at the heading the reader reached
    var href = li.querySelector('a').getAttribute('href');
    if (s.kind === 'started' && s.way === 'read' && s.reading.heading && s.reading.text !== 'young') return href + '#' + s.reading.heading;
    return href;
  }

  function draw() {
    clean();
    var states = rows.map(function (li) { return Marks.state(li.getAttribute('data-entry')); });
    var done = states.filter(function (s) { return s.kind === 'done'; }).length;
    var started = states.filter(function (s) { return s.kind === 'started'; }).length;
    var total = rows.length, left = total - done;
    if (!done && !started && !ticking) return;         // no marks: the list as it is today, nothing added

    if (treatment === 'a') drawNotes(states, done, started, total, left);
    else if (treatment === 'b') drawTicks(states, done, started, total, left);
    else drawShelf(states, done, started, total, left);
  }

  /* A: Margin note */
  function drawNotes(states, done, started, total, left) {
    rows.forEach(function (li, i) {
      var s = states[i];
      li.hidden = !shown(s.kind);
      if (s.kind === 'none') return;
      li.className = 'is-' + s.kind;
      li.appendChild(el('span', 'marks-note', lower(Marks.label(li.getAttribute('data-entry')))));
    });
    var p = el('p', 'marks-count');
    if (filter === 'unread') {
      p.appendChild(el('span', '', 'Showing the ' + left + ' you have not read.'));
      p.appendChild(el('span', 'marks-sep', '·'));
      p.appendChild(press('Show all ' + total, function () { setFilter('all'); }));
    } else {
      p.appendChild(el('span', '', 'You have read ' + done + ' of ' + total + '.'));
      p.appendChild(el('span', 'marks-sep', '·'));
      p.appendChild(press('Show the other ' + left, function () { setFilter('unread'); }));
    }
    tools.appendChild(p);
    tools.hidden = false;
  }

  /* B: Ticks */
  function drawTicks(states, done, started, total, left) {
    list.classList.add('marks-ticks');
    if (ticking) list.classList.add('is-ticking');
    rows.forEach(function (li, i) {
      var s = states[i], slug = li.getAttribute('data-entry');
      li.hidden = !ticking && !shown(s.kind);
      if (ticking) {
        var box = el('input', 'marks-check');
        box.type = 'checkbox';
        box.checked = s.kind === 'done';
        box.setAttribute('aria-label', 'Read: ' + li.querySelector('a').textContent);
        box.addEventListener('change', function () {
          if (box.checked) Marks.setRead(slug, 'full', 'hand'); else Marks.clear(slug);
        });
        li.insertBefore(box, li.firstChild);
      }
      if (s.kind === 'none') return;
      li.className = 'is-' + s.kind;
      var label = Marks.label(slug);
      li.title = label;
      if (!ticking) li.insertBefore(el('span', 'marks-mark', s.kind === 'done' ? '✓' : ''), li.firstChild);
      li.appendChild(el('span', 'marks-said', ', ' + lower(label)));   // for a screen reader; not shown
    });
    var pills = el('div', 'marks-pills');
    pills.setAttribute('role', 'group');
    pills.setAttribute('aria-label', 'Which entries to show');
    [['all', 'All ' + total], ['unread', 'Not yet read ' + left], ['started', 'Started ' + started]].forEach(function (f) {
      if (f[0] === 'started' && !started) return;
      var b = press(f[1], function () { ticking = false; setFilter(f[0]); }, 'marks-pill');
      b.setAttribute('aria-pressed', !ticking && filter === f[0] ? 'true' : 'false');
      pills.appendChild(b);
    });
    tools.appendChild(pills);
    tools.appendChild(press(ticking ? 'Done' : 'Tick off several', function () { ticking = !ticking; draw(); }));
    if (ticking) tools.appendChild(el('span', 'marks-hint', 'Tick the entries you have already read or heard.'));
    tools.hidden = false;
  }

  /* C: Shelf */
  function drawShelf(states, done, started, total, left) {
    var home = list.parentNode;
    rows.forEach(function (li, i) { li.hidden = states[i].kind !== 'none'; });
    if (heading) heading.textContent = 'Not yet read';
    if (left - started === 0) { list.hidden = true; if (heading) heading.textContent = 'All ' + total + ' read'; }

    if (started) {
      var on = el('div', 'marks-shelf marks-shelf--on');
      on.appendChild(el('h2', 'section-title', 'Carry on'));
      var ul = el('ul', 'marks-shelf__list');
      rows.map(function (li, i) { return { li: li, s: states[i] }; })
        .filter(function (x) { return x.s.kind === 'started'; })
        .sort(function (a, b) { return b.s.at - a.s.at; })
        .forEach(function (x) {
          var item = el('li', 'marks-shelf__item');
          var a = x.li.querySelector('a').cloneNode(true);
          a.setAttribute('href', resumeHref(x.li, x.s));
          item.appendChild(a);
          var how = el('span', 'marks-progress');
          var bar = el('span', 'marks-bar');
          bar.setAttribute('aria-hidden', 'true');
          var fill = el('span', 'marks-bar__fill');
          fill.style.width = Math.round(progress(x.s) * 100) + '%';
          bar.appendChild(fill);
          how.appendChild(bar);
          how.appendChild(el('span', 'marks-note', lower(Marks.label(x.li.getAttribute('data-entry')))));
          item.appendChild(how);
          ul.appendChild(item);
        });
      on.appendChild(ul);
      home.insertBefore(on, heading || list);
    }
    if (done) {
      var shelf = el('div', 'marks-shelf marks-shelf--done');
      shelf.appendChild(el('h2', 'section-title', 'Read'));
      var ul2 = el('ul', 'marks-shelf__list');
      var finished = rows.map(function (li, i) { return { li: li, s: states[i] }; })
        .filter(function (x) { return x.s.kind === 'done'; })
        .sort(function (a, b) { return b.s.at - a.s.at; });
      finished.forEach(function (x, n) {
        var item = el('li', 'marks-shelf__item');
        item.appendChild(x.li.querySelector('a').cloneNode(true));
        item.appendChild(el('span', 'marks-note', lower(Marks.label(x.li.getAttribute('data-entry')))));
        if (n >= 5) item.classList.add('is-more');
        ul2.appendChild(item);
      });
      shelf.appendChild(ul2);
      if (finished.length > 5) {
        var more = press('Show all ' + finished.length, function () { shelf.classList.add('is-open'); more.remove(); });
        shelf.appendChild(more);
      }
      home.appendChild(shelf);
    }
  }

  Marks.onChange(draw);
  window.addEventListener('pageshow', draw);          // back from an entry: the list is current
  draw();
})();
