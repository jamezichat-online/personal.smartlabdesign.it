/* Measurement consent: analytics scripts load only after an explicit "Accept"; the choice can be changed. */
(function () {
  var KEY = 'sl-consent';
  var TAG_SRC = 'https://tracker.metricool.com/resources/be.js';
  var HASH = 'b84a520cb96ae09df9e3c3e6da90a870';
  var VIEWS_SRC = 'https://smartlab-analytics.smartlabdesign-tools.workers.dev/tracker.js';

  function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function save(v) { try { localStorage.setItem(KEY, v); } catch (e) { /* storage blocked: banner returns next page */ } }

  function loadTracker() {
    var s = document.createElement('script');
    s.src = TAG_SRC;
    s.async = true;
    s.onload = function () {
      try { window.beTracker.t({ hash: HASH }); } catch (e) { /* tag unavailable */ }
    };
    document.head.appendChild(s);
  }

  function loadViews() {
    var s = document.createElement('script');
    s.src = VIEWS_SRC;
    s.async = true;
    s.referrerPolicy = 'no-referrer';
    document.head.appendChild(s);
  }

  /* The first-party view counter runs only on the pages that opt in with <meta name="sl-views">. */
  function hasViews() { return !!document.querySelector('meta[name="sl-views"]'); }

  function loadAnalytics() { if (hasViews()) loadViews(); loadTracker(); }

  /* Small persistent control: clears the stored choice and reloads, so the banner asks again. */
  function buildManage() {
    var style = document.createElement('style');
    style.textContent = '#sl-consent-manage{position:fixed;left:8px;bottom:8px;z-index:9998;padding:7px 10px;cursor:pointer;' +
      'background:#062d31;color:#fff0ce;border:1px solid rgba(255,240,206,.5);opacity:.75;' +
      'font:500 10px/1 "DM Mono",ui-monospace,monospace;text-transform:uppercase;letter-spacing:.1em}' +
      '#sl-consent-manage:hover,#sl-consent-manage:focus-visible{opacity:1}' +
      '#sl-consent-manage:focus-visible{outline:3px solid #ffbc42;outline-offset:3px}' +
      '@media print{#sl-consent-manage{display:none}}';
    document.head.appendChild(style);
    /* Pages whose own controls sit bottom-left move the button with <meta name="sl-consent-pos">. */
    var pos = document.querySelector('meta[name="sl-consent-pos"]');
    var b = document.createElement('button');
    b.type = 'button';
    b.id = 'sl-consent-manage';
    b.textContent = 'Privacy choices';
    var places = { 'under-header': 'top:64px;bottom:auto;left:auto;right:8px', 'top-left': 'top:8px;bottom:auto', 'top-right': 'top:8px;bottom:auto;left:auto;right:8px',
      'bottom-right': 'left:auto;right:8px', 'bottom-center': 'left:50%;transform:translateX(-50%)', 'top-center': 'top:8px;bottom:auto;left:50%;transform:translateX(-50%)' };
    if (pos && places[pos.content]) b.style.cssText = places[pos.content];
    b.addEventListener('click', function () {
      try { localStorage.removeItem(KEY); } catch (e) { /* storage blocked */ }
      location.reload();
    });
    document.body.appendChild(b);
  }

  function whenBody(fn) {
    if (document.body) fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  var state = read();
  if (state === 'accepted') { loadAnalytics(); whenBody(buildManage); return; }
  if (state === 'declined') { whenBody(buildManage); return; }

  var css = [
    '#sl-consent{position:fixed;right:24px;bottom:24px;z-index:9999;max-width:420px;box-sizing:border-box;',
    'background:#062d31;color:#fff0ce;border:2px solid rgba(255,240,206,.42);border-radius:6px 44px 6px 44px;',
    'box-shadow:8px 8px 0 #ff2d87;padding:20px 22px;font-family:"Barlow Condensed","Arial Narrow",sans-serif;font-size:18px;line-height:1.4}',
    '#sl-consent h2{margin:0 0 6px;font-weight:800;text-transform:uppercase;font-size:24px;letter-spacing:.02em;line-height:1}',
    '#sl-consent p{margin:0 0 16px}',
    '#sl-consent .row{display:flex;gap:12px;flex-wrap:wrap}',
    '#sl-consent button{flex:1 1 140px;min-height:44px;padding:12px 14px;cursor:pointer;',
    'font:500 13px/1 "DM Mono",ui-monospace,monospace;text-transform:uppercase;letter-spacing:.12em;border-radius:0;}',
    '#sl-consent .accept{background:#ffbc42;color:#062d31;border:2px solid #ffbc42;box-shadow:5px 5px 0 #ff2d87}',
    '#sl-consent .decline{background:transparent;color:#fff0ce;border:2px solid rgba(255,240,206,.6)}',
    '#sl-consent button:focus-visible{outline:3px solid #ffbc42;outline-offset:4px}',
    '@media (max-width:560px){#sl-consent{left:24px;right:24px;bottom:20px;max-width:none;',
    'border-radius:5px 26px 5px 26px;box-shadow:6px 6px 0 #ff2d87}}'
  ].join('');

  function build() {
    var style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);

    var box = document.createElement('section');
    box.id = 'sl-consent';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-labelledby', 'sl-consent-title');

    var title = document.createElement('h2');
    title.id = 'sl-consent-title';
    title.textContent = 'Measurement';

    var text = document.createElement('p');
    text.textContent = hasViews()
      ? 'We use two analytics tools (our own page-view counter and Metricool) to see which pages bring visitors. They run only if you accept.'
      : 'We use one analytics tool (Metricool) to see which pages bring visitors. It runs only if you accept.';

    var row = document.createElement('div');
    row.className = 'row';

    var accept = document.createElement('button');
    accept.type = 'button';
    accept.className = 'accept';
    accept.textContent = 'Accept';

    var decline = document.createElement('button');
    decline.type = 'button';
    decline.className = 'decline';
    decline.textContent = 'Decline';

    function close(v) {
      save(v);
      box.parentNode && box.parentNode.removeChild(box);
      buildManage();
    }
    accept.addEventListener('click', function () { close('accepted'); loadAnalytics(); });
    decline.addEventListener('click', function () { close('declined'); });

    row.appendChild(accept);
    row.appendChild(decline);
    box.appendChild(title);
    box.appendChild(text);
    box.appendChild(row);
    document.body.appendChild(box);
    accept.focus({ preventScroll: true });
  }

  whenBody(build);
})();
