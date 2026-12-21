/* Portfolio v6 — home, part A: hero · products (أبني لغيري) · featured (من شغلي) */
(() => {
  const { S, icon, wa, eyebrow, markSVG, loop, progress, onEnter, map, clamp, lerp, reduced } = window.V6;
  const P = window.P;
  const A = 'assets/';
  const H = (window.HOME = window.HOME || {});

  /* ======================================================================
     HERO
     ====================================================================== */
  const heroCopy = (extra = '') => `
    <div class="hero-copy wrap ${extra}">
      <h1 class="display split">أبني منظومات ومواقع <br><em>تشتغل</em> <span class="mark">بطريقة شغلك${markSVG}</span></h1>
      <p class="lead" data-reveal style="--d:350">أنا الزبير، مطوّر من بنغازي. أبني للشركات<br class="br-d"> وأبني منتجاتي الخاصة بنفس الطريقة</p>
      <div class="hero-actions" data-reveal style="--d:480">
        <a class="btn btn-primary btn-lg" href="${wa('السلام عليكم، نبي نتكلم على مشروعي')}" target="_blank" rel="noopener">${icon('whatsapp')}<span>احكيلي عن مشروعك</span></a>
        <a class="btn btn-ghost btn-lg" href="#work"><span>شوف شغلي</span>${icon('down')}</a>
      </div>
    </div>`;
  const portrait = (cls = '') => `<img class="portrait ${cls}" src="${A}portrait-mono.webp" alt="الزبير الاوجلي" width="960" height="960" fetchpriority="high">`;

  const miniCards = [
    { ic: 'cart', t: 'طلب جديد', d: 'رقم 1042 من الموقع' },
    { ic: 'whatsapp', t: 'رسالة واتساب', d: 'تحولت لطلب مرتب' },
    { ic: 'calendar', t: 'حجز مؤكد', d: 'الإثنين الساعة 10:30' },
    { ic: 'spark', t: 'مساعد ذكي', d: 'يرد ويرتب الطلب' },
    { ic: 'user', t: 'زبون جديد', d: 'سجّل من جواله' },
    { ic: 'box', t: 'المخزون', d: 'باقي 5 كراتين' },
    { ic: 'chart', t: 'تقرير اليوم', bars: true },
    { ic: 'doc', t: 'فاتورة جاهزة', d: 'انرسلت للزبون' },
    { ic: 'check', t: 'تسجيل معتمد', d: 'مادة برمجة 2' }
  ];
  const miniCard = (c, cls = 'rc') => c.img
    ? `<div class="${cls} glass mc mc-img"><img src="${A + c.img}" alt="" loading="eager"><span>${c.t}</span></div>`
    : `<div class="${cls} glass mc"><span class="mc-ic">${icon(c.ic)}</span><div><b>${c.t}</b>${c.bars ? '<span class="mc-bars"><i></i><i></i><i></i><i></i><i></i></span>' : `<small>${c.d}</small>`}</div></div>`;

  // H1 — glass interface cards orbit the portrait as a tilted 3D ring (reference: the Pinterest pin)
  const hero1 = {
    html: () => `
      <div class="hero-bg" aria-hidden="true"><i class="hb-ring r1"></i><i class="hb-ring r2"></i></div>
      ${heroCopy()}
      <div class="side-card sc-r glass" aria-hidden="true"><small>من الفكرة للإطلاق</small>${['مكالمة', 'اتفاق', 'بناء', 'إطلاق'].map((s, i) => `<span class="sc-step" style="--i:${i}">${icon('check')}${s}</span>`).join('')}</div>
      <div class="side-card sc-l glass" aria-hidden="true">
        <small>يشتغل الحين عند</small>
        <div class="sl-roll"><div class="sl-names">${S.featured.map((f) => `<span><b>${f.client}</b><em>${f.kind}</em></span>`).join('')}</div></div>
        <svg class="sl-spark" viewBox="0 0 180 36" preserveAspectRatio="none"><path pathLength="1" d="M2 30 C 20 28, 26 18, 42 20 S 64 30, 80 22 S 104 6, 120 12 S 146 26, 160 10 S 174 4, 178 4"/></svg>
      </div>
      <div class="h1-stage" aria-hidden="true">
        <svg class="h1-links"><path class="lk lk-r"/><path class="lk lk-l"/></svg>
        ${miniCards.map((c) => miniCard(c)).join('')}
        ${portrait()}
      </div>
      <div class="hero-foot wide" aria-hidden="true"><span>أكثر من 3 سنين<br>أبني لشركات حقيقية</span><span class="hf-star">${icon('star', 'fill')} أقل فوضى<br>شغل أوضح</span></div>`,
    init(el) {
      const stage = el.querySelector('.h1-stage');
      const img = stage.querySelector('.portrait');
      const cards = [...stage.querySelectorAll('.rc')];
      const links = el.querySelectorAll('.lk');
      let m = {};
      const measure = () => {
        const r = stage.getBoundingClientRect();
        const W = img.getBoundingClientRect().width;
        m = { w: r.width, h: r.height, W, cx: r.width / 2, cy: r.height - W * 0.78 + W * 0.40, k: clamp(W / 560, 0.62, 1.15) };
        // connector curves from the side cards into the ring
        const er = el.getBoundingClientRect();
        const sr = el.querySelector('.sc-r').getBoundingClientRect(), sl = el.querySelector('.sc-l').getBoundingClientRect();
        const ox = r.left, oy = r.top;
        const ax = sr.left + sr.width * .3 - ox, ay = sr.bottom - oy, bx = sl.right - sl.width * .3 - ox, by = sl.bottom - oy;
        links[0].setAttribute('d', `M${ax} ${ay} C ${ax} ${m.cy}, ${m.cx + m.W * .5} ${m.cy + 40}, ${m.cx + m.W * .3} ${m.cy + 50}`);
        links[1].setAttribute('d', `M${bx} ${by} C ${bx} ${m.cy}, ${m.cx - m.W * .5} ${m.cy + 40}, ${m.cx - m.W * .3} ${m.cy + 50}`);
        void er;
      };
      measure();
      const ro = new ResizeObserver(measure); ro.observe(stage);
      img.decode?.().then(measure).catch(() => {});
      let mx = 0, my = 0, tx = 0, ty = 0, sv = 0;
      const pm = (e) => { mx = (e.clientX / innerWidth - .5); my = (e.clientY / innerHeight - .5); };
      el.addEventListener('pointermove', pm);
      const names = el.querySelector('.sl-names'), spark = el.querySelector('.sl-spark');
      let ni = 0;
      const roll = setInterval(() => {
        if (reduced || !stage.__vis) return;
        ni = (ni + 1) % S.featured.length;
        names.style.transform = `translateY(${-ni * 100 / S.featured.length}%)`;
        spark.classList.remove('draw'); void spark.getBoundingClientRect(); spark.classList.add('draw');
      }, 3400);
      spark.classList.add('draw');
      const n = cards.length;
      const stop = loop(stage, (t) => {
        tx = lerp(tx, mx, .05); ty = lerp(ty, my, .05);
        sv = lerp(sv, scrollY, .08);
        const intro = reduced ? 1 : 1 - Math.pow(1 - clamp(t / 1800), 3);
        const Rx = m.W * 0.66 * (0.35 + 0.65 * intro);
        const tilt = m.W * (0.1 + ty * 0.06);
        cards.forEach((c, i) => {
          const a = (i / n) * Math.PI * 2 + t * 0.00014 + sv * 0.0016 + tx * 0.6;
          const s = Math.sin(a), co = Math.cos(a);
          const depth = (co + 1) / 2;
          const x = m.cx + s * Rx;
          const y = m.cy + co * tilt - (1 - intro) * 60;
          const sc = (0.7 + depth * 0.36) * m.k;
          const rot = (co >= 0 ? 1 : -1) * Math.asin(s) * 57.3 * 0.75;
          c.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) perspective(800px) rotateY(${rot}deg) scale(${sc})`;
          c.style.zIndex = co > 0 ? 4 : 1;
          c.style.opacity = (0.28 + depth * 0.72) * intro;
          c.classList.toggle('back', co < -0.2);
        });
      });
      return [stop, () => clearInterval(roll), () => ro.disconnect(), () => el.removeEventListener('pointermove', pm)];
    }
  };

  // H2 — a curved cinema wall of real project screens slides behind the portrait
  const wallShots = ['shirshara.webp', 'al-maaden.webp', 'nexus.webp', 'ocean-line.webp', 'fleet.webp', 'coretronic.webp', 'archive.webp', 'decakila.webp', 'slinger.webp'];
  const hero2 = {
    html: () => `
      ${heroCopy('hc-tight')}
      <div class="h2-stage" aria-hidden="true">
        <div class="h2-wall">${[...wallShots, ...wallShots].map((s) => `<div class="wt"><div class="b-bar"><i></i><i></i><i></i></div><img src="${A + s}" alt="" loading="eager"></div>`).join('')}</div>
        <div class="h2-floor"></div>
        ${portrait()}
        <div class="h2-pills">${S.services.map((s, i) => `<span class="glass" style="--i:${i}">${icon(s.icon)}${s.title}</span>`).join('')}</div>
      </div>`,
    init(el) {
      const stage = el.querySelector('.h2-stage');
      const tiles = [...stage.querySelectorAll('.wt')];
      const pills = [...stage.querySelectorAll('.h2-pills span')];
      let w = stage.offsetWidth;
      const ro = new ResizeObserver(() => { w = stage.offsetWidth; }); ro.observe(stage);
      let flat = 0;
      const stopP = progress(el, (p) => { flat = map(p, 0.5, 1); }, 'through');
      const stop = loop(stage, (t) => {
        const tw = clamp(w * 0.26, 180, 360), gap = tw * 0.12, span = (tw + gap) * tiles.length;
        const R = w * 0.62;
        tiles.forEach((tile, i) => {
          let x = ((i * (tw + gap) - t * 0.04) % span + span) % span - span / 2;
          const th = clamp(x / R, -1.4, 1.4);
          const curve = 1 - flat * 0.6;
          const px = Math.sin(th) * R;
          const sc = 1 + (1 - Math.cos(th)) * 0.55 * curve;
          tile.style.width = tw + 'px';
          tile.style.transform = `translate3d(${px}px, ${(1 - Math.cos(th)) * -30 * curve}px, 0) translate(-50%, 0) perspective(900px) rotateY(${-th * 57.3 * 0.55 * curve}deg) scale(${sc})`;
          tile.style.opacity = clamp(1.25 - Math.abs(th) * 0.7);
          tile.style.zIndex = Math.round(10 - Math.abs(th) * 5);
        });
        const k = Math.floor(t / 1600) % pills.length;
        pills.forEach((p, i) => p.classList.toggle('on', i === k));
      });
      return [stop, stopP, () => ro.disconnect()];
    }
  };

  // H3 — the portrait is the hub; data pulses travel to four live service cards
  const hero3 = {
    html: () => `
      ${heroCopy('hc-tight')}
      <div class="h3-stage" aria-hidden="true">
        <svg class="h3-lines" viewBox="0 0 1000 560" preserveAspectRatio="none">
          <circle cx="500" cy="330" r="190" class="orb"/><circle cx="500" cy="330" r="290" class="orb o2"/>
          ${['M500 300 C 380 260, 260 200, 150 160', 'M500 300 C 620 260, 740 200, 850 160', 'M500 340 C 380 380, 260 420, 150 440', 'M500 340 C 620 380, 740 420, 850 440'].map((d, i) => `<path class="ln" d="${d}"/><circle class="pulse" r="6"><animateMotion dur="3.2s" begin="${i * 0.8}s" repeatCount="indefinite" keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines=".6 0 .4 1" path="${d}"/></circle>`).join('')}
        </svg>
        <div class="h3-disc"></div>
        ${portrait()}
        ${[
          ['globe', 'موقع شركة', 'زائر جديد من بنغازي', 'tr'],
          ['cart', 'متجر', 'طلب #1042 وصل', 'tl'],
          ['layers', 'منظومة', 'المخزن والمبيعات مربوطين', 'br'],
          ['spark', 'أتمتة', 'رسالة صارت طلب', 'bl']
        ].map(([ic, t, d, pos], i) => `<div class="h3-node glass n-${pos}" style="--i:${i}"><span class="mc-ic">${icon(ic)}</span><div><b>${t}</b><small>${d}</small></div><i class="h3-hit"></i></div>`).join('')}
      </div>`,
    init(el) {
      const nodes = [...el.querySelectorAll('.h3-node')];
      let mx = 0, my = 0, tx = 0, ty = 0;
      const pm = (e) => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; };
      el.addEventListener('pointermove', pm);
      const order = [0, 1, 2, 3];
      const stop = loop(el.querySelector('.h3-stage'), (t) => {
        tx = lerp(tx, mx, .06); ty = lerp(ty, my, .06);
        nodes.forEach((n, i) => {
          const d = 18 + i * 6;
          n.style.translate = `${tx * d}px ${ty * d + Math.sin(t / 900 + i) * 6}px`;
        });
        // a pulse lands every 0.8s (matches the SVG begin offsets) — flash the receiving card
        const k = Math.floor((t + 3200 - 0) / 800) % 4;
        nodes.forEach((n, i) => n.classList.toggle('hit', order[k] === i && (t % 3200) > 0));
      });
      return [stop, () => el.removeEventListener('pointermove', pm)];
    }
  };

  // H4 — a hand of interface cards fans out behind the portrait, and spreads with scroll
  const fan = [
    { img: 'al-maaden.webp', t: 'المعادن' }, { ic: 'calendar', t: 'حجزلي', d: 'يومك مرتب' }, { img: 'shirshara.webp', t: 'الشرشارة' },
    { img: 'nexus.webp', t: 'Nexus' }, { img: 'fleet.webp', t: 'أسطول التضامن' }, { ic: 'box', t: 'مخزوني', d: 'تعرف إيش ناقصك' }, { img: 'coretronic.webp', t: 'Coretronic' }
  ];
  const hero4 = {
    html: () => `
      ${heroCopy('hc-tight')}
      <div class="h4-stage" aria-hidden="true">
        <div class="h4-fan">${fan.map((c, i) => `<div class="fc" style="--i:${i}">${c.img ? `<div class="b-bar"><i></i><i></i><i></i></div><img src="${A + c.img}" alt="" loading="eager"><span class="fc-t">${c.t}</span>` : `<div class="fc-prod"><span class="mc-ic">${icon(c.ic)}</span><b>${c.t}</b><small>${c.d}</small><span class="chip">قيد الإطلاق</span></div>`}</div>`).join('')}</div>
        ${portrait()}
      </div>`,
    init(el) {
      const cards = [...el.querySelectorAll('.fc')];
      const n = cards.length;
      let spread = 0, target = 0, intro = 0, t0 = performance.now(), hover = -1;
      cards.forEach((c, i) => {
        c.addEventListener('pointerenter', () => { hover = i; });
        c.addEventListener('pointerleave', () => { hover = -1; });
      });
      const stopP = progress(el, (p) => { target = map(p, 0.45, 0.95); }, 'through');
      const stop = loop(el.querySelector('.h4-stage'), () => {
        intro = reduced ? 1 : 1 - Math.pow(1 - clamp((performance.now() - t0 - 300) / 1500), 4);
        spread = lerp(spread, target, .08);
        cards.forEach((c, i) => {
          const o = i - (n - 1) / 2;
          const ang = o * (11 + spread * 6) * intro;
          const lift = (hover === i ? -36 : 0) - Math.abs(o) * 4 * intro;
          c.style.transform = `translate(-50%, 0) rotate(${ang}deg) translateY(${lift - spread * 40}px) scale(${hover === i ? 1.04 : 1})`;
          c.style.zIndex = hover === i ? 20 : 10 - Math.abs(Math.round(o));
        });
      });
      return [stop, stopP];
    }
  };

  H.hero = { 1: hero1, 2: hero2, 3: hero3, 4: hero4 };

  /* ======================================================================
     PRODUCTS — أبني لغيري
     ====================================================================== */
  const prodHead = () => `
    <header class="sec-head">
      ${eyebrow('01', 'منتجاتي')}
      <h2 class="h2 split">أبني لغيري <br>وأبني منتجاتي <span class="mark">بنفس الطريقة${markSVG}</span></h2>
      <p class="lead" data-reveal>منتجين طلعوا من مشاكل شفتها تتكرر عند كل عميل تقريباً. نفس العناية، بس هالمرة المشروع ملكي</p>
    </header>`;
  const askLink = (p) => `<a class="link" href="${wa(`السلام عليكم، نبي نعرف أكثر على ${p.name}`)}" target="_blank" rel="noopener">اسألني عن ${p.name} ${icon('arr')}</a>`;
  const prodTitle = (p) => `<div class="prod-title"><span class="prod-ic">${icon(p.icon)}</span><div><h3 class="h3">${p.name} <span class="latin">${p.latin}</span></h3><span class="chip">${p.status}</span></div></div>`;

  const hookSteps = (root, cyc, steps) => {
    steps.forEach((li, i) => li.addEventListener('click', () => {
      cyc.set(i, true);
      clearTimeout(li.__r); li.__r = setTimeout(() => cyc.set(i, false), 9000);
    }));
  };
  const syncSteps = (steps, s) => steps.forEach((li, i) => { li.classList.toggle('on', i === s); li.classList.toggle('done', i < s); li.setAttribute('aria-pressed', i === s); });

  // P1 — two cards; each phone runs the product's three-step story
  const prod1 = {
    html: () => `<div class="wrap">${prodHead()}<div class="p1-grid">${S.products.map((p, k) => `
      <article class="p1-card card" data-reveal style="--d:${k * 120}">
        ${prodTitle(p)}
        <p class="p1-line">${p.line}</p>
        <p class="muted p1-story">${p.story}</p>
        <div class="p-steps" role="group" aria-label="خطوات ${p.name}">${p.steps.map((s, i) => `<button class="p-step" type="button"><i></i><b>${s.title}</b></button>`).join('')}</div>
        <div class="p1-stage"><div class="p1-glow"></div><div class="cyc" data-pid="${p.id}">${P.phone(P.productApp(p.id))}</div></div>
        ${askLink(p)}
      </article>`).join('')}</div></div>`,
    init(el) {
      return [...el.querySelectorAll('.p1-card')].map((card) => {
        const c = card.querySelector('.cyc');
        const steps = [...card.querySelectorAll('.p-step')];
        const cyc = P.cycle(c, 3, [3200, 2800, 3600], (s) => { syncSteps(steps, s); P.productStep(c, c.dataset.pid, s); });
        hookSteps(card, cyc, steps);
        return cyc.stop;
      });
    }
  };

  // P2 — scroll story: the phone sticks, each paragraph you read drives its screen
  const prod2 = {
    html: () => `<div class="wrap">${prodHead()}${S.products.map((p, k) => `
      <div class="p2-block">
        <div class="p2-sticky"><div class="p2-stage cyc" data-pid="${p.id}" data-step="0"><span class="p2-water latin" aria-hidden="true">${p.latin}</span><div class="p2-ring"></div>${P.phone(P.productApp(p.id))}</div></div>
        <div class="p2-text">
          <div class="p2-intro">${prodTitle(p)}<p class="p1-line">${p.line}</p><p class="muted">${p.story}</p>${askLink(p)}</div>
          ${p.steps.map((s, i) => `<div class="p2-step" data-i="${i}"><span class="p2-n latin">0${i + 1}</span><h4 class="h3">${s.title}</h4><p class="muted">${s.text}</p></div>`).join('')}
        </div>
      </div>`).join('')}</div>`,
    init(el) {
      const offs = [];
      el.querySelectorAll('.p2-block').forEach((b) => {
        const st = b.querySelector('.p2-stage');
        const steps = [...b.querySelectorAll('.p2-step')];
        const io = new IntersectionObserver((es) => es.forEach((e) => {
          if (!e.isIntersecting) return;
          const i = +e.target.dataset.i;
          st.dataset.step = i;
          steps.forEach((s, k) => s.classList.toggle('on', k === i));
          P.productStep(st, st.dataset.pid, i);
        }), { rootMargin: '-45% 0px -45% 0px' });
        steps.forEach((s) => io.observe(s));
        offs.push(() => io.disconnect());
      });
      return offs;
    }
  };

  // P3 — one stage per product, stacked; the arc fills as the phone walks through the three steps
  const prod3 = {
    html: () => `<div class="wrap">${prodHead()}<div class="p3-list">${S.products.map((p) => `
      <article class="p3-stage card" data-reveal="scale">
        <div class="p3-copy">${prodTitle(p)}<p class="p1-line">${p.line}</p><p class="muted">${p.story}</p>
          <div class="p3-ba"><div><small>قبل</small>${p.before.map((x) => `<span class="no">${x}</span>`).join('')}</div><div><small>مع ${p.name}</small>${p.after.map((x) => `<span class="yes">${icon('check')}${x}</span>`).join('')}</div></div>${askLink(p)}</div>
        <div class="p3-center"><svg class="p3-arc" viewBox="0 0 600 600" aria-hidden="true"><circle cx="300" cy="300" r="250"/><circle class="p3-prog" cx="300" cy="300" r="250" pathLength="1"/></svg><div class="cyc" data-pid="${p.id}">${P.phone(P.productApp(p.id))}</div></div>
        <div class="p3-steps" role="group" aria-label="خطوات ${p.name}">${p.steps.map((st, k) => `<button class="p3-step" type="button"><span class="latin">0${k + 1}</span><div><b>${st.title}</b><small>${st.text}</small></div></button>`).join('')}</div>
      </article>`).join('')}</div></div>`,
    init(el) {
      return [...el.querySelectorAll('.p3-stage')].map((stage) => {
        const c = stage.querySelector('.cyc'), prog = stage.querySelector('.p3-prog');
        const steps = [...stage.querySelectorAll('.p3-step')];
        const cyc = P.cycle(c, 3, [3200, 2800, 3600], (s) => {
          syncSteps(steps, s); P.productStep(c, c.dataset.pid, s);
          prog.style.strokeDashoffset = 1 - (s + 1) / 3;
        });
        hookSteps(stage, cyc, steps);
        return cyc.stop;
      });
    }
  };

  // P4 — before / after: drag the line from the paper notebook to the product
  const messy = (p) => p.id === 'hajzli' ? `
      <div class="mess">
        <div class="paper p-a"><b>مواعيد الإثنين</b><span>9:30 هدى</span><span class="x">10:00 سارة</span><span>10:00 مريم ؟؟</span><span class="x">11:00 —</span><span>اتصل بنور</span></div>
        <div class="paper p-b sticky">لا تنسي: موعد سارة تغيّر!</div>
        <div class="miss">${icon('phone')}<b>3</b><small>مكالمات فائتة</small></div>
        <div class="paper p-c sticky">دفتر الحجوزات وين؟</div>
      </div>` : `
      <div class="mess">
        <div class="paper p-a"><b>جرد آخر الشهر</b><span>سكر .. 20 ؟</span><span class="x">زيت 40</span><span>أرز ؟؟</span><span class="x">طماطم 60</span><span>اسأل المورد</span></div>
        <div class="paper p-b sticky">السكر خلص! الزبون رجع</div>
        <div class="miss">${icon('box')}<b>0</b><small>سكر في الرف</small></div>
        <div class="paper p-c sticky">الربح هالشهر؟</div>
      </div>`;
  const prod4 = {
    html: () => `<div class="wrap">${prodHead()}${S.products.map((p, k) => `
      <article class="p4-item" data-reveal>
        <div class="p4-copy">${prodTitle(p)}<p class="p1-line">${p.line}</p><p class="muted">${p.story}</p>
          <div class="p3-ba"><div><small>قبل</small>${p.before.map((x) => `<span class="no">${x}</span>`).join('')}</div><div><small>مع ${p.name}</small>${p.after.map((x) => `<span class="yes">${icon('check')}${x}</span>`).join('')}</div></div>${askLink(p)}</div>
        <div class="cmp" style="--x:50%">
          <div class="cmp-after"><span class="cmp-l">مع ${p.name}</span><div class="cyc" data-pid="${p.id}">${P.phone(P.productApp(p.id))}</div></div>
          <div class="cmp-before"><span class="cmp-l">قبل</span>${messy(p)}</div>
          <div class="cmp-handle" role="slider" tabindex="0" aria-label="قارن قبل وبعد" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50"><span>${icon('arr')}${icon('arr')}</span></div>
        </div>
      </article>`).join('')}</div>`,
    init(el) {
      return [...el.querySelectorAll('.p4-item')].flatMap((item) => {
        const cmp = item.querySelector('.cmp'), handle = item.querySelector('.cmp-handle');
        const c = item.querySelector('.cyc');
        const cyc = P.cycle(c, 3, [3200, 2800, 3600], (s) => P.productStep(c, c.dataset.pid, s));
        let x = 50, dragging = false, anim;
        const set = (v) => { x = clamp(v, 4, 96); cmp.style.setProperty('--x', x + '%'); handle.setAttribute('aria-valuenow', Math.round(x)); };
        const fromEvent = (e) => { const r = cmp.getBoundingClientRect(); return (e.clientX - r.left) / r.width * 100; };
        handle.addEventListener('pointerdown', (e) => { dragging = true; handle.setPointerCapture(e.pointerId); anim?.cancel?.(); cancelAnimationFrame(anim); });
        handle.addEventListener('pointermove', (e) => { if (dragging) set(fromEvent(e)); });
        handle.addEventListener('pointerup', () => { dragging = false; });
        cmp.addEventListener('click', (e) => { if (e.target.closest('.cmp-handle')) return; set(fromEvent(e)); });
        handle.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') set(x - 5); if (e.key === 'ArrowRight') set(x + 5); });
        // one guided sweep when it first appears: show "before", then reveal "after"
        const off = onEnter(cmp, () => {
          if (reduced) return;
          const keys = [[50, 0], [82, 900], [22, 2200], [50, 3100]];
          const t0 = performance.now();
          const step = (now) => {
            if (dragging) return;
            const t = now - t0;
            let i = keys.findIndex((k) => k[1] > t);
            if (i === -1) { set(50); return; }
            const [a, ta] = keys[i - 1], [b, tb] = keys[i];
            const u = (t - ta) / (tb - ta), e = u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
            set(a + (b - a) * e);
            anim = requestAnimationFrame(step);
          };
          anim = requestAnimationFrame(step);
        }, { threshold: 0.5 });
        return [cyc.stop, off];
      });
    }
  };

  H.products = { 1: prod1, 2: prod2, 3: prod3, 4: prod4 };

  /* ======================================================================
     FEATURED — من شغلي
     ====================================================================== */
  const featHead = () => `
    <header class="sec-head">
      ${eyebrow('02', 'من شغلي')}
      <h2 class="h2 split">مشاريع حقيقية <br><span class="mark">لحد شاشتك${markSVG}</span></h2>
      <p class="lead" data-reveal>كل مشروع بدأ بمشكلة عند عميل حقيقي. هذي القصة، وهذي الشاشات</p>
    </header>`;
  const story = (f) => `
    <div class="story">
      <div><span class="st-n latin">01</span><small>المشكلة</small><p>${f.problem}</p></div>
      <div><span class="st-n latin">02</span><small>اللي بنيته</small><p>${f.built}</p></div>
      <div><span class="st-n latin">03</span><small>إيش تغيّر</small><p>${f.changed}</p></div>
    </div>`;
  const caseLink = (f, cls = 'btn btn-ghost') => `<a class="${cls}" href="project.html?slug=${f.slug}"><span>القصة كاملة</span>${icon('arr', 'arr')}</a>`;
  const phoneCycle = (scope) => [...scope.querySelectorAll('.fcyc')].map((c) => P.cycle(c, 4, [1300, 1500, 1500, 2600]).stop);

  // F1 — the stage: tabs per client, laptop + phone, story underneath
  const feat1 = {
    html: () => `<div class="wrap">${featHead()}
      <div class="f1-tabs" role="tablist">${S.featured.map((f, i) => `<button role="tab" aria-selected="${i === 0}" data-i="${i}"><small>${f.client}</small><b>${f.name}</b><i class="f1-bar"><i></i></i></button>`).join('')}</div>
      <div class="f1-stage" data-reveal="scale">
        <div class="f1-disc"></div>
        <div class="f1-laptop">${P.laptop(S.featured[0].image)}</div>
        <div class="f1-phone fcyc">${P.phone(P.featuredPhone(S.featured[0]))}</div>
        <div class="f1-tags">${S.featured[0].tags.map((t, i) => `<span class="chip glass" style="--i:${i}">${t}</span>`).join('')}</div>
      </div>
      <div class="f1-info"><div class="f1-swap">${''}</div></div>
    </div>`,
    init(el) {
      const tabs = [...el.querySelectorAll('.f1-tabs button')];
      const stage = el.querySelector('.f1-stage');
      const swap = el.querySelector('.f1-swap');
      let idx = 0, auto = true, elapsed = 0, cyc;
      const DUR = 9000;
      const render = (i, first) => {
        const f = S.featured[i];
        tabs.forEach((t, k) => t.setAttribute('aria-selected', k === i));
        const go = () => {
          stage.querySelector('.lt-screen img').src = A + f.image;
          stage.querySelector('.f1-phone').innerHTML = P.phone(P.featuredPhone(f));
          stage.querySelector('.f1-tags').innerHTML = f.tags.map((t, k) => `<span class="chip glass" style="--i:${k}">${t}</span>`).join('');
          swap.innerHTML = `<div class="f1-meta"><span class="chip">${f.kind}</span><h3 class="h3">${f.line}</h3></div>${story(f)}<div class="f1-cta">${caseLink(f)}</div>`;
          cyc?.stop(); cyc = P.cycle(stage.querySelector('.f1-phone'), 4, [1300, 1500, 1500, 2600]);
          stage.classList.remove('out'); swap.classList.remove('out');
        };
        if (first) return go();
        stage.classList.add('out'); swap.classList.add('out');
        setTimeout(go, reduced ? 0 : 320);
      };
      tabs.forEach((t, i) => t.addEventListener('click', () => { auto = false; el.classList.add('manual'); idx = i; elapsed = 0; render(i); }));
      render(0, true);
      const stop = loop(stage, (t, dt) => {
        if (!auto) return;
        elapsed += dt;
        tabs[idx].style.setProperty('--p', clamp(elapsed / DUR));
        if (elapsed > DUR) { tabs[idx].style.setProperty('--p', 0); elapsed = 0; idx = (idx + 1) % tabs.length; render(idx); }
      });
      return [stop, () => cyc?.stop()];
    }
  };

  // F2 — cinematic scroll: one laptop stays pinned while the projects wipe across its screen
  const feat2 = {
    html: () => `<div class="wrap">${featHead()}</div>
      <div class="f2-track" style="--n:${S.featured.length}">
        <div class="f2-sticky wide">
          <div class="f2-text">${S.featured.map((f, i) => `<div class="f2-t" data-i="${i}"><span class="chip">${f.client}</span><h3 class="h2">${f.name}</h3><p class="lead">${f.line}</p>
            <ul class="f2-points">${['problem', 'built', 'changed'].map((k, j) => `<li><small>${['المشكلة', 'اللي بنيته', 'إيش تغيّر'][j]}</small>${f[k]}</li>`).join('')}</ul>${caseLink(f)}</div>`).join('')}</div>
          <div class="f2-device">
            <div class="f2-tilt">${P.laptop(S.featured[0].image, 'f2-lap')}</div>
            <div class="f2-phone fcyc">${P.phone(P.featuredPhone(S.featured[0]))}</div>
          </div>
          <div class="f2-rail">${S.featured.map((f, i) => `<i data-i="${i}"><b></b></i>`).join('')}</div>
        </div>
      </div>`,
    init(el) {
      const track = el.querySelector('.f2-track');
      const screen = el.querySelector('.lt-screen');
      screen.innerHTML = S.featured.map((f, i) => `<img src="${A + f.image}" alt="" data-i="${i}" style="z-index:${i}">`).join('');
      const imgs = [...screen.querySelectorAll('img')];
      const texts = [...el.querySelectorAll('.f2-t')], rail = [...el.querySelectorAll('.f2-rail i')];
      const tilt = el.querySelector('.f2-tilt');
      const phoneWrap = el.querySelector('.f2-phone');
      const n = S.featured.length;
      let cur = -1, cyc;
      const stop = progress(track, (p) => {
        const enter = map(p, 0, 0.12);
        tilt.style.transform = `perspective(1600px) rotateX(${(1 - enter) * 22}deg) scale(${0.9 + enter * 0.1})`;
        const f = p * n;
        imgs.forEach((im, i) => {
          if (i === 0) return;
          const local = clamp((f - i) * 2.2 + 0.6);
          im.style.clipPath = `inset(${(1 - local) * 100}% 0 0 0)`;
        });
        const i = Math.min(n - 1, Math.floor(f + 0.25));
        rail.forEach((r, k) => r.querySelector('b').style.transform = `scaleY(${clamp(f - k)})`);
        if (i !== cur) {
          cur = i;
          texts.forEach((t, k) => t.classList.toggle('on', k === i));
          rail.forEach((r, k) => r.classList.toggle('on', k === i));
          phoneWrap.innerHTML = P.phone(P.featuredPhone(S.featured[i]));
          cyc?.stop(); cyc = P.cycle(phoneWrap, 4, [1300, 1500, 1500, 2600]);
        }
      }, 'sticky');
      return [stop, () => cyc?.stop()];
    }
  };

  // F3 — one stage per project: laptop in the middle, tablet and phone standing on the same floor.
  // Scrolling in opens the lid, then the tablet and phone slide out from behind it.
  const feat3 = {
    html: () => `<div class="wrap">${featHead()}${S.featured.map((f, i) => `
      <article class="f3-item">
        <div class="f3-scene" aria-hidden="true">
          <div class="f3-dev d-tab">${P.tablet(f.tablet)}<span class="f3-cap">${icon('grid')}لوحة الإدارة</span></div>
          <div class="f3-dev d-lap">${P.laptop3d(f.image, 'scrub')}<span class="f3-cap">${icon('globe')}الموقع</span></div>
          <div class="f3-dev d-ph"><div class="fcyc">${P.phone(P.featuredPhone(f))}</div><span class="f3-cap">${icon('phone')}تجربة الزبون</span></div>
        </div>
        <div class="f3-copy">
          <div class="f3-head" data-reveal><span class="chip">${f.kind}</span><h3 class="h2">${f.name}</h3><p class="lead">${f.line}</p>${caseLink(f)}</div>
          <div data-reveal style="--d:120">${story(f)}</div>
        </div>
      </article>`).join('')}</div>`,
    init(el) {
      const ease = (u) => 1 - Math.pow(1 - u, 3);
      const offs = [...el.querySelectorAll('.f3-item')].map((item) => {
        const sc = item.querySelector('.f3-scene');
        const lap = sc.querySelector('.l3d'), tab = sc.querySelector('.d-tab'), ph = sc.querySelector('.d-ph');
        if (reduced) { lap.style.setProperty('--lid', '9deg'); sc.classList.add('set'); return null; }
        return progress(sc, (p) => {
          const lid = ease(map(p, 0.08, 0.42));
          lap.style.setProperty('--lid', (-88 + lid * 97) + 'deg');
          const out = ease(map(p, 0.3, 0.55));
          tab.style.transform = `translateX(${(1 - out) * 34}%)`;
          ph.style.transform = `translateX(${(1 - out) * -60}%)`;
          tab.style.opacity = ph.style.opacity = clamp(out * 1.6);
          sc.classList.toggle('set', out > 0.95);
        });
      });
      return [...offs, ...phoneCycle(el)];
    }
  };

  // F4 — 3D coverflow of large browser frames; drag, arrows or keys
  const feat4 = {
    html: () => `<div class="wrap">${featHead()}</div>
      <div class="f4-flow" tabindex="0" aria-roledescription="carousel" aria-label="المشاريع المختارة">
        ${S.featured.map((f, i) => `<div class="f4-item" data-i="${i}">${P.browser(f.image, 'alzubair.dev/' + f.slug)}<div class="f4-ph fcyc">${P.phone(P.featuredPhone(f))}</div></div>`).join('')}
      </div>
      <div class="wrap f4-ctrl"><button class="icon-btn f4-prev" aria-label="السابق">${icon('arr')}</button><div class="f4-dots">${S.featured.map((f, i) => `<button aria-label="${f.name}" data-i="${i}"></button>`).join('')}</div><button class="icon-btn f4-next" aria-label="التالي">${icon('arr')}</button></div>
      <div class="wrap f4-info"><div class="f4-swap"></div></div>`,
    init(el) {
      const items = [...el.querySelectorAll('.f4-item')], dots = [...el.querySelectorAll('.f4-dots button')];
      const flow = el.querySelector('.f4-flow'), swap = el.querySelector('.f4-swap');
      let a = 0, drag = null, dx = 0;
      const n = items.length;
      const lay = () => {
        const w = flow.offsetWidth;
        items.forEach((it, i) => {
          let o = i - a;
          if (o > n / 2) o -= n;
          if (o < -n / 2) o += n;
          o += dx;
          const ao = Math.abs(o);
          // RTL: the next project sits on the left
          it.style.transform = `translateX(${-o * Math.min(w * 0.36, 520)}px) perspective(1400px) rotateY(${clamp(o, -1.4, 1.4) * 38}deg) scale(${1 - Math.min(ao, 1.5) * 0.2})`;
          it.style.zIndex = 10 - Math.round(ao * 3);
          it.style.opacity = clamp(1.6 - ao * 0.6);
          it.classList.toggle('on', Math.round(o) === 0);
        });
        dots.forEach((d, i) => d.setAttribute('aria-current', i === a));
      };
      const info = () => {
        const f = S.featured[a];
        swap.classList.add('out');
        setTimeout(() => { swap.innerHTML = `<div class="f1-meta"><span class="chip">${f.kind}</span><h3 class="h3">${f.name}<br>${f.line}</h3></div>${story(f)}<div class="f1-cta">${caseLink(f)}</div>`; swap.classList.remove('out'); }, reduced ? 0 : 260);
      };
      const go = (i) => { a = (i + n) % n; dx = 0; lay(); info(); };
      el.querySelector('.f4-prev').addEventListener('click', () => go(a - 1));
      el.querySelector('.f4-next').addEventListener('click', () => go(a + 1));
      dots.forEach((d, i) => d.addEventListener('click', () => go(i)));
      items.forEach((it, i) => it.addEventListener('click', () => { if (i !== a) go(i); }));
      flow.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') go(a + 1); if (e.key === 'ArrowRight') go(a - 1); });
      flow.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, t: performance.now(), id: e.pointerId, cap: false }; });
      flow.addEventListener('pointermove', (e) => {
        if (!drag) return;
        if (!drag.cap && Math.abs(e.clientX - drag.x) > 6) { drag.cap = true; flow.setPointerCapture(drag.id); flow.classList.add('drag'); }
        if (drag.cap) { dx = (e.clientX - drag.x) / Math.min(flow.offsetWidth * 0.36, 520); lay(); }
      });
      const up = (e) => {
        if (!drag) return;
        const v = (e.clientX - drag.x) / (performance.now() - drag.t);
        flow.classList.remove('drag');
        const moved = dx, wasDrag = drag.cap;
        drag = null;
        if (!wasDrag) return;
        if (Math.abs(moved) > 0.25 || Math.abs(v) > 0.4) go(a + (moved > 0 ? 1 : -1)); else { dx = 0; lay(); }
      };
      flow.addEventListener('pointerup', up); flow.addEventListener('pointercancel', up);
      const ro = new ResizeObserver(lay); ro.observe(flow);
      go(0);
      return [() => ro.disconnect(), ...phoneCycle(el)];
    }
  };

  H.featured = { 1: feat1, 2: feat2, 3: feat3, 4: feat4 };
})();
