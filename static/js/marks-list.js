/*  Marks on a list of entries: the front page (index.html) and a category's page (_layouts/posts_by_category.html).
    Needs static/js/marks.js. Each row names its entry, <li data-entry="<slug>"> inside a list with class "posts",
    and the page has an empty <p class="marks-count" id="js-marks-count" hidden> above the list.

    A reader with no marks sees the list exactly as it was built: nothing is added.
    With marks, each marked row gets a quiet note after its title ("read on 30 November", "listened 3 days ago",
    "16 min left to hear"), and the line above the list counts and filters:
      "You have read 9 of 83. · Show the other 74 · Tick off several"
    "Tick off several" turns the rows into checkboxes, for a run of entries heard in a podcast app or read
    somewhere else, which the site cannot know about. The filter lasts for the visit (sessionStorage).
    Styles: main.css .marks-note, .marks-count.
*/
(function () {
  var Marks = window.Marks;
  var count = document.getElementById('js-marks-count');
  var rows = Array.prototype.slice.call(document.querySelectorAll('.posts li[data-entry]'));
  if (!Marks || !count || !rows.length) return;
  var lists = rows.map(function (li) { return li.parentNode; }).filter(function (l, i, all) { return all.indexOf(l) === i; });
  var FILTER = 'marks-filter';
  var unreadOnly = false, ticking = false;
  try { unreadOnly = sessionStorage.getItem(FILTER) === 'unread'; } catch (e) {}

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  }
  function press(text, fn) {
    var b = el('button', 'marks-press', text);
    b.type = 'button';
    b.addEventListener('click', fn);
    return b;
  }
  function sep() { var s = el('span', 'marks-sep', '·'); s.setAttribute('aria-hidden', 'true'); return s; }
  function then(b) { var t = document.createElement('span'); t.className = 'marks-then'; t.appendChild(sep()); t.appendChild(b); return t; }   // the dot stays with its press when the line wraps
  function setFilter(unread) {
    unreadOnly = unread;
    try { if (unread) sessionStorage.setItem(FILTER, 'unread'); else sessionStorage.removeItem(FILTER); } catch (e) {}
    draw();
  }

  function draw() {
    var active = document.activeElement, focused = null;   // a ticked box keeps the keyboard's place through the redraw
    if (active && active.className === 'marks-check') focused = active.parentNode;
    rows.forEach(function (li) {            // back to the list as the page built it
      li.hidden = false;
      Array.prototype.slice.call(li.querySelectorAll('.marks-note, .marks-check')).forEach(function (n) { n.remove(); });
    });
    lists.forEach(function (l) { l.classList.toggle('is-ticking', ticking); });
    count.textContent = '';
    count.hidden = true;

    var states = rows.map(function (li) { return Marks.state(li.getAttribute('data-entry')); });
    var done = states.filter(function (s) { return s.kind === 'done'; }).length;
    var any = states.some(function (s) { return s.kind !== 'none'; });
    var total = rows.length, left = total - done;
    if (!any && !ticking) return;

    rows.forEach(function (li, i) {
      var s = states[i], slug = li.getAttribute('data-entry');
      li.hidden = !ticking && unreadOnly && s.kind === 'done';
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
      if (s.kind !== 'none') li.appendChild(el('span', 'marks-note', Marks.note(slug)));
    });

    if (focused && ticking) { var again = focused.querySelector('.marks-check'); if (again) again.focus(); }

    if (ticking) {
      count.appendChild(el('span', '', 'Tick the entries you have already read or heard.'));
      count.appendChild(then(press('Done', function () { ticking = false; draw(); })));
    } else if (unreadOnly) {
      count.appendChild(el('span', '', 'Showing the ' + left + ' you have not read.'));
      count.appendChild(then(press('Show all ' + total, function () { setFilter(false); })));
    } else {
      count.appendChild(el('span', '', 'You have read ' + done + ' of ' + total + '.'));
      if (done && left) {
        count.appendChild(then(press('Show the other ' + left, function () { setFilter(true); })));
      }
      count.appendChild(then(press('Tick off several', function () { ticking = true; draw(); })));
    }
    count.hidden = false;
  }

  Marks.onChange(draw);
  window.addEventListener('pageshow', draw);          // back from an entry: the list is current
  draw();
})();
