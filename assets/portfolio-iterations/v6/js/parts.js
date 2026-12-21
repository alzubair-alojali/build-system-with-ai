/* Portfolio v6 — shared parts: devices, project card, product phones, service scenes. */
(() => {
  const { icon, S } = window.V6;
  const A = 'assets/';

  /* ---------- live: toggles .live while an element is on screen (CSS scenes run only then) ---------- */
  const live = (el, threshold = 0.2) => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('live', e.isIntersecting)), { threshold });
    io.observe(el);
    return () => io.disconnect();
  };

  /* ---------- cycle: step through states while visible (data-step on el) ---------- */
  const cycle = (el, count, ms, onStep) => {
    let step = -1, acc = ms;
    const set = (s) => { step = s; el.dataset.step = s; onStep && onStep(s); };
    const stop = V6.loop(el, (t, dt) => {
      if (el.dataset.hold) return;
      acc += dt;
      const len = Array.isArray(ms) ? ms[Math.max(0, step)] : ms;
      if (acc >= len) { acc = 0; set((step + 1) % count); }
    });
    if (V6.reduced) set(count - 1); else set(0);
    return { stop, set: (s, hold) => { acc = 0; if (hold) el.dataset.hold = 1; else delete el.dataset.hold; set(s); } };
  };

  /* ---------- devices ---------- */
  const browser = (img, url = 'alzubair.dev', cls = '') => `
    <div class="browser ${cls}"><div class="b-bar"><i></i><i></i><i></i><span class="b-url">${icon('shield')}<bdi>${url}</bdi></span></div>
    <div class="b-screen"><img src="${A + img}" alt="" loading="lazy" decoding="async"></div></div>`;
  const laptop = (img, cls = '') => `
    <div class="laptop ${cls}"><div class="lt-lid"><div class="lt-screen"><img src="${A + img}" alt="" loading="lazy" decoding="async"></div></div><div class="lt-base"><i></i></div></div>`;
  // 3D laptop: lid (screen + aluminium back), keyboard deck and front edge in real CSS 3D.
  // Closed until .open is added (or --lid is set inline for scroll-driven lids)
  const laptop3d = (img, cls = '') => `
    <div class="l3d ${cls}">
      <i class="l3d-shadow"></i>
      <div class="l3d-scene">
        <div class="l3d-deck"><i class="l3d-grille g-l"></i><i class="l3d-keys"></i><i class="l3d-grille g-r"></i><i class="l3d-pad"></i></div>
        <div class="l3d-front"><i></i></div>
        <div class="l3d-lid">
          <div class="l3d-face l3d-display"><span class="l3d-cam"></span><div class="l3d-screen"><img src="${A + img}" alt="" loading="lazy" decoding="async"></div></div>
          <div class="l3d-face l3d-back"><span>az</span></div>
        </div>
      </div>
    </div>`;
  const tablet = (img, cls = '') => `
    <div class="tablet ${cls}"><div class="tb-screen"><img src="${A + img}" alt="" loading="lazy" decoding="async"></div></div>`;
  const phone = (inner, cls = '') => `
    <div class="phone ${cls}"><div class="ph-screen">${inner}<span class="ph-island"></span></div></div>`;

  /* ---------- unified project card (used by every gallery + projects page) ---------- */
  const projectCard = (p, i = 0, extra = '') => `
    <article class="pcard ${extra}" data-cat="${p.category}" style="--i:${i}">
      <a class="pcard-link" href="project.html?slug=${p.slug}" aria-label="${p.title}، اقرأ القصة"></a>
      <div class="pcard-media">
        <div class="pc-glow"></div>
        ${extra.includes('dev') ? `<div class="pc-l3d">${laptop3d(p.image)}</div>` : `<div class="pc-frame"><div class="b-bar"><i></i><i></i><i></i></div><div class="pc-shot"><img src="${A + p.image}" alt="" loading="lazy" decoding="async"></div></div>`}
      </div>
      <div class="pcard-body">
        <div class="pc-meta"><span>${p.tag}</span><span class="latin">${p.year}</span></div>
        <h3 class="pc-title">${p.title}</h3>
        <p class="pc-line">${p.line}</p>
        <span class="pc-go">القصة كاملة ${icon('arr')}</span>
      </div>
    </article>`;
  const cardHover = (scope) => {
    scope.querySelectorAll('.pcard').forEach((c) => {
      c.addEventListener('pointermove', (e) => {
        const r = c.getBoundingClientRect();
        c.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%');
        c.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%');
      });
    });
  };

  // laptop cards: lids open as each card arrives, and the laptop turns toward the cursor
  const devCards = (scope) => [...scope.querySelectorAll('.pcard.dev')].map((c, i) => {
    const lap = c.querySelector('.l3d'), media = c.querySelector('.pcard-media');
    c.addEventListener('pointermove', (e) => {
      const r = media.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      lap.style.setProperty('--ty', (x * 22) + 'deg'); lap.style.setProperty('--tx', (y * 6) + 'deg');
    });
    c.addEventListener('pointerleave', () => { lap.style.setProperty('--ty', '0deg'); lap.style.setProperty('--tx', '0deg'); });
    if (V6.reduced) { lap.classList.add('open'); return null; }
    return V6.onEnter(c, () => setTimeout(() => lap.classList.add('open'), 160 + (i % 3) * 140), { threshold: 0.35 });
  });

  /* ---------- product phones (illustrative) ---------- */
  const hajzliApp = () => `
    <div class="app app-hajzli">
      <div class="scr scr-0">
        <div class="app-top"><span class="app-av">ص</span><div><b>صالون مثال</b><small>اختر يوم ووقت</small></div></div>
        <div class="days">${['السبت 18', 'الأحد 19', 'الإثنين 20', 'الثلاثاء 21'].map((d, i) => `<span class="${i === 2 ? 'on' : ''}"><small>${d.split(' ')[0]}</small><b>${d.split(' ')[1]}</b></span>`).join('')}</div>
        <div class="slots">${['9:00', '9:30', '10:00', '10:30', '11:00', '11:30', '12:00', '1:00', '1:30'].map((t, i) => `<span class="${[1, 4, 7].includes(i) ? 'taken' : ''} ${i === 3 ? 'pick' : ''}">${t}</span>`).join('')}</div>
        <span class="tap"></span>
        <div class="app-cta">تأكيد الحجز</div>
      </div>
      <div class="scr scr-1">
        <div class="done-ring">${icon('check')}</div>
        <b>تم الحجز</b><small>الإثنين 20 الساعة 10:30</small>
        <div class="ticket"><span>قص وتصفيف</span><span>45 دقيقة</span></div>
        <small class="remind">${icon('bell')} نذكّرك قبل الموعد بساعة</small>
      </div>
      <div class="scr scr-2">
        <div class="note">${icon('bell')}<div><b>حجز جديد</b><small>سارة قص وتصفيف الساعة 10:30</small></div></div>
        <div class="app-top plain"><div><b>يوم الإثنين</b><small>6 مواعيد</small></div></div>
        <div class="tl">${[['9:30', 'هدى'], ['10:30', 'سارة', 1], ['11:00', 'مريم'], ['1:00', 'نور']].map(([t, n, nw]) => `<div class="tl-i ${nw ? 'new' : ''}"><span>${t}</span><b>${n}</b></div>`).join('')}</div>
      </div>
    </div>`;
  const makhzouniApp = () => `
    <div class="app app-makh">
      <div class="scr scr-0">
        <div class="app-top"><span class="app-av">${icon('box')}</span><div><b>محل مثال</b><small>المخزن الرئيسي</small></div></div>
        <div class="items">${[['سكر 50 كجم', 18, 'big'], ['زيت 5 لتر', 42], ['أرز 25 كجم', 27], ['طماطم معلبة', 64]].map(([n, q, b]) => `<div class="it ${b || ''}"><span class="it-ic">${icon('box')}</span><b>${n}</b><span class="q">${q}</span></div>`).join('')}</div>
        <span class="tap"></span>
        <div class="app-cta">${icon('scan')} تسجيل بيع</div>
      </div>
      <div class="scr scr-1">
        <small>سكر 50 كجم</small>
        <div class="count"><span class="cnum" data-count>18</span><small>كيس متبقي</small></div>
        <div class="mk-bar"><i></i></div>
        <div class="sales">${[40, 62, 48, 76, 58, 88, 70].map((h) => `<i style="--h:${h}%"></i>`).join('')}</div>
        <small class="muted">مبيعات الأسبوع</small>
      </div>
      <div class="scr scr-2">
        <div class="alert">${icon('bell')}<div><b>السكر قرب يخلص</b><small>باقي 5 أكياس فقط</small></div></div>
        <div class="order"><b>قائمة الطلب</b>${[['سكر 50 كجم', '+ 30'], ['زيت 5 لتر', '+ 12']].map(([n, q]) => `<div><span>${n}</span><b>${q}</b></div>`).join('')}<span class="app-cta sm">أرسل للمورّد</span></div>
      </div>
    </div>`;
  const productApp = (id) => (id === 'hajzli' ? hajzliApp() : makhzouniApp());
  // The stock number counts down on step 1
  const productStep = (scope, id, s) => {
    if (id !== 'makhzouni') return;
    const n = scope.querySelector('[data-count]');
    if (!n) return;
    if (s === 1) {
      let v = 18; n.textContent = v;
      clearInterval(n.__t);
      if (V6.reduced) { n.textContent = 5; return; }
      n.__t = setInterval(() => { v -= 1; n.textContent = v; if (v <= 5) clearInterval(n.__t); }, 150);
    } else if (s === 0) { clearInterval(n.__t); n.textContent = 18; }
  };

  /* ---------- featured phone (illustrative conversation of the system) ---------- */
  const featuredPhone = (f) => `
    <div class="fchat">
      <div class="fchat-top"><span class="app-av">${f.latin[0]}</span><div><b>${f.name}</b><small>عرض توضيحي</small></div></div>
      ${f.phone.map((m, i) => `<div class="fmsg m${i}"><small>${m.who}</small><span>${m.text}</span></div>`).join('')}
      <div class="fdone">${icon('check')}<span>${f.phone[2].text}</span></div>
      <div class="finput"><span>اكتب رسالة…</span><i>${icon('arr')}</i></div>
    </div>`;

  /* ---------- service scenes (CSS-timed loops, run only while .live) ---------- */
  const serviceArt = (id) => ({
    website: `<div class="art art-web" aria-hidden="true">
        <div class="aw-win"><div class="b-bar"><i></i><i></i><i></i></div>
          <div class="aw-page"><div class="aw-nav"><i></i><i></i><i></i><b></b></div>
            <div class="aw-hero"><i class="l1"></i><i class="l2"></i><span class="aw-btn">تواصل معنا</span></div>
            <div class="aw-cards"><i></i><i></i><i></i></div></div></div>
        <span class="cursor">${icon('arr')}</span><span class="aw-badge">${icon('check')} جاهز للجوال</span></div>`,
    store: `<div class="art art-store" aria-hidden="true">
        <div class="as-card"><div class="as-img">${icon('box')}</div><b>منتج مثال</b><small>45 د.ل</small><span class="as-add">أضف للسلة</span></div>
        <span class="as-fly"></span>
        <div class="as-cart">${icon('cart')}<b class="as-badge">1</b></div>
        <div class="as-order">${icon('bell')}<div><b>طلب جديد #1042</b><small>العنوان والكمية كاملة</small></div></div>
        <span class="cursor">${icon('arr')}</span></div>`,
    system: `<div class="art art-sys" aria-hidden="true">
        <svg viewBox="0 0 320 220" class="as-lines"><path d="M160 110 60 50"/><path d="M160 110 262 50"/><path d="M160 110 160 192"/>
          <circle r="4" class="pk pk1"><animateMotion dur="2.4s" repeatCount="indefinite" path="M60 50 160 110"/></circle>
          <circle r="4" class="pk pk2"><animateMotion dur="2.4s" begin=".8s" repeatCount="indefinite" path="M160 110 262 50"/></circle>
          <circle r="4" class="pk pk3"><animateMotion dur="2.4s" begin="1.6s" repeatCount="indefinite" path="M160 110 160 192"/></circle></svg>
        <div class="sn sn-hub">${icon('layers')}<small>منظومتك</small></div>
        <div class="sn sn-a">${icon('box')}<small>المخزن</small></div>
        <div class="sn sn-b">${icon('cart')}<small>المبيعات</small></div>
        <div class="sn sn-c"><span class="bars"><i></i><i></i><i></i><i></i></span><small>التقارير</small></div></div>`,
    automation: `<div class="art art-ai" aria-hidden="true">
        <div class="ai-msg"><small>زبون من واتساب</small><span>نبي 3 كراتين توصيل للحدائق</span></div>
        <div class="ai-chip">${icon('spark')}<span>يفهم الطلب</span><i></i></div>
        <div class="ai-card"><div><small>المنتج</small><b>كرتونة × 3</b></div><div><small>العنوان</small><b>الحدائق بنغازي</b></div><div><small>الحالة</small><b class="ai-wait">بانتظار موافقتك</b><b class="ai-ok">${icon('check')} تمت الموافقة</b></div></div>
        <span class="ai-approve">${icon('user')} موافقة</span>
        <span class="cursor">${icon('arr')}</span></div>`
  }[id]);

  window.P = { live, cycle, browser, laptop, laptop3d, devCards, tablet, phone, projectCard, cardHover, productApp, productStep, featuredPhone, serviceArt };
})();
