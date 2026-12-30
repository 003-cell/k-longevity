(function () {
  var K = window.KL || { ui: {}, cards: {}, contact: {} };
  var C = K.contact || {};
  function lang() {
    var l = (document.documentElement.lang || 'en').slice(0, 2).toLowerCase();
    return K.ui[l] ? l : 'en';
  }
  function T(k) {
    var l = lang();
    return (K.ui[l] && K.ui[l][k]) || (K.ui.en && K.ui.en[k]) || k;
  }
  function lp(path) {
    var l = lang();
    return (l === 'en' ? '' : '/' + l) + path;
  }
  // 홈 주소: 영어는 '/', 그 외는 '/<lang>' (상담 폼은 홈에만 있음)
  function home() {
    var l = lang();
    return l === 'en' ? '/' : '/' + l;
  }
  // 홈이 아닌 페이지를 볼 때마다 그 경로를 적어 둡니다. 홈의 상담 폼이 저장할 때 함께 보내, 어느 글·병원 페이지를 보고 문의했는지 알 수 있게 합니다.
  try {
    var here = location.pathname;
    if (!/^\/(?:[a-z]{2}\/?|index\.html)?$/.test(here)) sessionStorage.setItem('kl_from', here.slice(0, 200));
  } catch (e) {}
  var ctx = '';
  try { var s = document.querySelector('script[data-ctx]'); if (s) ctx = s.getAttribute('data-ctx') || ''; } catch (e) {}

  var css = '' +
    '.klw-fab{position:fixed;right:20px;bottom:20px;z-index:900;display:flex;align-items:center;gap:8px;background:#726055;color:#fff;border:0;border-radius:8px;padding:13px 20px;font:600 14.5px/1 Figtree,system-ui,sans-serif;cursor:pointer;box-shadow:0 8px 24px rgba(0,0,0,.22)}' +
    '.klw-fab:hover{background:#574840}' +
    '.klw-fab svg{width:20px;height:20px;fill:#fff}' +
    '.klw-panel{position:fixed;right:20px;bottom:78px;z-index:901;width:min(340px,calc(100vw - 32px));background:#fff;border:1px solid #E6DFD9;border-radius:16px;box-shadow:0 16px 48px rgba(0,0,0,.25);padding:18px;display:none;font-family:Figtree,system-ui,sans-serif;color:#2A2420}' +
    '.klw-panel.open{display:block}' +
    '.klw-panel h4{font-size:16px;margin:0 0 2px;padding-right:26px}' +
    '.klw-panel p.s{font-size:13px;color:#8C7F77;margin:0 0 12px}' +
    '.klw-x{position:absolute;top:10px;right:12px;border:0;background:none;font-size:22px;line-height:1;cursor:pointer;color:#8C7F77}' +
    '.klw-list{display:flex;flex-direction:column;gap:8px}' +
    '.klw-b{display:flex;align-items:center;gap:12px;width:100%;text-align:left;text-decoration:none;color:#2A2420;background:#FFFFFF;border:1px solid #E6DFD9;border-radius:12px;padding:11px 13px;font:600 14.5px/1.3 Figtree,system-ui,sans-serif;cursor:pointer}' +
    '.klw-b:hover{border-color:#726055}' +
    '.klw-b i{flex:none;width:34px;height:34px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;color:#fff;font:700 12px/1 Figtree,system-ui,sans-serif;font-style:normal}' +
    '.klw-b small{display:block;font-weight:400;font-size:12px;color:#8C7F77;margin-top:2px;word-break:break-all}' +
    '.klw-note{font-size:12px;color:#8C7F77;margin:12px 0 0}' +
    '.klw-quick{margin:34px 0 0}.klw-quick h3{font-size:20px;margin:0 0 4px}.klw-quick p.s{font-size:14px;color:#8C7F77;margin:0 0 12px}' +
    '.klw-quick .klw-list{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr))}' +
    '[dir=rtl] .klw-fab{right:auto;left:20px}[dir=rtl] .klw-panel{right:auto;left:20px}[dir=rtl] .klw-b{text-align:right}[dir=rtl] .klw-x{right:auto;left:12px}[dir=rtl] .klw-panel h4{padding:0 0 0 26px}' +
    '@media(max-width:640px){.klw-fab span{display:none}.klw-fab{padding:14px}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function msg() {
    var m = T('w_msg');
    var c = ctx || (document.querySelector('h1') ? document.querySelector('h1').textContent.replace(/\s+/g, ' ').trim() : '');
    if (ctx) m += ' ' + T('w_msg_ctx').replace('{ctx}', ctx);
    return m;
  }
  function channels() {
    var list = [], m = msg();
    if (C.whatsapp) list.push({ ic: 'WA', bg: '#25D366', label: T('w_whatsapp'), href: 'https://wa.me/' + C.whatsapp + '?text=' + encodeURIComponent(m), ext: 1 });
    if (C.wechatId) list.push({ ic: 'WC', bg: '#07C160', label: T('w_wechat'), sub: C.wechatId + ' · ' + T('w_wechat_hint'), copy: C.wechatId });
    if (C.kakaoUrl) list.push({ ic: 'KT', bg: '#FEE500', fg: '#3B1E1E', label: T('w_kakao'), href: C.kakaoUrl, ext: 1 });
    if (C.lineUrl || C.lineId) list.push({ ic: 'LN', bg: '#06C755', label: T('w_line'), href: C.lineUrl || ('https://line.me/R/ti/p/' + encodeURIComponent(C.lineId)), ext: 1 });
    if (C.phone) list.push({ ic: 'TEL', bg: '#3A312C', label: T('w_phone'), sub: C.phone, href: 'tel:' + C.phone.replace(/[^+\d]/g, '') });
    if (C.email) list.push({ ic: '@', bg: '#8C7F77', label: T('w_email'), sub: C.email, href: 'mailto:' + C.email + '?subject=' + encodeURIComponent('K-LONGEVITY') + '&body=' + encodeURIComponent(m) });
    list.push({ ic: '✎', bg: '#726055', label: T('w_form'), href: home() + '#consult' });
    return list;
  }
  function copyText(txt, cb) {
    function fb() { var t = document.createElement('textarea'); t.value = txt; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); } catch (e) {} document.body.removeChild(t); cb(); }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(cb, fb); else fb();
  }
  function btn(ch) {
    var el = document.createElement(ch.href ? 'a' : 'button');
    if (ch.href) { el.href = ch.href; if (ch.ext) { el.target = '_blank'; el.rel = 'noopener'; } }
    el.className = 'klw-b';
    var i = document.createElement('i'); i.textContent = ch.ic; i.style.background = ch.bg; if (ch.fg) i.style.color = ch.fg;
    var d = document.createElement('div'); d.textContent = ch.label;
    if (ch.sub) { var sm = document.createElement('small'); sm.textContent = ch.sub; d.appendChild(sm); }
    el.appendChild(i); el.appendChild(d);
    if (ch.copy) el.addEventListener('click', function () { copyText(ch.copy, function () { var sm = d.querySelector('small'); if (sm) sm.textContent = T('w_copied') + ' ' + ch.copy; }); });
    return el;
  }
  function fill(box) {
    box.innerHTML = '';
    channels().forEach(function (ch) { box.appendChild(btn(ch)); });
  }

  var fab, panel;
  function buildWidget() {
    if (!fab) {
      fab = document.createElement('button'); fab.className = 'klw-fab'; fab.type = 'button';
      fab.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-5 4v-4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/></svg><span></span>';
      panel = document.createElement('div'); panel.className = 'klw-panel'; panel.setAttribute('role', 'dialog');
      document.body.appendChild(panel); document.body.appendChild(fab);
      fab.addEventListener('click', function () { panel.classList.toggle('open'); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') panel.classList.remove('open'); });
    }
    fab.querySelector('span').textContent = T('w_open');
    fab.setAttribute('aria-label', T('w_open'));
    panel.innerHTML = '<button class="klw-x" type="button" aria-label="' + T('w_close') + '">×</button><h4></h4><p class="s"></p><div class="klw-list"></div><p class="klw-note"></p>';
    panel.querySelector('h4').textContent = T('w_title');
    panel.querySelector('.s').textContent = T('w_sub');
    panel.querySelector('.klw-note').textContent = T('w_hours');
    panel.querySelector('.klw-x').addEventListener('click', function () { panel.classList.remove('open'); });
    fill(panel.querySelector('.klw-list'));
  }
  function buildQuick() {
    document.querySelectorAll('[data-quick]').forEach(function (q) {
      q.innerHTML = '<h3></h3><p class="s"></p><div class="klw-list"></div>';
      q.querySelector('h3').textContent = T('q_title');
      q.querySelector('.s').textContent = T('q_sub');
      fill(q.querySelector('.klw-list'));
    });
  }
  function localizeHome() {
    var l = lang();
    document.querySelectorAll('[data-wi18n]').forEach(function (el) { el.textContent = T(el.getAttribute('data-wi18n')); });
    document.querySelectorAll('[data-lp]').forEach(function (a) { a.setAttribute('href', lp(a.getAttribute('data-lp'))); });
    var cards = K.cards[l] || K.cards.en || {};
    document.querySelectorAll('[data-cn]').forEach(function (el) { var c = cards[el.getAttribute('data-cn')]; if (c) el.textContent = c.n; });
    document.querySelectorAll('[data-ct]').forEach(function (el) { var c = cards[el.getAttribute('data-ct')]; if (c) el.textContent = c.t; });
    document.querySelectorAll('[data-ca]').forEach(function (el) { var c = cards[el.getAttribute('data-ca')]; if (c) el.textContent = c.a; });
  }
  function render() { buildWidget(); buildQuick(); localizeHome(); }
  render();
  new MutationObserver(function () { render(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
