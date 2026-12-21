/* Portfolio v6 — core
   State (palette, type, section directions) · icons · header & footer (4 each)
   review panel · motion utilities (reveal, split words, one shared rAF loop). */
(() => {
  const S = window.SITE;
  const R = window.REVIEW;
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- icons ---------- */
  const PATHS = {
    arr: '<path d="M19 12H5m6-6-6 6 6 6"/>',
    dia: '<path d="M17 17 7 7m0 9V7h9"/>',
    down: '<path d="M12 4v16m-6-6 6 6 6-6"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    chat: '<path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.6L3 20.5l1.4-5.1A8.5 8.5 0 1 1 21 11.5Z"/>',
    whatsapp: '<path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.6L3 20.5l1.4-5.1A8.5 8.5 0 1 1 21 11.5Z"/><path d="M8.6 8.2c-.6.3-.9 1.1-.5 2.2.9 2.4 3 4.4 5.3 5 .8.2 1.6-.3 1.7-1.1l-2-1-.9.8c-1.4-.6-2.4-1.6-3-3l.7-.8-.9-2.1Z"/>',
    box: '<path d="m3.5 7.5 8.5-4.5 8.5 4.5v9L12 21l-8.5-4.5Z"/><path d="m3.5 7.5 8.5 4.5 8.5-4.5M12 12v9"/>',
    spark: '<path d="M12 3.5c.6 4.4 2.6 6.9 8 8.5-5.4 1.6-7.4 4.1-8 8.5-.6-4.4-2.6-6.9-8-8.5 5.4-1.6 7.4-4.1 8-8.5Z"/>',
    globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.4 2.4 3.5 5.2 3.5 8.5s-1.1 6.1-3.5 8.5c-2.4-2.4-3.5-5.2-3.5-8.5s1.1-6.1 3.5-8.5Z"/>',
    code: '<path d="m8 8-4 4 4 4m8-8 4 4-4 4M13.5 5l-3 14"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M8 3v4m8-4v4M3.5 10h17"/>',
    cart: '<path d="M3 4h2.2l2.1 10.2a1.5 1.5 0 0 0 1.5 1.2h8.4a1.5 1.5 0 0 0 1.4-1.1L20.5 8H6"/><circle cx="9.5" cy="19.5" r="1.2"/><circle cx="17" cy="19.5" r="1.2"/>',
    layers: '<path d="m12 3.5 8.5 4.5-8.5 4.5L3.5 8Z"/><path d="m3.5 12 8.5 4.5 8.5-4.5M3.5 16l8.5 4.5 8.5-4.5"/>',
    grid: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>',
    menu: '<path d="M4 8h16M4 16h16"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    copy: '<rect x="8.5" y="8.5" width="12" height="12" rx="2.5"/><path d="M15.5 8.5V6a2.5 2.5 0 0 0-2.5-2.5H6A2.5 2.5 0 0 0 3.5 6v7A2.5 2.5 0 0 0 6 15.5h2.5"/>',
    mail: '<rect x="3.5" y="5.5" width="17" height="13" rx="3"/><path d="m4 7 8 6 8-6"/>',
    shield: '<path d="M12 3.5 19 6v5.5c0 4.4-3 7.6-7 9-4-1.4-7-4.6-7-9V6Z"/><path d="m9 12 2.2 2.2L15.5 10"/>',
    phone: '<rect x="6.5" y="2.5" width="11" height="19" rx="2.8"/><path d="M10.5 18.5h3"/>',
    doc: '<path d="M14 3.5H7.5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V8Z"/><path d="M14 3.5V8h4.5M9 13h6M9 16.5h4"/>',
    rocket: '<path d="M12.5 15.5 8.5 11.5c1.6-4.6 4.9-7.6 11-8-.4 6.1-3.4 9.4-8 11Z"/><path d="M8.5 11.5 5 11l2.5-3.5 4-.5M12.5 15.5l.5 3.5 3.5-2.5.5-4M6.5 17.5c-1 0-2.5.5-3 3 2.5-.5 3-2 3-3"/>',
    pen: '<path d="M4 20l1-4.5L16 4.5a2 2 0 0 1 3 0l.5.5a2 2 0 0 1 0 3L8.5 19Z"/><path d="m14 6.5 3.5 3.5"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/>',
    play: '<path d="M8 5.5v13l10.5-6.5Z"/>',
    pause: '<path d="M8.5 5v14M15.5 5v14"/>',
    bell: '<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15ZM10 20.5h4"/>',
    user: '<circle cx="12" cy="8.5" r="4"/><path d="M4.5 20.5c1-3.8 3.8-5.5 7.5-5.5s6.5 1.7 7.5 5.5"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    star: '<path d="M12 2c.5 5.5 3 9 10 10-7 1-9.5 4.5-10 10-.5-5.5-3-9-10-10 7-1 9.5-4.5 10-10Z"/>',
    home: '<path d="M4 10.5 12 4l8 6.5V19a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19Z"/><path d="M9.5 20.5v-6h5v6"/>',
    work: '<rect x="3.5" y="7" width="17" height="12.5" rx="2.5"/><path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M3.5 12.5h17"/>',
    chart: '<path d="M4 20h16M7 16v-4m5 4V8m5 8v-6"/>',
    scan: '<path d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8m8 0h2.5A1.5 1.5 0 0 1 20 5.5V8m0 8v2.5a1.5 1.5 0 0 1-1.5 1.5H16m-8 0H5.5A1.5 1.5 0 0 1 4 18.5V16M4 12h16"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3A4 4 0 0 0 11 18.7l1-1"/>',
    wand: '<path d="m4 20 11-11m2-5v3m-1.5-1.5h3M19 10v2m-1-1h2M13 3.5v1.5m-.75-.75h1.5"/><path d="m13.5 7.5 3 3"/>',
    filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
    tune: '<path d="M4 7h10m4 0h2M4 17h4m4 0h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',
    video: '<rect x="3" y="6" width="13" height="12" rx="2.5"/><path d="m16 10.5 5-3v9l-5-3"/>',
    github: '<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>',
    linkedin: '<rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="M8 10.5V16M8 7.5v.01M11.5 16v-5.5m0 2.5a2.5 2.5 0 0 1 5 0V16"/>',
    instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="3.8"/><path d="M17 7v.01"/>',
    tiktok: '<path d="M14 3.5v11.8a3.7 3.7 0 1 1-3.7-3.7M14 3.5c.3 2.7 2.2 4.5 5 4.6"/>',
    facebook: '<path d="M14.5 21v-8h3l.5-3.5h-3.5V7.6c0-1 .4-1.7 1.8-1.7H18V2.8a24 24 0 0 0-2.7-.2C12.7 2.6 11 4.1 11 7v2.5H8V13h3v8"/>'
  };
  const icon = (n, cls = '') => `<svg class="i ${cls}" viewBox="0 0 24 24" aria-hidden="true">${PATHS[n] || ''}</svg>`;

  const wa = (text) => `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(text)}`;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const markSVG = '<svg viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M2 8.5C20 3 40 2.5 58 5.5S88 9.5 98 4"/></svg>';
  const eyebrow = (n, t) => `<span class="eyebrow"><span class="n">${n}</span><i class="ln"></i><span>${t}</span></span>`;

  /* ---------- state ---------- */
  const KEY = 'portfolio-v6.2';
  // The owner's picks (2026-11-18) are the defaults; the other directions stay in the panel for comparison.
  const picks = { header: 1, hero: 1, products: 3, featured: 3, projects: 4, services: 1, process: 1, about: 1, cta: 4, footer: 3, bg: 2 };
  const defaults = { palette: 1, type: 1, v: Object.fromEntries(R.sections.map((s) => [s.key, picks[s.key] || 1])), clean: false };
  let state = structuredClone(defaults);
  try { Object.assign(state, JSON.parse(localStorage.getItem(KEY) || '{}')); state.v = { ...defaults.v, ...(state.v || {}) }; } catch { /* storage blocked: defaults */ }
  const url = new URL(location.href);
  const mix = url.searchParams.get('mix');
  if (mix) {
    const parts = mix.split('.').map(Number);
    if (parts.length >= 2) {
      state.palette = parts[0] || 1; state.type = parts[1] || 1;
      R.sections.forEach((s, i) => { if (parts[i + 2]) state.v[s.key] = parts[i + 2]; });
    }
  }
  const save = () => {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* ignore */ }
    const m = [state.palette, state.type, ...R.sections.map((s) => state.v[s.key])].join('.');
    const u = new URL(location.href); u.searchParams.set('mix', m);
    history.replaceState(null, '', u);
  };
  const applyTheme = () => {
    root.dataset.palette = state.palette;
    root.dataset.type = state.type;
    root.classList.toggle('clean', !!state.clean);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = getComputedStyle(root).getPropertyValue('--bg').trim();
  };
  applyTheme();

  /* ---------- motion utilities ---------- */
  // One shared rAF clock. Loops only run while their element is on screen.
  const loops = new Set();
  const scrollers = new Set();
  let paused = false;
  const visIO = new IntersectionObserver((ents) => ents.forEach((e) => { e.target.__vis = e.isIntersecting; }), { rootMargin: '120px 0px' });
  let last = performance.now();
  const frame = (now) => {
    const dt = Math.min(64, now - last); last = now;
    if (!document.hidden) {
      const vh = innerHeight;
      scrollers.forEach((s) => {
        if (!s.el.isConnected) { scrollers.delete(s); return; }
        if (!s.el.__vis && s.started) return;
        const r = s.el.getBoundingClientRect();
        const p = s.mode === 'sticky'
          ? (-r.top) / Math.max(1, r.height - vh)
          : (vh - r.top) / (vh + r.height);
        const c = Math.min(1, Math.max(0, p));
        if (c !== s.p) { s.p = c; s.fn(c, r); }
        s.started = true;
      });
      if (!paused) loops.forEach((l) => {
        if (!l.el.isConnected) { loops.delete(l); return; }
        if (l.el.__vis) { l.t += dt; l.fn(l.t, dt); }
      });
    }
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);

  const loop = (el, fn) => {
    const l = { el, fn, t: 0 };
    visIO.observe(el); loops.add(l);
    if (reduced) { fn(0, 0); loops.delete(l); }
    return () => loops.delete(l);
  };
  const progress = (el, fn, mode = 'through') => {
    const s = { el, fn, mode, p: -1 };
    visIO.observe(el); scrollers.add(s);
    return () => scrollers.delete(s);
  };

  // Reveal on enter: [data-reveal], .split, .mark, [data-in]
  const revealIO = new IntersectionObserver((ents) => ents.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    e.target.dispatchEvent(new CustomEvent('enter'));
    revealIO.unobserve(e.target);
  }), { rootMargin: '0px 0px -12% 0px', threshold: 0.01 });

  const splitWords = (el) => {
    if (el.dataset.splitDone) return;
    el.dataset.splitDone = '1';
    let wi = 0;
    const walk = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.append(document.createTextNode(part)); return; }
            const w = document.createElement('span'); w.className = 'w';
            const inner = document.createElement('span'); inner.textContent = part;
            w.style.setProperty('--wi', wi++); w.append(inner); frag.append(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && !n.classList.contains('mark') && n.tagName !== 'svg' && n.tagName !== 'BR') {
          walk(n);
        } else if (n.nodeType === 1 && n.classList.contains('mark')) {
          const w = document.createElement('span'); w.className = 'w';
          w.style.setProperty('--wi', wi++);
          const inner = document.createElement('span');
          n.replaceWith(w); inner.append(n); w.append(inner);
        }
      });
    };
    walk(el);
  };
  const reveal = (scope = document) => {
    scope.querySelectorAll('.split').forEach(splitWords);
    scope.querySelectorAll('[data-reveal], .split, .mark, [data-in]').forEach((el) => {
      if (reduced) { el.classList.add('in'); el.dispatchEvent(new CustomEvent('enter')); return; }
      revealIO.observe(el);
    });
  };
  const onEnter = (el, fn, opts = {}) => {
    const io = new IntersectionObserver((ents) => ents.forEach((e) => {
      if (e.isIntersecting) { fn(); if (!opts.repeat) io.disconnect(); }
      else if (opts.leave) opts.leave();
    }), { threshold: opts.threshold ?? 0.25 });
    io.observe(el);
    return () => io.disconnect();
  };
  const wait = (ms) => new Promise((r) => setTimeout(r, reduced ? 0 : ms));
  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const map = (v, a, b) => clamp((v - a) / (b - a));

  // Sliding pill for segmented controls / navs
  const pill = (wrap, pillEl, active) => {
    if (!active || !pillEl) return;
    const wr = wrap.getBoundingClientRect(), r = active.getBoundingClientRect();
    pillEl.style.width = r.width + 'px';
    pillEl.style.transform = `translateX(${r.left - wr.left - (parseFloat(getComputedStyle(wrap).paddingLeft) || 0) + (parseFloat(getComputedStyle(wrap).paddingLeft) || 0)}px)`;
    pillEl.style.left = '0px';
  };

  /* ---------- section mounting ---------- */
  const mounted = {};
  const mount = (key, el, variants, opts = {}) => {
    const run = () => {
      const v = state.v[key] || 1;
      const def = variants[v] || variants[1];
      if (mounted[key]?.cleanup) mounted[key].cleanup.forEach((f) => f && f());
      el.dataset.v = v;
      el.className = (opts.base || '') + ` ${key}-${v}`;
      el.innerHTML = def.html();
      const cleanup = [];
      if (def.init) { const c = def.init(el); if (c) cleanup.push(...[].concat(c)); }
      if (!opts.noTag) addTag(key, el);
      reveal(el);
      mounted[key] = { run, cleanup };
    };
    mounted[key] = { run, cleanup: [] };
    run();
  };
  const remount = (key) => { mounted[key]?.run(); refreshPanel(); };

  /* ---------- review: inline tags + panel ---------- */
  const secMeta = (key) => R.sections.find((s) => s.key === key);
  function addTag(key, el) {
    const m = secMeta(key); if (!m) return;
    const v = state.v[key];
    const tag = document.createElement('div');
    tag.className = 'rv-tag';
    tag.innerHTML = `<span>${m.title}</span>${[1, 2, 3, 4].map((n) => `<button type="button" aria-pressed="${n === v}" title="${m.names[n - 1]}">${n}</button>`).join('')}<span class="nm">${m.names[v - 1]}</span>`;
    tag.querySelectorAll('button').forEach((b, i) => b.addEventListener('click', () => setVariant(key, i + 1)));
    el.prepend(tag);
  }
  function setVariant(key, n) {
    state.v[key] = n; save();
    if (key === 'header') { renderHeader(); refreshPanel(); return; }
    if (key === 'footer') { renderFooter(); refreshPanel(); return; }
    if (key === 'bg') { window.BG?.render(); refreshPanel(); return; }
    const y = mounted[key] && document.querySelector(`[data-sec="${key}"]`);
    remount(key);
    if (y) { /* keep the section in view after re-render */ }
  }

  let panel;
  function buildPanel() {
    const fab = document.createElement('button');
    fab.className = 'rv-fab keep';
    fab.type = 'button';
    fab.innerHTML = `<span class="sw"></span><span class="t">لوحة التصميم</span>`;
    fab.setAttribute('aria-label', 'افتح لوحة التصميم');
    document.body.append(fab);

    panel = document.createElement('div');
    panel.className = 'rv';
    panel.innerHTML = `<div class="rv-scrim"></div><aside class="rv-panel" role="dialog" aria-label="لوحة التصميم">
      <div class="rv-head"><div><b>النسخة السادسة</b><small>اختر الألوان والخط واتجاه كل قسم</small></div><button class="icon-btn rv-x" aria-label="إغلاق">${icon('close')}</button></div>
      <div class="rv-body"></div>
      <div class="rv-foot"><button class="btn btn-ghost btn-sm rv-clean">${icon('wand')}<span>معاينة نظيفة</span></button><button class="btn btn-primary btn-sm rv-share">${icon('link')}<span>انسخ الرابط</span></button></div>
    </aside>`;
    document.body.append(panel);
    const open = () => { refreshPanel(); panel.classList.add('open'); panel.querySelector('.rv-x').focus(); };
    const close = () => { panel.classList.remove('open'); fab.focus(); };
    fab.addEventListener('click', open);
    panel.querySelector('.rv-scrim').addEventListener('click', close);
    panel.querySelector('.rv-x').addEventListener('click', close);
    addEventListener('keydown', (e) => { if (e.key === 'Escape' && panel.classList.contains('open')) close(); });
    panel.querySelector('.rv-clean').addEventListener('click', () => { state.clean = !state.clean; save(); applyTheme(); refreshPanel(); });
    panel.querySelector('.rv-share').addEventListener('click', async (e) => {
      save();
      try { await navigator.clipboard.writeText(location.href); } catch { /* clipboard blocked */ }
      const s = e.currentTarget.querySelector('span'); s.textContent = 'تم النسخ ✓';
      setTimeout(() => { s.textContent = 'انسخ الرابط'; }, 1600);
    });
  }
  function refreshPanel() {
    if (!panel) return;
    const body = panel.querySelector('.rv-body');
    const onPage = R.sections.filter((s) => ['header', 'footer', 'bg'].includes(s.key) || document.querySelector(`[data-sec="${s.key}"]`));
    const page = document.body.dataset.page;
    body.innerHTML = `
      <div class="rv-group"><h4><span>الألوان</span><span>${state.palette} / 10</span></h4>
        <div class="rv-pals">${R.palettes.map((p, i) => `<button class="rv-pal" aria-pressed="${state.palette === i + 1}" title="${p.name}" aria-label="${p.name}"><span style="background:${p.bg}"></span><span style="background:${p.ink}"></span></button>`).join('')}</div>
        <p class="rv-pal-name">${R.palettes[state.palette - 1].name}</p></div>
      <div class="rv-group"><h4><span>الخط</span></h4>
        <div class="rv-opts" data-k="type">${R.types.map((t, i) => `<button aria-pressed="${state.type === i + 1}"><b>${i + 1}</b>${t}</button>`).join('')}</div></div>
      ${onPage.map((s) => `<div class="rv-group"><h4><span>${s.title}</span><span>${s.names[state.v[s.key] - 1]}</span></h4>
        <div class="rv-opts" data-k="${s.key}">${s.names.map((n, i) => `<button aria-pressed="${state.v[s.key] === i + 1}"><b>${i + 1}</b>${n}</button>`).join('')}</div></div>`).join('')}
      <div class="rv-group"><h4><span>الصفحات</span></h4><div class="rv-pages">
        ${[['index.html', 'الرئيسية', 'home'], ['projects.html', 'المشاريع', 'projects'], ['project.html?slug=al-shirshara', 'صفحة مشروع', 'project'], ['prompts.html', 'البرومبتات', 'prompts'], ['prompt.html?n=27', 'صفحة برومبت', 'prompt'], ['tools.html', 'الأدوات', 'tools']]
          .map(([h, t, p]) => `<a href="${withMix(h)}" ${p === page ? 'aria-current="page"' : ''}>${t}</a>`).join('')}
      </div></div>`;
    body.querySelectorAll('.rv-pal').forEach((b, i) => b.addEventListener('click', () => { state.palette = i + 1; save(); applyTheme(); refreshPanel(); }));
    body.querySelectorAll('.rv-opts').forEach((g) => g.querySelectorAll('button').forEach((b, i) => b.addEventListener('click', () => {
      const k = g.dataset.k;
      if (k === 'type') { state.type = i + 1; save(); applyTheme(); refreshPanel(); document.dispatchEvent(new Event('v6:type')); return; }
      setVariant(k, i + 1);
    })));
    panel.querySelector('.rv-clean span').textContent = state.clean ? 'أظهر أدوات المراجعة' : 'معاينة نظيفة';
  }
  const withMix = (h) => {
    const m = [state.palette, state.type, ...R.sections.map((s) => state.v[s.key])].join('.');
    return h + (h.includes('?') ? '&' : '?') + 'mix=' + m;
  };

  /* ---------- header (4 directions) ---------- */
  const page = () => document.body.dataset.page || 'home';
  const navHref = (n) => (page() === 'home' && n.href.startsWith('index.html#')) ? n.href.replace('index.html', '') : n.href;
  const brand = (txt = true) => `<a class="brand" href="index.html" aria-label="${S.name}، الرئيسية"><span class="brand-mark">az</span>${txt ? `<span class="brand-txt"><b>${S.name}</b><small>مطوّر مواقع ومنظومات</small></span>` : ''}</a>`;
  const ctaBtn = (cls = '') => `<a class="btn btn-primary btn-sm ${cls}" href="${wa('السلام عليكم، عندي مشروع ونبي نتكلم عليه')}" target="_blank" rel="noopener">${icon('whatsapp')}<span>خلّينا نتكلم</span></a>`;
  const menuBtn = `<button class="icon-btn menu-btn" type="button" aria-label="افتح القائمة" aria-expanded="false">${icon('menu')}</button>`;

  let headerCleanup = [];
  function renderHeader() {
    headerCleanup.forEach((f) => f()); headerCleanup = [];
    const v = state.v.header;
    let hdr = document.getElementById('hdr');
    if (!hdr) { hdr = document.createElement('header'); hdr.id = 'hdr'; document.body.prepend(hdr); }
    document.querySelector('.dock')?.remove();
    document.body.dataset.header = v;
    hdr.className = `hdr hdr-${v}`;
    const links = S.nav;
    if (v === 1) {
      hdr.innerHTML = `<div class="wide bar">${brand()}<nav class="capsule" aria-label="التنقل الرئيسي"><span class="hover-pill"></span>${links.map((n) => `<a href="${navHref(n)}" data-id="${n.id}">${n.label}</a>`).join('')}</nav><div class="hdr-end">${ctaBtn()}${menuBtn}</div></div>`;
      const cap = hdr.querySelector('.capsule'), hp = hdr.querySelector('.hover-pill');
      const move = (a) => { const cr = cap.getBoundingClientRect(), r = a.getBoundingClientRect(); hp.style.width = r.width + 'px'; hp.style.transform = `translateX(${r.left - cr.left - 5}px)`; hp.style.left = '5px'; hp.style.opacity = 1; };
      cap.querySelectorAll('a').forEach((a) => a.addEventListener('pointerenter', () => move(a)));
      cap.addEventListener('pointerleave', () => { const on = cap.querySelector('a.on'); on ? move(on) : (hp.style.opacity = 0); });
      hdr.__activate = (a) => { if (a) move(a); else hp.style.opacity = 0; };
    } else if (v === 2) {
      const half = Math.ceil(links.length / 2);
      hdr.innerHTML = `<div class="hdr-2-bg"></div><div class="wide bar"><nav class="side" aria-label="التنقل">${links.slice(0, half).map((n) => `<a href="${navHref(n)}" data-id="${n.id}">${n.label}</a>`).join('')}</nav><a class="center" href="index.html" aria-label="الرئيسية"><span class="brand-mark">az</span><span class="nm">${S.name}</span></a><nav class="side end" aria-label="التنقل">${links.slice(half).map((n) => `<a href="${navHref(n)}" data-id="${n.id}">${n.label}</a>`).join('')}${ctaBtn()}</nav>${menuBtn}</div>`;
    } else if (v === 3) {
      hdr.innerHTML = `<div class="wide bar">${brand()}<div class="hdr-end"><span class="avail"><i></i>متاح لمشاريع جديدة</span><button class="menu-pill" type="button" aria-expanded="false"><span>القائمة</span><span class="burger"><i></i><i></i></span></button></div></div>`;
    } else {
      hdr.innerHTML = `<div class="wide bar">${brand()}${ctaBtn()}</div>`;
      const dock = document.createElement('nav');
      dock.className = 'dock'; dock.setAttribute('aria-label', 'التنقل');
      const dIcons = { work: 'work', services: 'layers', process: 'chart', prompts: 'spark', tools: 'wand' };
      dock.innerHTML = `<span class="dock-pill"></span><a href="${page() === 'home' ? '#top' : 'index.html'}" data-id="top">${icon('home')}<span>الرئيسية</span></a>${links.map((n) => `<a href="${navHref(n)}" data-id="${n.id}">${icon(dIcons[n.id])}<span>${n.label.replace('إيش أبني لك', 'خدماتي').replace('كيف نشتغل', 'الطريقة')}</span></a>`).join('')}<i class="sep"></i><a class="dock-cta" href="${wa('السلام عليكم، عندي مشروع')}" target="_blank" rel="noopener">${icon('whatsapp')}<span>نتكلم</span></a>`;
      document.body.append(dock);
      const dp = dock.querySelector('.dock-pill');
      hdr.__activate = (a) => {
        const el = a ? dock.querySelector(`a[data-id="${a.dataset.id}"]`) : dock.querySelector('a[data-id="top"]');
        if (!el) return;
        const dr = dock.getBoundingClientRect(), r = el.getBoundingClientRect();
        dp.style.width = r.width + 'px'; dp.style.transform = `translateX(${r.left - dr.left}px)`;
        dock.querySelectorAll('a').forEach((x) => x.classList.toggle('on', x === el));
      };
    }
    hdr.querySelectorAll('.menu-btn, .menu-pill').forEach((b) => b.addEventListener('click', () => openSheet(b)));

    // scrolled state + scroll-spy
    const onScroll = () => {
      hdr.classList.toggle('scrolled', scrollY > 40);
      const ids = ['work', 'services', 'process'];
      let cur = null;
      if (page() === 'home') ids.forEach((id) => { const s = document.getElementById(id); if (s && s.getBoundingClientRect().top < innerHeight * .45) cur = id; });
      if (page() === 'home' && document.getElementById('about')?.getBoundingClientRect().top < innerHeight * .45) cur = null;
      if (page() === 'prompts' || page() === 'prompt') cur = 'prompts';
      if (page() === 'tools') cur = 'tools';
      if (page() === 'projects' || page() === 'project') cur = 'work';
      const scope = document.querySelector('.dock') || hdr;
      const a = cur ? scope.querySelector(`a[data-id="${cur}"]`) : null;
      hdr.querySelectorAll('nav a').forEach((x) => x.classList.toggle('on', x === a));
      if (hdr.__lastSpy !== cur) { hdr.__lastSpy = cur; hdr.__activate?.(a); }
    };
    addEventListener('scroll', onScroll, { passive: true });
    headerCleanup.push(() => removeEventListener('scroll', onScroll));
    hdr.__lastSpy = undefined;
    requestAnimationFrame(onScroll);
    setTimeout(() => { hdr.__lastSpy = undefined; onScroll(); }, 900);
  }

  // shared full-screen sheet
  let sheet;
  function openSheet(trigger) {
    if (!sheet) {
      sheet = document.createElement('div');
      sheet.className = 'sheet';
      sheet.setAttribute('role', 'dialog'); sheet.setAttribute('aria-label', 'القائمة');
      document.body.append(sheet);
    }
    const items = [{ href: page() === 'home' ? '#top' : 'index.html', label: 'الرئيسية' }, ...S.nav.map((n) => ({ href: navHref(n), label: n.label })), { href: 'projects.html', label: 'كل المشاريع' }];
    sheet.innerHTML = `<div class="sheet-bg"></div><div class="sheet-in"><div class="sheet-top">${brand(false)}<button class="sheet-close" aria-label="إغلاق">${icon('close')}</button></div>
      <nav>${items.map((n, i) => `<a href="${n.href}" style="--i:${i}"><span class="n">0${i + 1}</span>${n.label}</a>`).join('')}</nav>
      <div class="sheet-foot"><span>${S.reply}</span>${socials()}<a class="btn btn-primary" href="${wa('السلام عليكم، عندي مشروع')}" target="_blank" rel="noopener">${icon('whatsapp')}<span>واتساب</span></a></div></div>`;
    const close = () => { sheet.classList.remove('open'); document.body.classList.remove('menu-open'); trigger?.setAttribute('aria-expanded', 'false'); document.documentElement.style.overflow = ''; };
    sheet.querySelector('.sheet-close').addEventListener('click', close);
    sheet.querySelectorAll('nav a').forEach((a) => a.addEventListener('click', close));
    requestAnimationFrame(() => { sheet.classList.add('open'); document.body.classList.add('menu-open'); });
    trigger?.setAttribute('aria-expanded', 'true');
    document.documentElement.style.overflow = 'hidden';
    const esc = (e) => { if (e.key === 'Escape') { close(); removeEventListener('keydown', esc); } };
    addEventListener('keydown', esc);
  }

  /* ---------- footer (4 directions) ---------- */
  const socials = () => `<div class="socials">${S.social.map((s) => `<a href="${s.url}" target="_blank" rel="noopener" aria-label="${s.name}">${icon(s.icon)}</a>`).join('')}</div>`;
  const year = new Date().getFullYear();
  const linkCols = () => `
    <div><p class="ftr-title">الموقع</p><div class="ftr-links"><a href="index.html#work">شغلي</a><a href="projects.html">كل المشاريع</a><a href="index.html#services">الخدمات</a><a href="index.html#process">طريقة الشغل</a></div></div>
    <div><p class="ftr-title">للمتابعين</p><div class="ftr-links"><a href="prompts.html">البرومبتات</a><a href="tools.html">الأدوات</a><a href="prompt.html?n=27">برومبت #27</a></div></div>
    <div><p class="ftr-title">تواصل</p><div class="ftr-links"><a href="${wa('السلام عليكم')}" target="_blank" rel="noopener">واتساب</a><a href="mailto:${S.email}"><bdi>${S.email}</bdi></a><span class="muted small">${S.reply}</span></div></div>`;
  const bottom = () => `<div class="ftr-bottom wide"><span>© ${year} ${S.name} — ${S.city}</span><span>مبني يدوياً سطر بسطر</span></div>`;

  function renderFooter() {
    const v = state.v.footer;
    let f = document.getElementById('ftr');
    if (!f) { f = document.createElement('footer'); f.id = 'ftr'; document.body.append(f); }
    f.className = `ftr ftr-${v}`;
    if (v === 1) {
      f.innerHTML = `<div class="wide"><div class="top"><div><p class="h3">شغل واضح من أول رسالة</p><div style="margin-top:22px">${socials()}</div></div>${linkCols()}</div></div><div class="sig" aria-hidden="true" data-sig><span>الزبير</span></div>${bottom()}`;
      const sig = f.querySelector('.sig span');
      const stop = progress(f, (p) => { const q = map(p, 0.05, 0.6); sig.style.transform = `translateY(${(1 - q) * 45}%)`; sig.style.opacity = .15 + q * .85; });
      footerCleanup = [stop];
    } else if (v === 2) {
      f.innerHTML = `<div class="wrap inner">${brand(false)}<p class="h3">احكيلي عن فكرتك</p><a class="btn btn-primary" href="${wa('السلام عليكم، عندي فكرة')}" target="_blank" rel="noopener">${icon('whatsapp')}<span>واتساب</span></a><nav class="row"><a href="index.html#work">شغلي</a><a href="projects.html">المشاريع</a><a href="index.html#services">الخدمات</a><a href="prompts.html">البرومبتات</a><a href="tools.html">الأدوات</a></nav>${socials()}</div>${bottom()}`;
    } else if (v === 3) {
      f.innerHTML = `<div class="wide"><div class="panel"><div class="ftr-id">${brand(true)}<p class="muted">أبني مواقع ومتاجر ومنظومات وأتمتة للشركات، وأبني منتجاتي الخاصة بنفس الطريقة</p>${socials()}</div>${linkCols()}</div></div><div class="ftr-bottom wide"><span>© ${year} ${S.name}</span><button class="link totop" type="button">للأعلى ${icon('down', '')}</button></div>`;
      f.querySelector('.totop .i').style.transform = 'rotate(180deg)';
      f.querySelector('.totop').addEventListener('click', () => scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }));
    } else {
      f.innerHTML = `<div class="wide"><a class="big" href="${wa('السلام عليكم، نبي نتكلم')}" target="_blank" rel="noopener">نتكلم؟</a><div class="meta"><a class="btn btn-primary" href="${wa('السلام عليكم، عندي مشروع')}" target="_blank" rel="noopener">${icon('whatsapp')}<span>واتساب</span></a><a class="btn btn-ghost" href="mailto:${S.email}" style="color:inherit">${icon('mail')}<span><bdi>${S.email}</bdi></span></a></div><div style="display:flex;justify-content:center;margin-bottom:56px">${socials()}</div></div><div class="ftr-bottom wide"><span>© ${year} ${S.name} — ${S.city}</span><span>${S.reply}</span></div>`;
    }
    if (!state.clean) addTag('footer', f);
  }
  let footerCleanup = [];
  const _renderFooter = renderFooter;
  renderFooter = function () { footerCleanup.forEach((f) => f()); footerCleanup = []; _renderFooter(); reveal(document.getElementById('ftr')); };

  /* ---------- boot ---------- */
  function boot() {
    const sprite = document.createElement('a');
    sprite.className = 'skip'; sprite.href = '#main'; sprite.textContent = 'تخطَّ إلى المحتوى';
    document.body.prepend(sprite);
    renderHeader();
    renderFooter();
    window.BG?.render();
    buildPanel();
    save();
    reveal(document);
    // pause anything continuous while the tab is hidden is handled by the loop; nothing else to do
  }

  window.V6 = {
    S, R, state, icon, wa, esc, markSVG, eyebrow, reduced,
    loop, progress, reveal, onEnter, wait, lerp, clamp, map, mount, remount, pill, boot,
    setPaused: (p) => { paused = p; root.classList.toggle('no-motion', p); },
    socials
  };
})();
