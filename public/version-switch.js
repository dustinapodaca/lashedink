// Redesign switch (2026-12-07), for the owner to compare the two prototypes page by page.
// v2 lives at /v2/, D lives at /d/. Neither is chosen yet. Hide the switch with ?switch=off
// (remembered for the tab), bring it back with ?switch=on.
(function () {
  var VERSIONS = [
    { key: 'v2', label: 'v2' },
    { key: 'd', label: 'D' },
  ];
  var q = new URLSearchParams(location.search).get('switch');
  try {
    if (q === 'off') sessionStorage.setItem('versionSwitch', 'off');
    if (q === 'on') sessionStorage.removeItem('versionSwitch');
    if (sessionStorage.getItem('versionSwitch') === 'off') return;
  } catch (e) {}

  var m = location.pathname.match(/\/(v2|d)\/([^/]*)$/);
  if (!m) return;
  var current = m[1];
  var page = m[2] || 'index.html';

  var css =
    '.vswitch{position:fixed;right:max(16px,env(safe-area-inset-right));bottom:max(16px,env(safe-area-inset-bottom));z-index:250;display:flex;gap:4px;padding:4px;border-radius:999px;background:rgba(20,14,11,.92);box-shadow:0 6px 24px rgba(20,14,11,.25);font:500 14px/1 system-ui,-apple-system,"Segoe UI",sans-serif}' +
    '.vswitch a{display:grid;place-items:center;min-width:44px;height:44px;padding:0 14px;border-radius:999px;color:#F4EDE6;text-decoration:none}' +
    '.vswitch a:hover{background:rgba(244,237,230,.14)}' +
    '.vswitch a[aria-current]{background:#F4EDE6;color:#2A1F1A}' +
    '.vswitch a:focus-visible{outline:2px solid #F4EDE6;outline-offset:2px}' +
    '@media print{.vswitch{display:none}}';
  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  var nav = document.createElement('nav');
  nav.className = 'vswitch';
  nav.setAttribute('aria-label', 'Prototype version');
  VERSIONS.forEach(function (v) {
    var a = document.createElement('a');
    a.textContent = v.label;
    a.href = '../' + v.key + '/' + page;
    a.setAttribute('aria-label', 'Version ' + v.label);
    if (v.key === current) a.setAttribute('aria-current', 'page');
    nav.appendChild(a);
  });
  document.body.appendChild(nav);
})();
