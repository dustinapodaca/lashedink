// The v2 vs D+ side-by-side viewers (compare.html for phones, compare-desktop.html for desktop), 2026-12-10.
// Both versions load from /v2/... and /dplus/... directly, so the version cookie never mixes them up.
(() => {
  const DEFAULT_DEV = document.getElementById('dev').dataset.default;
  const VERSIONS = [{ key: 'v2', label: 'v2' }, { key: 'dplus', label: 'D+' }];
  const PAGES = [['/', 'Home'], ['/services', 'Services'], ['/about', 'About'], ['/info', 'Info'], ['/contact', 'Contact']];
  const q = new URLSearchParams(location.search);
  const state = {
    page: PAGES.some(p => p[0] === q.get('page')) ? q.get('page') : '/',
    dev: q.get('dev') || DEFAULT_DEV,
    mode: q.get('mode') || 'pct',
    follow: q.get('follow') !== 'off',
    tall: q.get('tall') === 'on',
  };
  const $ = id => document.getElementById(id);
  const desktop = document.body.classList.contains('desktop');
  const scaleEl = $('scale');
  const dev = $('dev'), mode = $('mode'), follow = $('follow');
  dev.value = state.dev; if (!dev.value) { dev.value = DEFAULT_DEV; state.dev = dev.value; }
  mode.value = state.mode; follow.checked = state.follow;

  const save = () => {
    const p = new URLSearchParams({ page: state.page, dev: state.dev, mode: state.mode });
    if (!state.follow) p.set('follow', 'off');
    if (state.tall) p.set('tall', 'on');
    history.replaceState(null, '', '?' + p);
    const o = $('other'); if (o) { const op = new URLSearchParams({ page: state.page, mode: state.mode }); o.href = o.pathname + '?' + op; }
  };

  // page buttons
  const pagesEl = $('pages');
  PAGES.forEach(([path, label]) => {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = label; b.dataset.path = path;
    b.onclick = () => go(path, frames.map((_, i) => i));
    pagesEl.append(b);
  });
  const markPage = () => {
    const paths = frames.map(f => f.path);
    const same = paths.every(p => p === paths[0]) ? paths[0] : null;
    if (same) { state.page = same; save(); }
    pagesEl.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.path === same)));
  };

  // the two phones
  const stage = $('stage');
  const urlFor = (v, path) => `/${v}${path === '/' ? '' : path}`;
  const frames = VERSIONS.map((v, i) => {
    const col = document.createElement('section'); col.className = 'col';
    col.innerHTML = `<div class="head"><b>${v.label}</b><span class="path"></span><a target="_blank" rel="noopener">Open in a tab</a></div><div class="phone"><iframe title="${v.label}"></iframe></div>`;
    stage.append(col);
    const f = { v, i, col, iframe: col.querySelector('iframe'), phone: col.querySelector('.phone'), pathEl: col.querySelector('.path'), open: col.querySelector('a'), path: state.page };
    f.iframe.addEventListener('load', () => wire(f));
    return f;
  });

  let lead = 0;
  const setLead = i => { if (lead === i) return; lead = i; frames.forEach(f => f.col.classList.toggle('lead', f.i === i)); };
  frames[0].col.classList.add('lead');

  function go(path, which) {
    which.forEach(i => { const f = frames[i]; f.path = path; f.iframe.src = urlFor(f.v.key, path); });
    markPage();
  }

  function sitePath(u) {
    // /v2/about -> /about ; /about -> /about ; anything else -> null
    const keys = VERSIONS.map(v => v.key).join('|');
    const p = u.pathname.replace(new RegExp(`^/(${keys})(?=/|$)`), '') || '/';
    return PAGES.some(x => x[0] === p) ? p : null;
  }

  function wire(f) {
    let win, doc;
    try { win = f.iframe.contentWindow; doc = f.iframe.contentDocument; void doc.body; } catch { return; }
    f.path = sitePath(win.location) || f.path;
    f.pathEl.textContent = f.path;
    f.open.href = urlFor(f.v.key, f.path) + '?switch=off';
    markPage();

    // hide the version switch and the dev-mode badge inside the frames
    const st = doc.createElement('style');
    st.textContent = 'nav[aria-label="Prototype version"],nextjs-portal{display:none!important}';
    doc.head.append(st);

    // whichever frame you touch, scroll or hover leads the other
    ['pointerdown', 'pointermove', 'wheel', 'touchstart', 'keydown'].forEach(t =>
      win.addEventListener(t, () => setLead(f.i), { capture: true, passive: true }));

    let raf = 0;
    win.addEventListener('scroll', () => {
      if (f.i !== lead || state.mode === 'off' || raf) return;
      raf = requestAnimationFrame(() => { raf = 0; sync(f); });
    }, { passive: true });

    // links: open the page in both phones (or just this one), on each phone's own version
    win.addEventListener('click', e => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const a = e.target.closest && e.target.closest('a[href]');
      if (!a) return;
      const u = new URL(a.href, win.location.href);
      if (u.protocol !== 'http:' && u.protocol !== 'https:') return; // tel:, mailto:
      if (u.origin !== location.origin) {
        if (a.target !== '_blank') { e.preventDefault(); e.stopImmediatePropagation(); window.open(u.href, '_blank', 'noopener'); }
        return;
      }
      const p = sitePath(u);
      if (!p) return;
      if (p === f.path && u.hash) return; // in-page anchor
      e.preventDefault(); e.stopImmediatePropagation();
      go(p, state.follow ? frames.map(x => x.i) : [f.i]);
    }, true);
  }

  function sync(src) {
    const sw = src.iframe.contentWindow;
    let sMax;
    try { sMax = sw.document.documentElement.scrollHeight - sw.innerHeight; } catch { return; }
    const ratio = sMax > 0 ? sw.scrollY / sMax : 0;
    frames.forEach(f => {
      if (f === src) return;
      try {
        const w = f.iframe.contentWindow, max = w.document.documentElement.scrollHeight - w.innerHeight;
        const y = state.mode === 'px' ? sw.scrollY : ratio * max;
        w.scrollTo({ top: Math.max(0, Math.min(max, Math.round(y))), behavior: 'instant' });
      } catch {}
    });
  }

  // fit the phones to the window
  function fit() {
    const [w, h0] = state.dev.split('x').map(Number);
    const gap = desktop ? 28 : 40, side = desktop ? 48 : 40;
    const head = 30, availH = stage.clientHeight - head - (desktop ? 24 : 40), availW = (stage.clientWidth - gap * (frames.length - 1) - side) / frames.length;
    const tall = desktop && state.tall;
    const s = tall ? Math.min(1, availW / w) : Math.min(1, availH / h0, availW / w);
    const h = tall ? Math.max(h0, Math.floor(availH / s)) : h0;
    if (scaleEl) scaleEl.textContent = `${w} × ${h}, shown at ${Math.round(s * 100)}%`;
    frames.forEach(f => {
      f.phone.style.width = Math.round(w * s) + 'px';
      f.phone.style.height = Math.round(h * s) + 'px';
      if (!desktop) f.phone.style.borderRadius = (w >= 700 ? 18 : 28) * s + 'px';
      Object.assign(f.iframe.style, { width: w + 'px', height: h + 'px', transform: `scale(${s})` });
      f.col.querySelector('.head').style.width = Math.round(w * s) + 'px';
    });
  }

  dev.onchange = () => { state.dev = dev.value; save(); fit(); };
  mode.onchange = () => { state.mode = mode.value; save(); if (state.mode !== 'off') sync(frames[lead]); };
  follow.onchange = () => { state.follow = follow.checked; save(); };
  const tallEl = $('tall');
  if (tallEl) { tallEl.checked = state.tall; tallEl.onchange = () => { state.tall = tallEl.checked; save(); fit(); }; }
  $('top').onclick = () => frames.forEach(f => { try { f.iframe.contentWindow.scrollTo({ top: 0, behavior: 'instant' }); } catch {} });
  $('reload').onclick = () => frames.forEach(f => { try { f.iframe.contentWindow.location.reload(); } catch { f.iframe.src = f.iframe.src; } });
  addEventListener('resize', fit);

  fit();
  go(state.page, frames.map(f => f.i));
  save();
})();
