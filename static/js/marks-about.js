/*  Marks on the About page: says what is kept, how much, and gives the reader the two controls over it.
    Needs static/js/marks.js. The section in about.md stays hidden without JavaScript, since nothing is kept then.
      "9 entries read, 2 started. · Stop keeping track · Forget everything"
    "Stop keeping track" sets the switch marks.js reads (nothing is noted or shown while it is off; what was
    kept stays until it is forgotten). "Forget everything" asks once, then removes the marks from this browser.
    Styles: main.css .marks-about.
*/
(function () {
  var Marks = window.Marks;
  var section = document.getElementById('js-marks-about');
  var line = document.getElementById('js-marks-about-state');
  if (!Marks || !section || !line) return;
  var asking = false;

  function span(text) { var s = document.createElement('span'); s.textContent = text; return s; }
  function sep() { var s = span('·'); s.className = 'marks-sep'; s.setAttribute('aria-hidden', 'true'); return s; }
  function then(b) { var t = document.createElement('span'); t.className = 'marks-then'; t.appendChild(sep()); t.appendChild(b); return t; }   // the dot stays with its press when the line wraps
  function press(text, fn) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'marks-press'; b.textContent = text;
    b.addEventListener('click', fn);
    return b;
  }
  function entries(n) { return n + (n === 1 ? ' entry' : ' entries'); }

  function draw() {
    var n = Marks.count(), kept = n.done + n.started, on = Marks.on();
    line.textContent = '';
    if (asking && kept) {
      line.appendChild(span('Forget the ' + entries(kept) + ' noted in this browser?'));
      line.appendChild(then(press('Yes, forget', function () { asking = false; Marks.forgetAll(); })));
      line.appendChild(then(press('Keep them', function () { asking = false; draw(); })));
      return;
    }
    asking = false;
    var what = !kept ? 'Nothing noted yet.' : entries(n.done) + ' read' + (n.started ? ', ' + n.started + ' started' : '') + '.';
    line.appendChild(span(on ? what : 'Keeping track is off.' + (kept ? ' ' + what : '')));
    line.appendChild(then(press(on ? 'Stop keeping track' : 'Start keeping track', function () { Marks.setOn(!on); })));
    if (kept) {
      line.appendChild(then(press('Forget everything', function () { asking = true; draw(); })));
    }
  }
  Marks.onChange(draw);
  draw();
  section.hidden = false;
})();
