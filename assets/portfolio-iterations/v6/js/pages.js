/* Portfolio v6 — inner pages: projects · project · prompts · prompt · tools */
(() => {
  const { S, icon, wa, eyebrow, markSVG, progress, map, clamp, reduced, esc } = window.V6;
  const P = window.P;
  const A = 'assets/';
  const page = document.body.dataset.page;
  const main = document.getElementById('main');
  const q = new URLSearchParams(location.search);
  const keepMix = (h) => { const m = q.get('mix'); return m ? h + (h.includes('?') ? '&' : '?') + 'mix=' + m : h; };

  V6.boot();

  const pageHead = (n, label, title, lead, extra = '') => `
    <header class="pg-head wrap">
      ${eyebrow(n, label)}
      <h1 class="display split">${title}</h1>
      <p class="lead" data-reveal style="--d:250">${lead}</p>${extra}
    </header>`;
  const sampleNote = `<span class="chip rv-only sample-chip" data-reveal>${icon('pen')} محتوى تجريبي — يتبدل بالمحتوى الحقيقي</span>`;
  const mountCta = () => {
    const sec = document.createElement('section');
    sec.dataset.sec = 'cta'; sec.id = 'contact';
    main.append(sec);
    V6.mount('cta', sec, HOME.cta, { base: 'sec' });
  };
  const copyBtn = (btn, text) => btn.addEventListener('click', async (e) => {
    e.preventDefault(); e.stopPropagation();
    try { await navigator.clipboard.writeText(text); } catch { /* clipboard blocked: still show state */ }
    btn.classList.add('copied');
    clearTimeout(btn.__t); btn.__t = setTimeout(() => btn.classList.remove('copied'), 1800);
  });
  const copyInner = (label = 'انسخ') => `<span class="cp-a">${icon('copy')}<span>${label}</span></span><span class="cp-b">${icon('check')}<span>تم النسخ</span></span>`;

  /* ---------------- projects ---------------- */
  if (page === 'projects') {
    const all = [
      ...S.featured.map((f) => ({ slug: f.slug, title: f.name, image: f.image, category: 'system', tag: f.kind, line: f.line, year: 'مميز', featured: true })),
      ...S.projects
    ];
    main.innerHTML = `
      ${pageHead('—', 'كل الشغل', `مشاريع بنيتها <br><span class="mark">لناس حقيقيين${markSVG}</span>`, 'متاجر، منظومات، ومنصات. كل واحد بدأ بمشكلة عند عميل، وانتهى بشي يشتغل كل يوم',
        `<ul class="pg-stats" data-reveal style="--d:380"><li><b class="latin">${all.length}</b><span>مشاريع</span></li><li><b class="latin">${S.featured.length}</b><span>قصص كاملة</span></li><li><b class="latin">${S.products.length}</b><span>منتجات خاصة</span></li></ul>`)}
      <section class="sec wrap pj-feat">
        ${S.featured.map((f, i) => `
        <a class="pj-row" href="${keepMix('project.html?slug=' + f.slug)}" data-reveal>
          <span class="pj-n latin">0${i + 1}</span>
          <div class="pj-txt"><span class="chip">${f.client}</span><h2 class="h2">${f.name}</h2><p class="muted">${f.line}</p><span class="pc-go">القصة كاملة ${icon('arr')}</span></div>
          <div class="pj-shot">${P.browser(f.image, 'alzubair.dev/' + f.slug)}</div>
        </a>`).join('')}
      </section>
      <section class="sec wrap pj-all">
        <div class="pj-tools" data-reveal>
          <div class="seg" role="group" aria-label="تصفية"><button aria-pressed="true" data-f="all">الكل</button><button aria-pressed="false" data-f="store">متاجر</button><button aria-pressed="false" data-f="system">منظومات</button><span class="seg-pill"></span></div>
          <label class="search">${icon('search')}<input type="search" placeholder="دوّر على مشروع" aria-label="دوّر على مشروع"></label>
        </div>
        <div class="g-grid pj-grid">${all.map((p, i) => P.projectCard(p, i, 'dev')).join('')}</div>
        <p class="pj-empty muted" hidden>ما فيه مشروع بهالاسم. جرّب كلمة ثانية</p>
      </section>`;
    const grid = main.querySelector('.pj-grid');
    grid.querySelectorAll('.pcard').forEach((c, i) => { c.setAttribute('data-reveal', ''); c.style.setProperty('--d', (i % 3) * 100); c.querySelector('.pcard-link').href = keepMix(c.querySelector('.pcard-link').getAttribute('href')); });
    P.cardHover(grid); P.devCards(grid);
    const seg = main.querySelector('.pj-tools .seg'), pill = seg.querySelector('.seg-pill');
    const btns = [...seg.querySelectorAll('button')];
    const input = main.querySelector('.search input');
    let f = 'all';
    const movePill = () => { const b = btns.find((x) => x.getAttribute('aria-pressed') === 'true'); pill.style.width = b.offsetWidth + 'px'; pill.style.left = '4px'; pill.style.transform = `translateX(${b.offsetLeft - 4}px)`; };
    const apply = () => {
      const term = input.value.trim().toLowerCase();
      let n = 0;
      grid.querySelectorAll('.pcard').forEach((c) => {
        const ok = (f === 'all' || c.dataset.cat === f) && (!term || c.textContent.toLowerCase().includes(term));
        if (ok && c.hidden && !reduced) c.animate([{ opacity: 0, transform: 'scale(.96)' }, { opacity: 1, transform: 'none' }], { duration: 450, easing: 'cubic-bezier(.23,1,.32,1)' });
        c.hidden = !ok; if (ok) n++;
      });
      main.querySelector('.pj-empty').hidden = n > 0;
    };
    btns.forEach((b) => b.addEventListener('click', () => { btns.forEach((x) => x.setAttribute('aria-pressed', x === b)); f = b.dataset.f; movePill(); apply(); }));
    input.addEventListener('input', apply);
    requestAnimationFrame(movePill); addEventListener('resize', movePill);
    mountCta();
  }

  /* ---------------- single project ---------------- */
  if (page === 'project') {
    const slug = q.get('slug') || S.featured[0].slug;
    const f = S.featured.find((x) => x.slug === slug);
    const p = f ? null : S.projects.find((x) => x.slug === slug) || S.projects[0];
    const list = [...S.featured.map((x) => ({ slug: x.slug, title: x.name, image: x.image })), ...S.projects.map((x) => ({ slug: x.slug, title: x.title, image: x.image }))];
    const idx = list.findIndex((x) => x.slug === slug);
    const next = list[(idx + 1) % list.length];
    const name = f ? f.name : p.title;
    document.title = `${name} — الزبير الاوجلي`;
    main.innerHTML = `
      <header class="cs-head wrap">
        <a class="link cs-back" href="${keepMix('projects.html')}">${icon('arr', 'flip')} كل المشاريع</a>
        <span class="chip" data-reveal>${f ? f.client : p.tag}</span>
        <h1 class="display split">${name}</h1>
        <p class="lead" data-reveal style="--d:200">${f ? f.line : p.line}</p>
        <dl class="cs-meta" data-reveal style="--d:320">
          <div><dt>العميل</dt><dd>${f ? f.client : '—'}</dd></div>
          <div><dt>النوع</dt><dd>${f ? f.kind : p.tag}</dd></div>
          <div><dt>دوري</dt><dd>التصميم والبرمجة والإطلاق</dd></div>
        </dl>
      </header>
      <section class="cs-stage wide">
        <div class="cs-disc"></div>
        <div class="cs-tilt">${P.laptop(f ? f.image : p.image)}</div>
        ${f ? `<div class="cs-phone fcyc">${P.phone(P.featuredPhone(f))}</div>` : ''}
      </section>
      ${f ? `
      <section class="sec wrap cs-story">
        ${[['01', 'المشكلة', f.problem], ['02', 'اللي بنيته', f.built], ['03', 'إيش تغيّر', f.changed]].map(([n, k, t]) => `
          <article class="cs-block"><div class="cs-side"><span class="latin">${n}</span><small>${k}</small></div><p class="cs-text" data-reveal>${t}</p></article>`).join('')}
        <ul class="cs-tags" data-reveal>${f.tags.map((t) => `<li>${icon('check')}${t}</li>`).join('')}</ul>
      </section>
      <section class="sec wide cs-gallery">
        <div class="cs-g1" data-reveal="clip" style="--clip-r:20px">${P.browser(f.image, 'alzubair.dev/' + f.slug)}</div>
        <div class="cs-g2" data-reveal="clip" style="--clip-r:28px;--d:150">${P.tablet(f.tablet)}</div>
      </section>` : `
      <section class="sec wrap cs-story">
        <article class="cs-block"><div class="cs-side"><span class="latin">01</span><small>عن المشروع</small></div><p class="cs-text" data-reveal>${p.line}<br>القصة الكاملة لهالمشروع تنضاف قريباً مع الشاشات والتفاصيل</p></article>
      </section>`}
      <section class="sec wrap cs-next">
        <a class="cs-next-card" href="${keepMix('project.html?slug=' + next.slug)}">
          <small>المشروع الجاي</small><b class="h2">${next.title}</b><span class="pc-go">افتحه ${icon('arr')}</span>
          <div class="cs-next-img"><img src="${A + next.image}" alt="" loading="lazy"></div>
        </a>
      </section>`;
    const tilt = main.querySelector('.cs-tilt');
    progress(main.querySelector('.cs-stage'), (pr) => {
      const e = map(pr, 0, 0.45);
      tilt.style.transform = `perspective(1600px) rotateX(${(1 - e) * 20}deg) scale(${0.92 + e * 0.08})`;
    });
    main.querySelectorAll('.fcyc').forEach((c) => P.cycle(c, 4, [1300, 1500, 1500, 2600]));
    main.querySelectorAll('.cs-block').forEach((b) => V6.onEnter(b, () => b.classList.add('on'), { threshold: 0.6 }));
    mountCta();
  }

  /* ---------------- prompts ---------------- */
  const hl = (t) => esc(t).replace(/\[([^\]]+)\]/g, '<mark class="ph">[$1]</mark>');
  if (page === 'prompts') {
    const cats = ['الكل', ...new Set(S.prompts.map((x) => x.cat))];
    main.innerHTML = `
      ${pageHead('—', 'للمتابعين', `برومبتات جاهزة <br><span class="mark">كل وحدة برقمها${markSVG}</span>`, 'شفت رقم في الفيديو؟ اكتبه هنا وتوصل للبرومبت مباشرة. انسخه كما هو، أو عدّل اللي بين القوسين', sampleNote)}
      <section class="wrap pr-find" data-reveal>
        <label class="numbox"><span class="latin">#</span><input inputmode="numeric" pattern="[0-9]*" maxlength="4" placeholder="27" aria-label="رقم البرومبت"><button class="btn btn-primary" type="button">افتح ${icon('arr', 'arr')}</button></label>
        <div class="num-hint muted small">اكتب الرقم واضغط Enter</div>
        <div class="num-peek" hidden></div>
      </section>
      <section class="sec wrap pr-list">
        <div class="pj-tools" data-reveal>
          <div class="chips">${cats.map((c, i) => `<button class="chip-btn" aria-pressed="${i === 0}">${c}</button>`).join('')}</div>
          <label class="search">${icon('search')}<input type="search" placeholder="دوّر في البرومبتات" aria-label="دوّر في البرومبتات"></label>
        </div>
        <div class="pr-grid">${S.prompts.map((x, i) => `
          <article class="prc card" data-cat="${x.cat}" data-reveal style="--d:${(i % 3) * 90}">
            <a class="pcard-link" href="${keepMix('prompt.html?n=' + x.n)}" aria-label="برومبت ${x.n}: ${x.title}"></a>
            <div class="prc-top"><span class="prc-n latin">#${x.n}</span><span class="prc-badges">${x.video ? `<span title="عليه فيديو">${icon('video')}</span>` : ''}<span class="lang">${x.lang === 'en' ? 'EN' : 'ع'}</span></span></div>
            <h3 class="h4">${x.title}</h3>
            <p class="muted small">${x.explain}</p>
            <pre class="prc-peek" dir="${x.lang === 'en' ? 'ltr' : 'rtl'}">${esc(x.text.slice(0, 120))}…</pre>
            <div class="prc-foot"><span class="chip">${x.cat}</span><button class="cp-btn" type="button" aria-label="انسخ برومبت ${x.n}">${copyInner()}</button></div>
          </article>`).join('')}</div>
        <p class="pj-empty muted" hidden>ما لقيت شي. جرّب كلمة ثانية</p>
      </section>
      <section class="wrap pr-me" data-reveal>${aboutStrip()}</section>`;
    main.querySelectorAll('.prc').forEach((c) => { const x = S.prompts.find((y) => '#' + y.n === c.querySelector('.prc-n').textContent); copyBtn(c.querySelector('.cp-btn'), x.text); });
    const numIn = main.querySelector('.numbox input'), peek = main.querySelector('.num-peek');
    const go = () => { const x = S.prompts.find((y) => String(y.n) === numIn.value.trim()); if (x) location.href = keepMix('prompt.html?n=' + x.n); else { numIn.parentElement.animate?.([{ transform: 'translateX(0)' }, { transform: 'translateX(-8px)' }, { transform: 'translateX(8px)' }, { transform: 'none' }], { duration: 300 }); } };
    numIn.addEventListener('input', () => {
      numIn.value = numIn.value.replace(/\D/g, '');
      const x = S.prompts.find((y) => String(y.n) === numIn.value);
      peek.hidden = !numIn.value;
      peek.innerHTML = x ? `<a href="${keepMix('prompt.html?n=' + x.n)}">${icon('check')}<b><span class="latin">#${x.n}</span> ${x.title}</b><span class="muted">${x.explain}</span></a>` : `<span class="muted">${icon('search')} ما فيه برومبت بالرقم ${esc(numIn.value)} حالياً</span>`;
    });
    numIn.addEventListener('keydown', (e) => { if (e.key === 'Enter') go(); });
    main.querySelector('.numbox .btn').addEventListener('click', go);
    // filter + search
    let cat = 'الكل';
    const input = main.querySelector('.pr-list .search input');
    const apply = () => {
      const t = input.value.trim().toLowerCase(); let n = 0;
      main.querySelectorAll('.prc').forEach((c) => { const ok = (cat === 'الكل' || c.dataset.cat === cat) && (!t || c.textContent.toLowerCase().includes(t)); c.hidden = !ok; if (ok) n++; });
      main.querySelector('.pr-list .pj-empty').hidden = n > 0;
    };
    main.querySelectorAll('.chip-btn').forEach((b) => b.addEventListener('click', () => { main.querySelectorAll('.chip-btn').forEach((x) => x.setAttribute('aria-pressed', x === b)); cat = b.textContent; apply(); }));
    input.addEventListener('input', apply);
  }

  /* ---------------- single prompt ---------------- */
  if (page === 'prompt') {
    const n = parseInt(q.get('n') || '27', 10);
    const i = Math.max(0, S.prompts.findIndex((x) => x.n === n));
    const x = S.prompts[i];
    const prev = S.prompts[i + 1], next = S.prompts[i - 1];
    document.title = `برومبت #${x.n}: ${x.title} — الزبير`;
    main.innerHTML = `
      <section class="wrap pp">
        <a class="link cs-back" href="${keepMix('prompts.html')}">${icon('arr', 'flip')} كل البرومبتات</a>
        <header class="pp-head">
          <span class="pp-n" data-reveal>برومبت <b class="latin">${x.n}</b></span>
          <h1 class="pp-title split">${x.title}</h1>
          <p class="pp-lead" data-reveal style="--d:200">${x.explain}</p>
          <div class="pp-meta" data-reveal style="--d:300"><span class="chip">${x.cat}</span><span class="chip">${x.lang === 'en' ? 'بالإنجليزي' : 'بالعربي'}</span>${x.video ? `<a class="chip pp-vid" href="https://example.com/tiktok" target="_blank" rel="noopener">${icon('video')} شوف الفيديو</a>` : ''}${sampleNote}</div>
        </header>
        <div class="pp-box" data-reveal style="--d:200">
          <div class="pp-bar"><span>${icon('spark')} البرومبت</span><button class="btn btn-primary btn-sm cp-btn pp-copy" type="button">${copyInner('انسخ')}</button></div>
          <pre class="pp-text" dir="${x.lang === 'en' ? 'ltr' : 'rtl'}">${hl(x.text)}</pre>
        </div>
        <ol class="pp-how" data-reveal>
          <li><span class="latin">1</span><div><b>انسخه</b><small>من زر النسخ فوق</small></div></li>
          <li><span class="latin">2</span><div><b>الصقه</b><small>في ChatGPT أو Claude أو Gemini</small></div></li>
          <li><span class="latin">3</span><div><b>عدّل الأقواس</b><small>اللي بين [ ] حط فيه تفاصيلك</small></div></li>
        </ol>
        <nav class="pp-nav">
          ${prev ? `<a href="${keepMix('prompt.html?n=' + prev.n)}" class="pp-nav-a">${icon('arr', 'flip')}<span><small>السابق</small><b>${prev.title}</b></span></a>` : '<span></span>'}
          ${next ? `<a href="${keepMix('prompt.html?n=' + next.n)}" class="pp-nav-a end"><span><small>التالي</small><b>${next.title}</b></span>${icon('arr')}</a>` : '<span></span>'}
        </nav>
        ${aboutStrip()}
      </section>`;
    copyBtn(main.querySelector('.pp-copy'), x.text);
  }

  /* ---------------- tools ---------------- */
  if (page === 'tools') {
    const mine = S.tools.filter((t) => t.mine), other = S.tools.filter((t) => !t.mine);
    const toolCard = (t, i) => `
      <article class="tl-card card" data-reveal style="--d:${(i % 3) * 90}">
        <div class="tl-top"><span class="tl-ic">${icon(t.icon)}</span><span class="chip">${t.kind}</span></div>
        <h3 class="h3">${t.name}</h3><p class="muted">${t.line}</p>
        ${t.opinion ? `<blockquote class="tl-op"><img src="${A}portrait-mono.webp" alt=""><span>«${t.opinion}»</span></blockquote>` : ''}
        <span class="pc-go">${t.mine ? 'استخدمها' : 'زور الموقع'} ${icon(t.mine ? 'arr' : 'dia')}</span>
      </article>`;
    main.innerHTML = `
      ${pageHead('—', 'مجاناً', `أدوات صغيرة <br><span class="mark">تفيدك الحين${markSVG}</span>`, 'أدوات بنيتها بنفسي تستخدمها من المتصفح، وأدوات لغيري أستخدمها كل يوم ومعاها رأيي', sampleNote)}
      <section class="wrap tl-live" data-reveal="scale">
        <div class="tl-live-copy"><span class="chip">أداة مجانية</span><h2 class="h2">رابط واتساب جاهز</h2><p class="muted">اكتب رقمك ورسالة البداية، وخذ رابط ينفتح مباشرة في واتساب. حطه في البايو أو في إعلانك</p></div>
        <div class="tl-live-tool card">
          <label><span>الرقم مع رمز الدولة</span><input class="wa-num" inputmode="tel" placeholder="218911234567" dir="ltr"></label>
          <label><span>الرسالة</span><textarea class="wa-msg" rows="3">السلام عليكم، شفت إعلانكم ونبي نستفسر</textarea></label>
          <div class="wa-out"><code dir="ltr">wa.me/…</code><button class="cp-btn" type="button">${copyInner()}</button></div>
          <a class="btn btn-primary wa-test" target="_blank" rel="noopener">${icon('whatsapp')}<span>جرّب الرابط</span></a>
        </div>
      </section>
      <section class="sec wrap tl-sec">
        <div class="tl-switch" data-reveal><div class="seg" role="tablist"><button aria-pressed="true" data-t="mine">أدواتي <b class="latin">${mine.length}</b></button><button aria-pressed="false" data-t="other">أنصح بيها <b class="latin">${other.length}</b></button><span class="seg-pill"></span></div></div>
        <div class="tl-grid" data-t="mine">${mine.map(toolCard).join('')}</div>
        <div class="tl-grid" data-t="other" hidden>${other.map(toolCard).join('')}</div>
      </section>
      <section class="wrap pr-me" data-reveal>${aboutStrip()}</section>`;
    // live WhatsApp link builder (real, client-side only)
    const num = main.querySelector('.wa-num'), msg = main.querySelector('.wa-msg'), out = main.querySelector('.wa-out code'), test = main.querySelector('.wa-test');
    const cp = main.querySelector('.wa-out .cp-btn');
    let link = '';
    const upd = () => { const d = num.value.replace(/\D/g, ''); link = `https://wa.me/${d || '218…'}${msg.value ? '?text=' + encodeURIComponent(msg.value) : ''}`; out.textContent = link.replace('https://', ''); test.href = d ? link : '#'; test.toggleAttribute('aria-disabled', !d); };
    num.addEventListener('input', upd); msg.addEventListener('input', upd); upd();
    cp.addEventListener('click', async () => { try { await navigator.clipboard.writeText(link); } catch { /* blocked */ } cp.classList.add('copied'); setTimeout(() => cp.classList.remove('copied'), 1800); });
    // tabs
    const seg = main.querySelector('.tl-switch .seg'), pill = seg.querySelector('.seg-pill'), btns = [...seg.querySelectorAll('button')];
    const movePill = () => { const b = btns.find((x) => x.getAttribute('aria-pressed') === 'true'); pill.style.width = b.offsetWidth + 'px'; pill.style.left = '4px'; pill.style.transform = `translateX(${b.offsetLeft - 4}px)`; };
    btns.forEach((b) => b.addEventListener('click', () => {
      btns.forEach((x) => x.setAttribute('aria-pressed', x === b)); movePill();
      main.querySelectorAll('.tl-grid').forEach((g) => { g.hidden = g.dataset.t !== b.dataset.t; if (!g.hidden) g.querySelectorAll('.tl-card').forEach((c, i) => { c.classList.add('in'); !reduced && c.animate([{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }], { duration: 500, delay: i * 60, easing: 'cubic-bezier(.23,1,.32,1)', fill: 'backwards' }); }); });
    }));
    requestAnimationFrame(movePill); addEventListener('resize', movePill);
  }

  function aboutStrip() {
    return `<div class="me-strip card"><img src="${A}portrait-mono.webp" alt=""><div><b>أنا الزبير مطوّر من بنغازي</b><span class="muted">أبني مواقع ومتاجر ومنظومات للشركات. وأشارك هالأشياء مجاناً</span></div><a class="btn btn-ghost btn-sm" href="${keepMix('index.html#work')}"><span>شوف شغلي</span>${icon('arr', 'arr')}</a></div>`;
  }

  V6.reveal(document);
})();
