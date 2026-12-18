/*
  yrVersionNotice.js - the box "A newer version of this presentation exists" (the yrPresentations skill).

  Every presentation of the book loads this file from the folder of the published presentations. If the
  presentation is not the newest version, a box covers the screen. It has a large link to the newest version,
  and a smaller link to continue with the version that the reader opened.

  Do not edit the copy of this file in the built book: make_version_notice.py writes it at the end of each build,
  from the file of the same name in .claude/skills/yrPresentations/scripts/. It fills in the line "NEWEST" from
  the files in yrPresentations/: for each presentation, its highest version number ("n") and the name of the
  file that has it ("file").

  THE NAME OF A PRESENTATION FILE is NAME-vNNN.html: at least 3 digits, with zeros in front (v001, v019), so that
  "ls" lists the versions in order. From version 1000 on, the number has 4 digits (v1000). This script works
  with any count of digits, because it never builds a file name from a number and never compares names as text:
  it compares the NUMBERS (data-version and "n"), and it links to the file name that the build gave it ("file").

  A presentation says which one it is with: <script id="yr-version-notice" data-family="..." data-version="...">.
  After "continue", the box does not come back in the same browser tab (sessionStorage).
*/
(function () {
  var NEWEST = {"cryptography-presentation": {"file": "cryptography-presentation-v001.html", "n": 1}, "git-book-presentation": {"file": "git-book-presentation-v019.html", "n": 19}, "hooks-presentation": {"file": "hooks-presentation-v001.html", "n": 1}, "mods-presentation": {"file": "mods-presentation-v001.html", "n": 1}, "permissions-presentation": {"file": "permissions-presentation-v001.html", "n": 1}, "subagents-presentation": {"file": "subagents-presentation-v001.html", "n": 1}, "urls-presentation": {"file": "urls-presentation-v001.html", "n": 1}};
  var me = document.getElementById('yr-version-notice');
  if (!me || document.getElementById('yr-vn')) return;
  var family = me.getAttribute('data-family');
  var version = parseInt(me.getAttribute('data-version'), 10);
  var info = NEWEST[family];                       // { n: the newest version number, file: the file that has it }
  if (!info || !(version < info.n)) return;        // numbers, not text: 999 < 1000
  var newest = info.n;
  var key = 'yrVersionNotice:' + family + ':' + version + ':' + newest;
  try { if (sessionStorage.getItem(key)) return; } catch (e) {}
  // The newest file is next to this script: on the website, also when a downloaded copy loaded the script from there.
  var here = (document.currentScript && document.currentScript.src) || location.href;
  var url = new URL(info.file, here).href;

  var style = document.createElement('style');
  style.textContent =
    '#yr-vn{position:fixed;inset:0;z-index:2147483000;background:rgba(5,10,20,.82);display:flex;align-items:center;' +
    'justify-content:center;padding:4vw;font:18px/1.45 system-ui,sans-serif}' +
    '#yr-vn .yr-vn-box{background:#192538;color:#f1f5ff;border:2px solid #ffd17a;border-radius:16px;max-width:34em;' +
    'width:100%;padding:1.4em 1.6em;text-align:center;box-shadow:0 12px 50px rgba(0,0,0,.6)}' +
    '#yr-vn h2{margin:0 0 .4em;font-size:1.45em;line-height:1.2;color:#ffd17a;letter-spacing:0;text-transform:none}' +
    '#yr-vn p{margin:.3em 0 1.1em;font-size:1em}' +
    '#yr-vn .yr-vn-new{display:block;background:#26745e;border:2px solid #59d5b1;border-radius:12px;color:#fff;' +
    'font-size:1.25em;font-weight:bold;padding:.6em .8em;text-decoration:none}' +
    '#yr-vn .yr-vn-new:hover,#yr-vn .yr-vn-new:focus{background:#2f8f74;outline:3px solid #fff;outline-offset:2px}' +
    '#yr-vn .yr-vn-old{margin-top:1.3em;background:none;border:0;padding:.2em;color:#aebdd3;font:inherit;' +
    'font-size:.85em;text-decoration:underline;cursor:pointer}' +
    '#yr-vn .yr-vn-old:hover,#yr-vn .yr-vn-old:focus{color:#fff;background:none}';
  var box = document.createElement('div');
  box.id = 'yr-vn';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.setAttribute('aria-labelledby', 'yr-vn-title');
  box.innerHTML =
    '<div class="yr-vn-box"><h2 id="yr-vn-title">A newer version of this presentation exists</h2>' +
    '<p>You opened version ' + version + '. The newest version is version ' + newest + '.</p>' +
    '<a class="yr-vn-new" href="' + url.replace(/"/g, '&quot;') + '">Open the newest version (version ' + newest + ')</a>' +
    '<button type="button" class="yr-vn-old">Continue with version ' + version + ', the older version</button></div>';

  // While the box is open, the keys do not reach the presentation behind it. Esc = continue with this version.
  function keys(e) {
    e.stopPropagation();
    if (e.key === 'Escape') close();
    else if (e.key === ' ' && !e.target.closest('#yr-vn')) e.preventDefault();
  }
  function close() {
    window.removeEventListener('keydown', keys, true);
    box.remove();
    style.remove();
    try { sessionStorage.setItem(key, '1'); } catch (e) {}
  }
  function show() {
    document.head.appendChild(style);
    document.body.appendChild(box);
    box.querySelector('.yr-vn-old').addEventListener('click', close);
    window.addEventListener('keydown', keys, true);
    box.querySelector('.yr-vn-new').focus();
  }
  if (document.body) show(); else document.addEventListener('DOMContentLoaded', show);
})();
