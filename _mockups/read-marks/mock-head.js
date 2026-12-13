/*  Mock-up only. Runs in the <head> before anything paints.
    First the site's own theme script, as it stands in _layouts/default.html, so light and dark behave as they do
    live. Then the mock-up's settings (kept under "marks-mock" in this browser; the address can override them so
    the contact sheet can show several at once):
      ?t=a|b|c      which treatment        ?theme=light|dark   the look, whatever the clock says
      ?f=unread     the list's filter      ?bare=1             without the mock-up's control bar
*/
(function () {
  var KEY = 'theme';
  var params = new URLSearchParams(location.search);
  var forced = params.get('theme');
  var deviceDark = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  function preference() {
    if (forced) return forced;
    try { return localStorage.getItem(KEY) || 'auto'; } catch (e) { return 'auto'; }
  }
  function applyTheme() {
    var pref = preference();
    var hour = new Date().getHours();
    var night = hour >= 20 || hour < 8;
    var dark = pref === 'dark' || (pref === 'auto' && (night || (deviceDark && deviceDark.matches)));
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    var bar = document.querySelector('meta[name="theme-color"]');
    if (bar) bar.setAttribute('content', dark ? '#16181a' : '#fafaf8');
  }
  window.siteTheme = {
    get: preference,
    set: function (pref) {
      try {
        if (pref === 'auto') localStorage.removeItem(KEY);
        else localStorage.setItem(KEY, pref);
      } catch (e) {}
      applyTheme();
    }
  };
  applyTheme();
  setInterval(applyTheme, 60000);
  if (deviceDark && deviceDark.addEventListener) deviceDark.addEventListener('change', applyTheme);

  var settings = {};
  try { settings = JSON.parse(localStorage.getItem('marks-mock')) || {}; } catch (e) {}
  window.MOCK = {
    params: params,
    settings: settings,
    treatment: params.get('t') || settings.t || 'a',
    bare: params.get('bare') === '1',
    save: function () { try { localStorage.setItem('marks-mock', JSON.stringify(settings)); } catch (e) {} }
  };
  document.documentElement.setAttribute('data-marks', window.MOCK.treatment);
  window.MARKS_FAST = settings.fast !== false;                       // short timings unless switched to real
  window.MARKS_CLOCK_OFFSET = (settings.clockDays || 0) * 86400000;  // "pretend it is later"
  window.MARKS_FILTER = params.get('f') || '';
})();
