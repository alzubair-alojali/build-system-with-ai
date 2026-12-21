/* Portfolio v6 — home, part B: projects gallery · services · process · about · contact */
(() => {
  const { S, icon, wa, eyebrow, markSVG, loop, progress, onEnter, map, clamp, lerp, reduced } = window.V6;
  const P = window.P;
  const A = 'assets/';
  const H = (window.HOME = window.HOME || {});

  /* ======================================================================
     PROJECTS — the three-column gallery (المعرض الثلاثي), four takes
     ====================================================================== */
  const projHead = () => `
    <header class="sec-head">
      ${eyebrow('03', 'المعرض')}
      <h2 class="h2 split">وفيه <span class="mark">أكثر${markSVG}</span></h2>
      <p class="lead" data-reveal>متاجر ومنظومات، ولكل واحد قصته. اختار نوع، أو افتح أي مشروع</p>
    </header>
    <div class="g-bar" data-reveal>
      <div class="seg" role="group" aria-label="تصفية المشاريع"><button aria-pressed="true" data-f="all">الكل</button><button aria-pressed="false" data-f="store">متاجر</button><button aria-pressed="false" data-f="system">منظومات</button><span class="seg-pill"></span></div>
      <span class="g-count"><b class="latin">${S.projects.length}</b> مشاريع</span>
      <a class="link" href="projects.html">كل المشاريع ${icon('arr')}</a>
    </div>`;

  // shared filter with FLIP so cards glide into their new places
  const filterable = (el, onFilter) => {
    const seg = el.querySelector('.g-bar .seg'), pillEl = seg.querySelector('.seg-pill');
    const btns = [...seg.querySelectorAll('button')];
    const count = el.querySelector('.g-count b');
    const move = (b) => { pillEl.style.width = b.offsetWidth + 'px'; pillEl.style.transform = `translateX(${b.offsetLeft - 4}px)`; pillEl.style.left = '4px'; };
    btns.forEach((b) => b.addEventListener('click', () => {
      btns.forEach((x) => x.setAttribute('aria-pressed', x === b));
      move(b);
      const f = b.dataset.f;
      const n = onFilter(f);
      count.textContent = n;
    }));
    requestAnimationFrame(() => move(btns[0]));
    const r = () => move(btns.find((b) => b.getAttribute('aria-pressed') === 'true'));
    addEventListener('resize', r);
    return () => removeEventListener('resize', r);
  };
  const flip = (grid, f) => {
    const cards = [...grid.querySelectorAll('.pcard')];
    const first = new Map(cards.map((c) => [c, c.getBoundingClientRect()]));
    let n = 0;
    cards.forEach((c) => { const show = f === 'all' || c.dataset.cat === f; c.hidden = !show; if (show) n++; });
    cards.forEach((c) => {
      if (c.hidden || reduced) return;
      const a = first.get(c), b = c.getBoundingClientRect();
      if (a.width === 0) { c.animate([{ opacity: 0, transform: 'scale(.94)' }, { opacity: 1, transform: 'none' }], { duration: 500, easing: 'cubic-bezier(.23,1,.32,1)' }); return; }
      const dx = a.left - b.left, dy = a.top - b.top;
      if (dx || dy) c.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }], { duration: 650, easing: 'cubic-bezier(.23,1,.32,1)' });
    });
    return n;
  };
  const stagger = (grid) => grid.querySelectorAll('.pcard').forEach((c, i) => { c.setAttribute('data-reveal', ''); c.style.setProperty('--d', (i % 3) * 110); });

  const g1 = {
    html: () => `<div class="wrap">${projHead()}<div class="g-grid g1-grid">${S.projects.map((p, i) => P.projectCard(p, i)).join('')}</div></div>`,
    init(el) { const g = el.querySelector('.g-grid'); stagger(g); P.cardHover(g); return filterable(el, (f) => flip(g, f)); }
  };
  // G2 — three columns that drift at different speeds while you scroll
  const g2 = {
    html: () => `<div class="wrap">${projHead()}<div class="g2-cols"></div></div>`,
    init(el) {
      const box = el.querySelector('.g2-cols');
      const draw = (f) => {
        const list = S.projects.filter((p) => f === 'all' || p.category === f);
        const cols = [[], [], []];
        list.forEach((p, i) => cols[i % 3].push(P.projectCard(p, i)));
        box.innerHTML = cols.map((c, i) => `<div class="g2-col" data-c="${i}">${c.join('')}</div>`).join('');
        P.cardHover(box);
        box.querySelectorAll('.pcard').forEach((c, i) => !reduced && c.animate([{ opacity: 0, transform: 'translateY(30px)' }, { opacity: 1, transform: 'none' }], { duration: 700, delay: i * 60, easing: 'cubic-bezier(.23,1,.32,1)', fill: 'backwards' }));
        return list.length;
      };
      draw('all');
      const stop = progress(box, (p) => {
        if (innerWidth < 900) return;
        box.querySelectorAll('.g2-col').forEach((c) => {
          const k = [-1, 1, -0.4][c.dataset.c];
          c.style.transform = `translateY(${(p - 0.5) * 120 * k}px)`;
        });
      });
      return [stop, filterable(el, draw)];
    }
  };
  // G3 — a featured first card spans two columns, the rest flow around it
  const g3 = {
    html: () => `<div class="wrap">${projHead()}<div class="g-grid g3-grid">${S.projects.map((p, i) => P.projectCard(p, i, i === 0 ? 'big' : '')).join('')}</div></div>`,
    init(el) { const g = el.querySelector('.g-grid'); stagger(g); P.cardHover(g); return filterable(el, (f) => flip(g, f)); }
  };
  // G4 — every card holds a 3D laptop: the lids open as the cards arrive, and each one turns toward the cursor
  const g4 = {
    html: () => `<div class="wrap">${projHead()}<div class="g-grid g4-grid">${S.projects.map((p, i) => P.projectCard(p, i, 'dev')).join('')}</div></div>`,
    init(el) {
      const g = el.querySelector('.g-grid'); stagger(g); P.cardHover(g);
      return [...P.devCards(g), filterable(el, (f) => flip(g, f))];
    }
  };
  H.projects = { 1: g1, 2: g2, 3: g3, 4: g4 };

  /* ======================================================================
     SERVICES
     ====================================================================== */
  const svcHead = () => `
    <header class="sec-head">
      ${eyebrow('04', 'إيش أبني لك')}
      <h2 class="h2 split">أربع حاجات أبنيها <br><span class="mark">وكلها تشتغل مع بعض${markSVG}</span></h2>
      <p class="lead" data-reveal>من أول صفحة يشوفها زبونك، لآخر تفصيلة تمشي شغلك من جوّا. السعر يتحدد بعد المكالمة، حسب حجم المشروع</p>
    </header>`;
  const svcFoot = () => `<div class="svc-foot" data-reveal><span>الفكرة مختلفة؟ هذا أحلى جزء</span><a class="btn btn-primary btn-sm" href="${wa('السلام عليكم، عندي فكرة مختلفة ونبي نناقشها')}" target="_blank" rel="noopener">${icon('whatsapp')}<span>احكيلي عليها</span></a></div>`;
  const svcText = (s) => `<div class="svc-text"><span class="svc-n"><span class="latin">${s.num}</span> ${s.title}</span><h3 class="h3">${s.head}</h3><p class="muted">${s.text}</p><ul class="svc-pts">${s.points.map((x) => `<li>${icon('check')}${x}</li>`).join('')}</ul></div>`;
  const liveAll = (el) => [...el.querySelectorAll('.svc-art')].map((a) => P.live(a));

  const s1 = {
    html: () => `<div class="wrap">${svcHead()}<div class="s1-grid">${S.services.map((s, i) => `
      <article class="s1-card card" data-reveal style="--d:${(i % 2) * 120}"><div class="svc-art">${P.serviceArt(s.id)}</div>${svcText(s)}</article>`).join('')}</div>${svcFoot()}</div>`,
    init: (el) => liveAll(el)
  };
  const s2 = {
    html: () => `<div class="wrap">${svcHead()}<div class="s2-wrap" data-reveal>
      <div class="s2-list" role="tablist">${S.services.map((s, i) => `<button role="tab" aria-selected="${i === 0}" data-i="${i}"><span class="latin">${s.num}</span><div><b>${s.title}</b><small>${s.head}</small></div><i class="s2-bar"><i></i></i></button>`).join('')}</div>
      <div class="s2-stage card"><div class="s2-art svc-art"></div><div class="s2-copy"></div></div>
    </div>${svcFoot()}</div>`,
    init(el) {
      const tabs = [...el.querySelectorAll('.s2-list button')];
      const art = el.querySelector('.s2-art'), copy = el.querySelector('.s2-copy'), stage = el.querySelector('.s2-stage');
      let i = 0, t = 0, auto = true;
      const DUR = 7000;
      const show = (k) => {
        i = k; t = 0;
        tabs.forEach((b, j) => { b.setAttribute('aria-selected', j === k); b.style.setProperty('--p', 0); });
        stage.classList.add('out');
        setTimeout(() => {
          const s = S.services[k];
          art.innerHTML = P.serviceArt(s.id);
          copy.innerHTML = `<h3 class="h3">${s.head}</h3><p class="muted">${s.text}</p><ul class="svc-pts">${s.points.map((x) => `<li>${icon('check')}${x}</li>`).join('')}</ul>`;
          stage.classList.remove('out');
        }, reduced ? 0 : 240);
      };
      tabs.forEach((b, k) => b.addEventListener('click', () => { auto = false; el.classList.add('manual'); show(k); }));
      show(0);
      const stop = loop(stage, (_, dt) => {
        if (!auto) return;
        t += dt; tabs[i].style.setProperty('--p', clamp(t / DUR));
        if (t > DUR) show((i + 1) % tabs.length);
      });
      return [stop, P.live(art)];
    }
  };
  // S3 — cards stack on top of each other as you scroll (sticky deck)
  const s3 = {
    html: () => `<div class="wrap">${svcHead()}<div class="s3-deck">${S.services.map((s, i) => `
      <article class="s3-card" style="--i:${i}"><div class="s3-in card">${svcText(s)}<div class="svc-art">${P.serviceArt(s.id)}</div></div></article>`).join('')}</div>${svcFoot()}</div>`,
    init(el) {
      const cards = [...el.querySelectorAll('.s3-card')];
      const stops = cards.map((c, i) => {
        const inner = c.querySelector('.s3-in');
        const next = cards[i + 1];
        if (!next) return null;
        return progress(next, (p) => {
          // as the next card rises over this one, this one sinks back
          const k = map(p, 0.05, 0.55);
          inner.style.transform = `scale(${1 - k * 0.06})`;
          inner.style.filter = `brightness(${1 - k * 0.12})`;
        });
      });
      return [...stops, ...liveAll(el)];
    }
  };
  const s4 = {
    html: () => `<div class="wrap">${svcHead()}<div class="s4-rows">${S.services.map((s, i) => `
      <article class="s4-row ${i % 2 ? 'alt' : ''}"><span class="s4-num latin" aria-hidden="true">${s.num}</span>${svcText(s)}<div class="s4-art" data-reveal="clip" style="--clip-r:32px"><div class="svc-art">${P.serviceArt(s.id)}</div></div></article>`).join('')}</div>${svcFoot()}</div>`,
    init: (el) => liveAll(el)
  };
  H.services = { 1: s1, 2: s2, 3: s3, 4: s4 };

  /* ======================================================================
     PROCESS — five steps
     ====================================================================== */
  const procHead = () => `
    <header class="sec-head">
      ${eyebrow('05', 'كيف نشتغل')}
      <h2 class="h2 split">من «عندي فكرة» <br>إلى <span class="mark">«اشتغل».${markSVG}</span></h2>
      <p class="lead" data-reveal>خمس خطوات واضحة. وفي كل وحدة، تعرف وين وصل مشروعك</p>
    </header>`;
  const care = () => `<p class="care" data-reveal>${icon('shield')}<span>بعد الإطلاق، <b>3 شهور صيانة مجانية</b> لأي خطأ أو خلل. الإضافات والتعديلات الجديدة خارجها</span></p>`;

  // small explanatory scene per step; each plays once when the line reaches its card
  const prViz = [
    `<div class="pv pv-0"><span class="pv-b me"><i></i><i></i></span><span class="pv-b you"><i></i></span><span class="pv-b me short"><i></i></span><span class="pv-bulb">${icon('spark')}</span></div>`,
    `<div class="pv pv-1"><div class="pv-doc">${['النطاق', 'المراحل', 'التكلفة'].map((t, k) => `<span style="--k:${k}"><b>${icon('check')}</b>${t}</span>`).join('')}<svg viewBox="0 0 120 24" aria-hidden="true"><path pathLength="1" d="M4 16c8-12 14-12 16-2s6 8 12-2 8-8 10 0 8 6 14-4 10-2 16 2 14 0 22-6"/></svg></div></div>`,
    `<div class="pv pv-2">${Array.from({ length: 6 }, (_, k) => `<i style="--k:${k}"></i>`).join('')}</div>`,
    `<div class="pv pv-3"><div class="pv-win"><span class="pv-bar"><i></i></span><span class="pv-pg"><i></i><i></i><i></i></span><b class="pv-ok">${icon('check')}</b></div></div>`,
    `<div class="pv pv-4"><svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="32"/>${[0, 1, 2].map((k) => `<circle class="seg" style="--k:${k}" cx="40" cy="40" r="32" pathLength="3"/>`).join('')}</svg><span class="pv-sh">${icon('shield')}</span></div>`
  ];
  // PR1 — sticky: the heading, a line that draws itself through five nodes, and five step cards
  const pr1 = {
    html: () => `
      <div class="pr1-track"><div class="pr1-sticky wide">
        <header class="pr1-head">
          <div>${eyebrow('05', 'كيف نشتغل')}<h2 class="h2 split">من «عندي فكرة» إلى <span class="mark">«اشتغل».${markSVG}</span></h2></div>
          <p class="lead" data-reveal>خمس خطوات واضحة. وفي كل وحدة، تعرف وين وصل مشروعك</p>
        </header>
        <div class="pr1-line" aria-hidden="true"><i class="pr1-fill"></i>
          ${S.process.map((s, i) => `<span class="pr1-node" style="--x:${i / 4}">${icon(s.icon)}</span>`).join('')}
          <div class="pr1-file"><span class="pr1-pct latin">0%</span><b class="pr1-state">${S.process[0].out}</b></div>
        </div>
        <ol class="pr1-steps">${S.process.map((s, i) => `
          <li class="pr1-card" style="--i:${i}">
            ${prViz[i]}
            <div class="pr1-txt"><span class="latin pr1-n">${s.num}</span><h3 class="h4">${s.title}</h3><p class="muted small">${s.text}</p></div>
            <span class="pr1-out">${icon('check')}${s.out}</span>
          </li>`).join('')}</ol>
      </div></div>`,
    init(el) {
      const track = el.querySelector('.pr1-track'), fill = el.querySelector('.pr1-fill'), file = el.querySelector('.pr1-file');
      const cards = [...el.querySelectorAll('.pr1-card')], nodes = [...el.querySelectorAll('.pr1-node')];
      const state = el.querySelector('.pr1-state'), pct = el.querySelector('.pr1-pct');
      const isStatic = () => innerWidth < 900 || reduced;
      if (isStatic()) cards.forEach((c) => c.classList.add('on'));
      let last = -1;
      return progress(track, (p) => {
        if (isStatic()) return;
        const f = map(p, 0.06, 0.82);
        fill.style.transform = `scaleX(${f})`;
        file.style.setProperty('--f', f);
        const k = Math.min(4, Math.floor(f * 4 + 0.04));
        cards.forEach((c, i) => { c.classList.toggle('on', i <= k); c.classList.toggle('cur', i === k); });
        nodes.forEach((n, i) => n.classList.toggle('on', i <= k));
        pct.textContent = Math.round(f * 100) + '%';
        if (k !== last) { last = k; state.textContent = S.process[k].out; file.classList.remove('bump'); void file.offsetWidth; file.classList.add('bump'); }
      }, 'sticky');
    }
  };
  // PR2 — centred vertical path; a dot rides the line and steps alternate sides
  const pr2 = {
    html: () => `<div class="wrap">${procHead()}<div class="pr2">
      <div class="pr2-line"><i class="pr2-fill"></i><span class="pr2-dot">${icon('rocket')}</span></div>
      ${S.process.map((s, i) => `<article class="pr2-step ${i % 2 ? 'l' : 'r'}" data-reveal><div class="pr2-card card"><span class="pr2-ic">${icon(s.icon)}</span><span class="latin pr2-n">${s.num}</span><h3 class="h3">${s.title}</h3><p class="muted">${s.text}</p><span class="chip">${icon('check')}${s.out}</span></div></article>`).join('')}
    </div>${care()}</div>`,
    init(el) {
      const box = el.querySelector('.pr2'), fill = el.querySelector('.pr2-fill'), dot = el.querySelector('.pr2-dot');
      const steps = [...el.querySelectorAll('.pr2-step')];
      return progress(box, (p, r) => {
        const f = clamp((innerHeight * 0.55 - r.top) / r.height);
        fill.style.transform = `scaleY(${f})`;
        dot.style.top = (f * 100) + '%';
        steps.forEach((s) => { const sr = s.getBoundingClientRect(); s.classList.toggle('on', sr.top + sr.height / 2 < innerHeight * 0.6); });
      });
    }
  };
  // PR3 — a project tracker you would actually receive: steps tick off, messages arrive
  const pr3 = {
    html: () => `<div class="wrap">${procHead()}<div class="pr3">
      <div class="pr3-app card" data-reveal="scale">
        <div class="pr3-top"><div><small>متابعة المشروع</small><b>متجر — مثال توضيحي</b></div><span class="pr3-pct latin">0%</span></div>
        <div class="pr3-prog"><i></i></div>
        <ol class="pr3-rows">${S.process.map((s, i) => `<li><span class="pr3-st"><i class="spin"></i>${icon('check')}</span><div><b>${s.title}</b><small>${s.out}</small></div><span class="pr3-tag"></span></li>`).join('')}</ol>
        <div class="pr3-msg"><img src="${A}portrait-mono.webp" alt=""><div><small>الزبير</small><span class="pr3-say"></span></div></div>
      </div>
      <div class="pr3-copy">${S.process.map((s, i) => `<div class="pr3-item"><span class="latin">${s.num}</span><div><h3 class="h4">${s.title}</h3><p class="muted small">${s.text}</p></div></div>`).join('')}</div>
    </div>${care()}</div>`,
    init(el) {
      const app = el.querySelector('.pr3-app');
      const rows = [...el.querySelectorAll('.pr3-rows li')], items = [...el.querySelectorAll('.pr3-item')];
      const bar = el.querySelector('.pr3-prog i'), pct = el.querySelector('.pr3-pct'), say = el.querySelector('.pr3-say'), msg = el.querySelector('.pr3-msg');
      const lines = ['نحدد مكالمة نفهم فيها شغلك؟', 'العرض جاهز فيه النطاق والمراحل والتكلفة', 'الجزء الأول جاهز. جرّبه وقولي رأيك', 'المتجر شغّال الحين. مبروك!', 'أي خلل خلال 3 شهور؟ عليّ'];
      return P.cycle(app, 6, [2200, 2200, 2600, 2200, 2600, 1600], (s) => {
        const k = Math.min(s, 4);
        rows.forEach((r, i) => { r.classList.toggle('done', i < s); r.classList.toggle('now', i === s && s < 5); r.querySelector('.pr3-tag').textContent = i < s ? 'تم' : (i === s ? 'الحين' : ''); });
        items.forEach((it, i) => it.classList.toggle('on', i === k));
        const f = s / 5; bar.style.transform = `scaleX(${f})`; pct.textContent = Math.round(f * 100) + '%';
        msg.classList.remove('show'); void msg.offsetWidth;
        if (s < 5) { say.textContent = lines[s]; msg.classList.add('show'); }
      }).stop;
    }
  };
  // PR4 — big numbered cards on a draggable track
  const pr4 = {
    html: () => `<div class="wrap">${procHead()}</div>
      <div class="pr4-track" tabindex="0" aria-label="خطوات الشغل">${S.process.map((s, i) => `
        <article class="pr4-card card" style="--i:${i}"><span class="pr4-big latin" aria-hidden="true">${s.num}</span><span class="pr4-ic">${icon(s.icon)}</span><h3 class="h3">${s.title}</h3><p class="muted">${s.text}</p><span class="chip">${icon('check')}${s.out}</span></article>`).join('')}
        <article class="pr4-card pr4-end"><span class="pr4-ic">${icon('whatsapp')}</span><h3 class="h3">جاهز نبدأ بالخطوة الأولى؟</h3><a class="btn btn-primary" href="${wa('السلام عليكم، نبي نبدأ بالخطوة الأولى')}" target="_blank" rel="noopener">${icon('whatsapp')}<span>نحدد مكالمة</span></a></article>
      </div>
      <div class="wrap pr4-ctrl"><div class="pr4-prog"><i></i></div><button class="icon-btn pr4-prev" aria-label="السابق">${icon('arr')}</button><button class="icon-btn pr4-next" aria-label="التالي">${icon('arr')}</button></div>
      <div class="wrap">${care()}</div>`,
    init(el) {
      const tr = el.querySelector('.pr4-track'), bar = el.querySelector('.pr4-prog i');
      const step = () => tr.querySelector('.pr4-card').offsetWidth + 18;
      el.querySelector('.pr4-next').addEventListener('click', () => tr.scrollBy({ left: -step(), behavior: 'smooth' }));
      el.querySelector('.pr4-prev').addEventListener('click', () => tr.scrollBy({ left: step(), behavior: 'smooth' }));
      const upd = () => { const max = tr.scrollWidth - tr.clientWidth; bar.style.transform = `scaleX(${max ? Math.abs(tr.scrollLeft) / max : 0})`; };
      tr.addEventListener('scroll', upd, { passive: true }); upd();
      // mouse drag-to-scroll
      let d = null;
      tr.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') return; d = { x: e.clientX, s: tr.scrollLeft }; tr.classList.add('drag'); });
      addEventListener('pointermove', (e) => { if (d) tr.scrollLeft = d.s - (e.clientX - d.x); });
      addEventListener('pointerup', () => { d = null; tr.classList.remove('drag'); });
      return () => tr.removeEventListener('scroll', upd);
    }
  };
  H.process = { 1: pr1, 2: pr2, 3: pr3, 4: pr4 };

  /* ======================================================================
     ABOUT
     ====================================================================== */
  const facts = () => `<ul class="facts">${S.about.facts.map((f) => `<li><small>${f.k}</small><b>${f.v}</b></li>`).join('')}</ul>`;
  const aboutText = () => `
    <p class="lead ab-lead">أنا الزبير. أبدأ كل مشروع من سؤال بسيط: <b>كيف نخلّي شغلك يمشي أحسن؟</b></p>
    <p class="muted">من أكثر من 3 سنين أبني أنظمة لشركات حقيقية. وغالباً أكون المطوّر الوحيد في المشروع: من ترتيب الفكرة والتصميم، للبرمجة والإطلاق</p>
    <p class="muted">أدرس هندسة البرمجيات، وأقدّم جلسات في Google Developer Groups بالجامعة الليبية الدولية. وأشارك برومبتات وأدوات مجانية مع اللي يتابعوني</p>`;
  const photo = (cls = '') => `<img class="ab-photo ${cls}" src="${A}profile-original.jpg" alt="الزبير يقدّم جلسة في Google Developer Groups" loading="lazy">`;
  const a1 = {
    html: () => `<div class="wrap a1">
      <div class="a1-media" data-reveal="clip" style="--clip-r:32px">${photo()}<span class="a1-loc glass">${icon('globe')} ${S.city}</span></div>
      <div class="a1-copy">${eyebrow('06', 'عنّي')}<h2 class="h2 split">الشغل له وجه <br><span class="mark">وصوت تسمعه${markSVG}</span></h2>${aboutText()}<blockquote class="quote">«${S.about.quote}»</blockquote>${facts()}</div>
    </div>`
  };
  // A2 — one editorial paragraph with inline image pills; words light up as you read
  const a2 = {
    html: () => `<div class="wrap a2">${eyebrow('06', 'عنّي')}
      <p class="a2-text">أنا الزبير، <span class="pillimg"><img src="${A}portrait-mono.webp" alt=""></span> مطوّر من بنغازي. من أكثر من 3 سنين أبني أنظمة <span class="pillimg ic">${icon('layers')}</span> لشركات حقيقية، وغالباً لحالي من الفكرة للإطلاق. أدرس هندسة البرمجيات، وأقدّم جلسات <span class="pillimg"><img src="${A}profile-original.jpg" alt=""></span> في <span class="latin">Google Developer Groups</span>، وأشارك اللي أتعلمه <span class="pillimg ic">${icon('spark')}</span> مجاناً</p>
      <div class="a2-foot"><blockquote class="quote">«${S.about.quote}»</blockquote>${facts()}</div></div>`,
    init(el) {
      const p = el.querySelector('.a2-text');
      // wrap words for the read-along effect
      const nodes = [...p.childNodes];
      p.innerHTML = '';
      nodes.forEach((n) => {
        if (n.nodeType === 3) n.textContent.split(/(\s+)/).forEach((w) => { if (!w) return; if (/^\s+$/.test(w)) p.append(w); else { const s = document.createElement('span'); s.className = 'rw'; s.textContent = w; p.append(s); } });
        else { n.classList.add('rw'); p.append(n); }
      });
      const words = [...p.querySelectorAll('.rw')];
      return progress(p, (pr) => {
        const f = map(pr, 0.15, 0.62) * words.length;
        words.forEach((w, i) => w.classList.toggle('lit', i < f));
      });
    }
  };
  // A3 — an ID card that tilts toward your cursor
  const a3 = {
    html: () => `<div class="wrap a3">
      <div class="a3-copy">${eyebrow('06', 'عنّي')}<h2 class="h2 split">مين اللي <br><span class="mark">بيبني مشروعك؟${markSVG}</span></h2>${aboutText()}<blockquote class="quote">«${S.about.quote}»</blockquote></div>
      <div class="a3-scene" data-reveal="scale"><div class="idc">
        <div class="idc-top"><span class="brand-mark">az</span><span class="latin">Developer</span></div>
        <div class="idc-photo">${photo()}</div>
        <div class="idc-body"><b class="h3">${S.name}</b><small>مطوّر منظومات ومواقع</small>${facts()}</div>
        <div class="idc-foot"><span class="idc-code" aria-hidden="true">${Array.from({ length: 36 }, (_, i) => `<i style="opacity:${[1, .2, 1, 1, .2, .2, 1, .2][(i * 7) % 8]}"></i>`).join('')}</span><span class="latin idc-sig">Alzubair</span></div>
        <i class="idc-shine"></i>
      </div></div>
    </div>`,
    init(el) {
      const card = el.querySelector('.idc'), scene = el.querySelector('.a3-scene');
      let tx = 0, ty = 0, x = 0, y = 0;
      const pm = (e) => { const r = scene.getBoundingClientRect(); tx = ((e.clientX - r.left) / r.width - .5); ty = ((e.clientY - r.top) / r.height - .5); };
      const pl = () => { tx = 0; ty = 0; };
      scene.addEventListener('pointermove', pm); scene.addEventListener('pointerleave', pl);
      const stop = loop(scene, (t) => {
        x = lerp(x, tx, .08); y = lerp(y, ty, .08);
        const idle = tx === 0 && ty === 0 ? Math.sin(t / 1600) * 0.12 : 0;
        card.style.transform = `perspective(1100px) rotateY(${(x + idle) * 22}deg) rotateX(${-y * 18}deg)`;
        card.style.setProperty('--sx', (50 + (x + idle) * 120) + '%');
      });
      return stop;
    }
  };
  // A4 — big face, big facts
  const a4 = {
    html: () => `<div class="wide a4">
      <div class="a4-photo" data-reveal="clip" style="--clip-r:40px">${photo()}</div>
      <div class="a4-copy">${eyebrow('06', 'عنّي')}<h2 class="h2 split">مطوّر من بنغازي <br><span class="mark">يبني بنفسه${markSVG}</span></h2>${aboutText()}
        <div class="a4-stats">
          <div data-reveal><b class="latin" data-count="3">0</b><span>+ سنين أبني لشركات حقيقية</span></div>
          <div data-reveal style="--d:120"><b class="latin">1</b><span>مطوّر واحد من الفكرة للإطلاق</span></div>
          <div data-reveal style="--d:240"><b class="latin">GDG</b><span>أقدّم جلسات في الجامعة الليبية الدولية</span></div>
        </div><blockquote class="quote">«${S.about.quote}»</blockquote></div>
    </div>`,
    init(el) {
      const n = el.querySelector('[data-count]');
      return onEnter(n, () => { let v = 0; const id = setInterval(() => { v++; n.textContent = v; if (v >= 3) clearInterval(id); }, 220); });
    }
  };
  H.about = { 1: a1, 2: a2, 3: a3, 4: a4 };

  /* ======================================================================
     CONTACT
     ====================================================================== */
  const ctaTitle = (cls = 'h2') => `<h2 class="${cls} split">فكرتك تستاهل <br><span class="mark">بداية واضحة${markSVG}</span></h2>`;
  const replyLine = () => `<p class="reply">${icon('clock')}<span>${S.reply}</span></p>`;
  const waBtn = (txt = 'ابدأ المحادثة', msg = 'السلام عليكم، عندي فكرة مشروع ونبي نتكلم') => `<a class="btn btn-primary btn-lg" href="${wa(msg)}" target="_blank" rel="noopener">${icon('whatsapp')}<span>${txt}</span></a>`;
  const mailLine = () => `<a class="mail-line" href="mailto:${S.email}">${icon('mail')}<bdi>${S.email}</bdi></a>`;

  // C1 — a live chat preview types the first message for you
  const c1 = {
    html: () => `<div class="wrap c1">${eyebrow('07', 'تواصل')}${ctaTitle('display')}<p class="lead" data-reveal>رسالة وحدة منك ونشوف مع بعض إيش يناسب شغلك</p>
      <div class="c1-chat card" data-reveal="scale"><div class="c1-head"><img src="${A}portrait-mono.webp" alt=""><div><b>${S.name}</b><small class="c1-status">متصل</small></div>${icon('whatsapp')}</div>
        <div class="c1-body"><div class="bub me"><span class="c1-type"></span><i class="caret"></i></div><div class="bub typing"><i></i><i></i><i></i></div><div class="bub him">وعليكم السلام! يسعدني. نحدد مكالمة قصيرة نفهم فيها الفكرة؟</div></div>
      </div>
      <div class="c1-act" data-reveal>${waBtn()}${mailLine()}</div>${replyLine()}</div>`,
    init(el) {
      const chat = el.querySelector('.c1-chat'), type = el.querySelector('.c1-type'), st = el.querySelector('.c1-status');
      const msgs = ['السلام عليكم، عندي متجر ونبي نربطه بمنظومة مخزن', 'السلام عليكم، نبي موقع لشركتنا بالعربي والإنجليزي', 'السلام عليكم، عندنا طلبات كثيرة على واتساب ونبي نرتبها'];
      let k = 0, alive = true;
      const run = async () => {
        while (alive) {
          chat.dataset.s = 0; type.textContent = ''; st.textContent = 'متصل';
          const m = msgs[k++ % msgs.length];
          for (let i = 1; i <= m.length && alive; i++) { type.textContent = m.slice(0, i); await V6.wait(34 + Math.random() * 40); }
          await V6.wait(500); chat.dataset.s = 1; st.textContent = 'يكتب الحين…';
          await V6.wait(1600); chat.dataset.s = 2; st.textContent = 'متصل';
          await V6.wait(3800);
          if (reduced) break;
        }
      };
      const off = onEnter(chat, run, { threshold: 0.4 });
      return [off, () => { alive = false; }];
    }
  };
  // C2 — dark panel, endless marquee, magnetic round button
  const c2 = {
    html: () => `<div class="wide"><div class="c2-panel">
      <div class="c2-marq" aria-hidden="true"><div>${Array(2).fill(`<span>خلّينا نبدأ</span><i>${icon('star', 'fill')}</i><span>نتكلم؟</span><i>${icon('star', 'fill')}</i><span>فكرتك تستاهل</span><i>${icon('star', 'fill')}</i>`).join('')}</div></div>
      <a class="c2-mag" href="${wa('السلام عليكم، خلّينا نبدأ')}" target="_blank" rel="noopener"><span class="c2-in">${icon('whatsapp')}<b>واتساب</b></span></a>
      <div class="c2-foot"><span>${S.reply}</span>${mailLine()}</div>
      <div class="c2-marq rev" aria-hidden="true"><div>${Array(2).fill(`<span>موقع</span><i>${icon('star', 'fill')}</i><span>متجر</span><i>${icon('star', 'fill')}</i><span>منظومة</span><i>${icon('star', 'fill')}</i><span>أتمتة</span><i>${icon('star', 'fill')}</i>`).join('')}</div></div>
    </div></div>`,
    init(el) {
      const mag = el.querySelector('.c2-mag'), inner = el.querySelector('.c2-in'), panel = el.querySelector('.c2-panel');
      let tx = 0, ty = 0, x = 0, y = 0;
      const pm = (e) => {
        const r = mag.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
        const d = Math.hypot(dx, dy);
        if (d < 260) { tx = dx * 0.35; ty = dy * 0.35; } else { tx = 0; ty = 0; }
      };
      panel.addEventListener('pointermove', pm); panel.addEventListener('pointerleave', () => { tx = 0; ty = 0; });
      const marqs = [...el.querySelectorAll('.c2-marq > div')];
      const stop = loop(panel, (t) => {
        x = lerp(x, tx, .12); y = lerp(y, ty, .12);
        mag.style.transform = `translate(${x}px, ${y}px)`; inner.style.transform = `translate(${x * .4}px, ${y * .4}px)`;
        marqs.forEach((m, i) => { const w = m.scrollWidth / 2; const o = (t * (i ? 0.03 : 0.05)) % w; m.style.transform = `translateX(${i ? -o : o - w}px)`; });
      });
      return stop;
    }
  };
  // C3 — build your first message with three quick choices
  const Q = [
    { k: 'what', q: 'إيش تبي تبني؟', o: ['موقع شركة', 'متجر إلكتروني', 'منظومة', 'أتمتة بالذكاء الاصطناعي', 'مش متأكد'] },
    { k: 'stage', q: 'وين وصلت؟', o: ['فكرة بس', 'عندي تصميم', 'عندي نظام قديم'] },
    { k: 'when', q: 'متى تبي تبدأ؟', o: ['بأسرع وقت', 'خلال شهر', 'مش مستعجل'] }
  ];
  const c3 = {
    html: () => `<div class="wrap c3">
      <div class="c3-copy">${eyebrow('07', 'تواصل')}${ctaTitle()}<p class="lead" data-reveal>اختار ثلاث إجابات، ونجهز لك أول رسالة. ترسلها كما هي، أو تعدّلها في واتساب</p>${replyLine()}${mailLine()}</div>
      <div class="c3-box card" data-reveal="scale">
        ${Q.map((g) => `<fieldset class="c3-q" data-k="${g.k}"><legend>${g.q}</legend><div class="c3-opts">${g.o.map((o, i) => `<button type="button" aria-pressed="${i === 0}">${o}</button>`).join('')}</div></fieldset>`).join('')}
        <div class="c3-preview"><small>${icon('whatsapp')} رسالتك</small><p class="c3-msg"></p></div>
        <a class="btn btn-primary btn-lg c3-send" target="_blank" rel="noopener">${icon('whatsapp')}<span>أرسلها في واتساب</span>${icon('arr', 'arr')}</a>
      </div></div>`,
    init(el) {
      const msg = el.querySelector('.c3-msg'), send = el.querySelector('.c3-send');
      const pick = () => Object.fromEntries([...el.querySelectorAll('.c3-q')].map((f) => [f.dataset.k, f.querySelector('[aria-pressed="true"]').textContent]));
      const update = () => {
        const v = pick();
        const what = v.what === 'مش متأكد' ? 'فكرة ومش متأكد إيش الأنسب لها' : `فكرة ${v.what}`;
        const text = `السلام عليكم، عندي ${what}. حالياً: ${v.stage}. ونبي نبدأ ${v.when === 'مش مستعجل' ? 'بدون استعجال' : v.when}. نقدر نتكلم؟`;
        msg.animate?.([{ opacity: .3, filter: 'blur(3px)' }, { opacity: 1, filter: 'blur(0)' }], { duration: 300, easing: 'ease-out' });
        msg.textContent = text; send.href = wa(text);
      };
      el.querySelectorAll('.c3-q').forEach((f) => f.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => {
        f.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === b)); update();
      })));
      update();
    }
  };
  // C4 — Benghazi clock, honest availability
  const c4 = {
    html: () => `<div class="wide"><div class="c4">
      <div class="c4-clock"><svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="92" class="cf"/>${Array.from({ length: 12 }, (_, i) => `<line x1="100" y1="16" x2="100" y2="${i % 3 ? 22 : 28}" transform="rotate(${i * 30} 100 100)"/>`).join('')}<line class="hh" x1="100" y1="100" x2="100" y2="56"/><line class="mm" x1="100" y1="100" x2="100" y2="36"/><line class="ss" x1="100" y1="112" x2="100" y2="28"/><circle cx="100" cy="100" r="4" class="cc"/></svg>
        <div class="c4-dig"><b class="latin c4-time">--:--</b><small>بنغازي <span class="c4-day"></span></small></div>
        <span class="c4-state chip"></span></div>
      <div class="c4-copy">${eyebrow('07', 'تواصل')}${ctaTitle()}<p class="lead" data-reveal>رسالة منك ونشوف مع بعض إيش يناسب شغلك. أرد بنفسي، مو بوت</p>
        <div class="c4-act" data-reveal>${waBtn()}${mailLine()}</div>
        <ul class="c4-week" aria-label="أيام الرد">${['السبت', 'الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'].map((d, i) => `<li class="${i === 6 ? 'off' : ''}" data-d="${(i + 6) % 7}">${d}</li>`).join('')}</ul></div>
    </div></div>`,
    init(el) {
      const hh = el.querySelector('.hh'), mm = el.querySelector('.mm'), ss = el.querySelector('.ss');
      const time = el.querySelector('.c4-time'), day = el.querySelector('.c4-day'), st = el.querySelector('.c4-state');
      const parts = () => {
        const f = new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Tripoli', hour: '2-digit', minute: '2-digit', second: '2-digit', weekday: 'short', hour12: false }).formatToParts(new Date());
        const g = (t) => f.find((p) => p.type === t)?.value;
        return { h: +g('hour') % 24, m: +g('minute'), s: +g('second'), wd: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(g('weekday')) };
      };
      const tick = () => {
        const p = parts();
        hh.setAttribute('transform', `rotate(${(p.h % 12) * 30 + p.m * .5} 100 100)`);
        mm.setAttribute('transform', `rotate(${p.m * 6 + p.s * .1} 100 100)`);
        ss.setAttribute('transform', `rotate(${p.s * 6} 100 100)`);
        time.textContent = `${String(p.h).padStart(2, '0')}:${String(p.m).padStart(2, '0')}`;
        day.textContent = new Date().toLocaleDateString('ar-LY', { weekday: 'long', timeZone: 'Africa/Tripoli' });
        const fri = p.wd === 5, open = !fri && p.h >= 9 && p.h < 22;
        st.textContent = fri ? 'اليوم الجمعة وأرد عليك بكرة' : open ? 'وقت الشغل الحين' : 'برا وقت الشغل وأرد الصبح';
        el.querySelectorAll('.c4-week li').forEach((li) => li.classList.toggle('today', +li.dataset.d === p.wd));
      };
      tick(); const id = setInterval(tick, 1000);
      return () => clearInterval(id);
    }
  };
  H.cta = { 1: c1, 2: c2, 3: c3, 4: c4 };
})();
