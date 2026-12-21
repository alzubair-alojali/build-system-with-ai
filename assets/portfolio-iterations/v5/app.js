(() => {
  'use strict';
  const data = window.portfolioData;
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
  const icon = name => `<svg class="icon" aria-hidden="true"><use href="#${name}"/></svg>`;
  const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
  const groupKeys = Object.keys(data.sections);
  const defaultState = () => Object.fromEntries([...groupKeys, 'type', 'theme', 'background'].map(key => [key, 1]));
  let state = defaultState();
  try {
    const saved = JSON.parse(localStorage.getItem('az-v5-mix') || '{}');
    const query = new URLSearchParams(location.search);
    const encoded = query.get('mix')?.split('.');
    Object.keys(state).forEach((key, index) => {
      const value = Number(encoded ? encoded[index] : saved[key]);
      if (Number.isInteger(value) && value >= 1 && value <= 4) state[key] = value;
    });
  } catch { /* A file preview may restrict browser storage. */ }
  let paused = reduced.matches;
  let manualMotion = false;
  let cleanPreview = false;
  let openTrigger = null;

  function optionsMarkup(group, names, panel = false) {
    return names.map((name, index) => `<button type="button" data-set="${group}" data-value="${index + 1}" aria-pressed="${state[group] === index + 1}" title="${name}">${panel ? `<span class="layout-sketch sketch-${index + 1}" aria-hidden="true"><i></i><i></i><i></i></span>` : `<span>${index + 1}</span>`}<b>${name}</b></button>`).join('');
  }
  document.querySelectorAll('.variant-mount').forEach(mount => {
    const group = mount.dataset.group;
    mount.innerHTML = `<div class="variant-nav" role="group" aria-label="تغيير ترتيب ${data.sections[group].title}">${optionsMarkup(group, data.sections[group].names)}</div>`;
  });
  document.getElementById('mixerGroups').innerHTML = groupKeys.map(group => `<section class="mixer-category"><div class="mixer-category-head"><h3>${data.sections[group].title}</h3>${data.sections[group].target ? `<a href="#${data.sections[group].target}" data-jump="${data.sections[group].target}" aria-label="انتقل إلى ${data.sections[group].title}">${icon('diagonal')}</a>` : ''}</div><div class="mixer-options" role="group" aria-label="خيارات ${data.sections[group].title}">${optionsMarkup(group, data.sections[group].names, true)}</div></section>`).join('');
  ['type', 'theme', 'background'].forEach(group => {
    const names = group === 'type' ? data.typeNames : group === 'theme' ? data.themes : data.backgrounds;
    document.getElementById(`${group}Options`).innerHTML = names.map((name, index) => `<button data-set="${group}" data-value="${index + 1}" aria-pressed="${state[group] === index + 1}">${group === 'type' ? `<span class="type-sample type-${index + 1}">أبني بمعنى.</span>` : `<span class="option-sample ${group}-sample sample-${index + 1}" aria-hidden="true"></span>`}<b>${name}</b></button>`).join('');
  });

  const heroObjects = [
    `<div class="orbit-label">${icon('chat')}<strong>رسالة، تصير طلب.</strong></div><div class="orbit-chat">نبي نطلب زيت زيتون</div><div class="orbit-result">${icon('check')}<span>جاهز للمراجعة</span></div>`,
    `<div class="orbit-label">${icon('globe')}<strong>واجهة تليق بشغلك.</strong></div><div class="orbit-mini-site"><span>مدار.</span><div><b>تفاصيل واضحة.<br> من أول زيارة.</b>${icon('diagonal')}</div></div>`,
    `<div class="orbit-label">${icon('layers')}<strong>كل شي مرتبط.</strong></div><div class="orbit-mini-flow"><span>المخزون</span><i></i><span>الطلب</span><i></i><span>${icon('check')}</span></div><p>خطوة تكمل اللي قبلها.</p>`,
    `<div class="orbit-label">${icon('code')}<strong>من الفكرة للإطلاق.</strong></div><div class="orbit-build"><i></i><i></i><i></i><span>${icon('check')} مشروع شغّال</span></div>`
  ];
  document.getElementById('heroObjects').innerHTML = heroObjects.map((content, index) => `<div class="hero-object object-${index + 1}" data-orbit="${index}" style="--order:${index}">${content}</div>`).join('');

  function productMarkup() {
    return `<article class="product-card booking-product"><div class="product-description"><div class="product-mark">${icon('calendar')}</div><h3>حجزلي.</h3><p>يومك مرتب، قبل ما يبدأ.<br> الزبون يحجز بنفسه، وأنت تشوف مواعيدك بوضوح.</p><span class="product-status">قيد الإطلاق</span><a class="text-link" href="https://wa.me/218911592831?text=نبي%20نعرف%20أكثر%20على%20حجزلي" target="_blank" rel="noopener">اسألني عن حجزلي ${icon('arrow')}</a></div><div class="product-demo booking-demo motion-scene"><div class="demo-header"><strong>موعدك الجاي</strong>${icon('calendar')}</div><p class="demo-disclaimer">عرض توضيحي — جرّب تختار وقت</p><div class="booking-days" aria-hidden="true"><span>الأحد<b>18</b></span><span>الإثنين<b>19</b></span><span class="selected">الثلاثاء<b>20</b></span><span>الأربعاء<b>21</b></span></div><div class="booking-times" role="group" aria-label="تجربة موعد حجزلي"><button data-booking="09:00" aria-pressed="false">09:00</button><button data-booking="10:30" aria-pressed="true">10:30</button><button data-booking="12:00" aria-pressed="false">12:00</button></div><div class="booking-confirm" aria-live="polite">${icon('check')}<span>الثلاثاء، 10:30</span></div><div class="booking-receipt" aria-hidden="true"><span>موعد جديد</span>${icon('check')}</div></div></article><article class="product-card stock-product"><div class="product-description"><div class="product-mark">${icon('box')}</div><h3>مخزوني.</h3><p>تعرف إيش عندك، وإيش ناقصك.<br> مخزون ومبيعات للمحلات الصغيرة، من جوالك.</p><span class="product-status">قيد الإطلاق</span><a class="text-link" href="https://wa.me/218911592831?text=نبي%20نعرف%20أكثر%20على%20مخزوني" target="_blank" rel="noopener">اسألني عن مخزوني ${icon('arrow')}</a></div><div class="product-demo stock-demo motion-scene"><div class="demo-header"><strong>المخزن الرئيسي</strong>${icon('box')}</div><p class="demo-disclaimer">عرض توضيحي — جرّب تسجّل بيع</p><div class="stock-demo-item"><span class="stock-box">${icon('box')}</span><div><strong>سكر 50 كجم</strong><span>الكمية المتوفرة</span></div><b id="stockNumber" aria-live="polite">18</b></div><div class="stock-shelves" aria-hidden="true">${Array.from({length:12}, (_,i)=>`<i style="--i:${i}"></i>`).join('')}</div><button id="sellButton" class="demo-action">تسجيل عملية بيع ${icon('arrow')}</button><p id="stockMessage" aria-live="polite">كل عملية، ومخزونك يتحدّث.</p></div></article>`;
  }
  document.getElementById('productGrid').innerHTML = productMarkup();

  function phoneMarkup(project) {
    return `<div class="device-phone"><div class="phone-island"></div><div class="phone-top"><span>9:41</span><i></i></div><div class="phone-app"><div class="phone-app-head">${icon(project.phases[0].icon)}<b>${project.id === 'nexus' ? 'تسجيلي' : project.id === 'fleet' ? 'حجوزاتي' : 'الشرشارة'}</b></div><div class="phone-views">${project.phases.map((phase,index)=>`<div class="phone-view phone-phase-${index}"><div class="phone-state">${icon(phase.icon)}<span>${phase.status}</span></div><h4>${phase.title}</h4><p>${phase.detail}</p><div class="phone-detail"><span>${index === 2 ? 'تمت المراجعة' : 'خطوة واضحة'}</span>${icon(index === 2 ? 'check' : 'arrow')}</div></div>`).join('')}</div><span class="phone-demo-label">واجهة توضيحية</span></div><div class="phone-home"></div></div>`;
  }
  document.getElementById('featuredProjects').innerHTML = data.featured.map((project,index)=>`<article class="feature-project" data-project="${project.id}"><header class="feature-heading"><div><h3>${project.name}</h3><p>${project.client} <span>·</span> ${project.description}</p></div><a class="circle-link" href="https://www.alzubair.dev/ar/work/${project.slug}" target="_blank" rel="noopener" aria-label="قصة ${project.name}">${icon('diagonal')}</a></header><div class="feature-stage motion-scene tone-${project.color}" data-phase="0"><div class="stage-ground" aria-hidden="true"></div><svg class="device-connections" viewBox="0 0 1000 520" preserveAspectRatio="none" aria-hidden="true"><path d="M90 270C160 80 390 60 500 180S850 450 940 235"/><path d="M140 390C340 505 780 490 870 170"/></svg><div class="device-bundle"><div class="device-tablet"><div class="tablet-camera"></div><img src="assets/${project.tablet}" alt="تفاصيل من منظومة ${project.name}" loading="lazy" width="1000" height="800"></div><div class="device-laptop"><div class="laptop-screen"><div class="laptop-camera"></div><img src="assets/${project.image}" alt="الواجهة الحقيقية لمشروع ${project.name}" loading="lazy" width="1280" height="800"></div><div class="laptop-keyboard"><i></i></div></div>${phoneMarkup(project)}</div><div class="project-signals">${project.phases.map((phase,i)=>`<div class="project-signal signal-${i}" data-signal="${i}">${icon(phase.icon)}<span>${phase.label}</span><i></i></div>`).join('')}</div><div class="transit-packet" aria-hidden="true">${icon('spark')}</div><div class="device-reflection" aria-hidden="true"></div></div><div class="feature-bottom"><div class="project-tags">${project.tags.map(tag=>`<span>${tag}</span>`).join('')}</div><div class="scene-controls" role="group" aria-label="مراحل ${project.name}">${project.phases.map((phase,i)=>`<button data-project-phase="${i}" data-project-id="${project.id}" aria-pressed="${i===0}" aria-label="${phase.label}"><span></span>${phase.label}</button>`).join('')}<button class="scene-replay" data-project-replay="${project.id}" aria-label="إعادة حركة ${project.name}">${icon('play')}</button></div></div></article>`).join('');

  document.getElementById('projectGrid').innerHTML = data.projects.map((project,index)=>`<a class="project-card" href="https://www.alzubair.dev/ar/work/${project.slug}" target="_blank" rel="noopener" data-category="${project.category}" style="--card-index:${index}"><div class="project-visual"><div class="project-browser"><span></span><span></span><span></span><i></i></div><img src="assets/${project.image}" alt="واجهة مشروع ${project.title}" loading="lazy" width="720" height="460"><div class="project-hover-label">شوف المشروع ${icon('diagonal')}</div></div><div class="project-card-copy"><div><h3><bdi>${project.title}</bdi></h3><p>${project.description}</p></div>${icon('diagonal')}</div><span class="project-kind">${project.tag}</span></a>`).join('');

  function serviceArtwork(service) {
    if (service.id === 'website') return `<div class="service-browser"><div class="browser-chrome"><b>مدار.</b><i></i><i></i><span>تواصل</span></div><div class="site-assembly"><div class="assembled-title">كل شي في مكانه.</div><div class="assembled-paragraph"><i></i><i></i></div><div class="assembled-action">احكي معنا ${icon('diagonal')}</div><div class="assembled-layout"><i></i><i></i><i></i></div></div></div><div class="service-token token-a">فكرة</div><div class="service-token token-b">واجهة</div><div class="service-token token-c">زيارة واضحة ${icon('check')}</div>`;
    if (service.id === 'store') return `<div class="shop-product">${icon('box')}<b>منتجك</b><span>اختيار واضح</span><i class="product-cart-trigger">${icon('plus')}</i></div><div class="shop-order"><div>${icon('cart')}<b>طلب جديد</b></div><div class="shop-order-line"><span>منتج × 2</span><i></i></div><div class="shop-order-line"><span>العنوان</span><i></i></div><strong>جاهز للتجهيز ${icon('check')}</strong></div><span class="flying-product">${icon('box')}</span>`;
    if (service.id === 'system') return `<svg class="system-connections" viewBox="0 0 500 300" preserveAspectRatio="none"><path d="M80 65 250 150 420 65M250 150v105M250 150 75 235M250 150l175 85"/></svg><div class="system-core">${icon('layers')}<b>منظومتك</b></div><div class="system-module module-a">${icon('box')}<span>المخزون</span></div><div class="system-module module-b">${icon('cart')}<span>المبيعات</span></div><div class="system-module module-c">${icon('calendar')}<span>الحجوزات</span></div><div class="system-module module-d">${icon('check')}<span>التقارير</span></div><i class="system-data-packet"></i>`;
    return `<div class="ai-inbox"><div>${icon('chat')}<span>رسالة جديدة</span></div><p>متوفر المنتج هذا؟</p></div><div class="ai-core">${icon('spark')}<span>يفهم ويرتّب</span></div><div class="ai-output"><div>${icon('check')}<span>رد من معلوماتك</span></div><p>متوفر، خلّيني نرتّب طلبك.</p></div><svg class="ai-connection" viewBox="0 0 500 300" preserveAspectRatio="none"><path d="M430 80C430 150 250 20 250 150S70 150 70 235"/></svg><span class="ai-human">والقرار في يدك ${icon('shield')}</span>`;
  }
  document.getElementById('serviceGrid').innerHTML = data.services.map((service,index)=>`<article class="service-item" data-service="${service.id}"><div class="service-copy"><h3>${service.title}</h3><p>${service.description}</p><div class="service-tags">${service.tags.map(t=>`<span>${t}</span>`).join('')}</div><a href="https://wa.me/218911592831?text=${encodeURIComponent('السلام عليكم، نبي نتكلم على '+service.title)}" class="text-link" target="_blank" rel="noopener">نناقش مشروعك ${icon('arrow')}</a></div><div class="service-visual motion-scene visual-${service.id}" aria-label="شرح توضيحي لخدمة ${service.title}"><span class="illustrative-label">تصوّر توضيحي</span>${serviceArtwork(service)}</div></article>`).join('');

  function processArtwork(index) {
    if (index === 0) return `<div class="brief-chat"><span>عندي فكرة...</span><div class="brief-wave">${Array.from({length:9},(_,i)=>`<i style="--i:${i}"></i>`).join('')}</div></div>`;
    if (index === 1) return `<div class="agreement-lines"><i></i><i></i><span>${icon('check')} كل التفاصيل واضحة</span></div>`;
    if (index === 2) return `<div class="build-window"><div><i></i><i></i></div><span></span><span></span><span></span></div>`;
    if (index === 3) return `<div class="launch-stage">${icon('globe')}<span>صار أونلاين.</span><i></i></div>`;
    return `<div class="care-stage">${icon('shield')}<span>معاك بعد الإطلاق.</span>${icon('check')}</div>`;
  }
  document.getElementById('processSteps').innerHTML = data.process.map((step,index)=>`<article class="process-step" data-step="${index}"><div class="step-top"><span class="step-number">${String(index+1).padStart(2,'0')}</span>${icon(step.icon)}</div><div class="step-art" aria-hidden="true">${processArtwork(index)}</div><div class="step-copy"><h3>${step.title}</h3><p>${step.description}</p></div><div class="step-checks">${step.labels.map(label=>`<span>${icon('check')}${label}</span>`).join('')}</div></article>`).join('');
  document.getElementById('socialLinks').innerHTML = data.social.map(social=>`<a href="${social.url}" target="_blank" rel="noopener" aria-label="${social.name}" title="${social.name}">${icon(social.icon)}<span>${social.name}</span>${icon('diagonal')}</a>`).join('');

  function syncControls() {
    document.querySelectorAll('[data-set]').forEach(button => button.setAttribute('aria-pressed', String(state[button.dataset.set] === Number(button.dataset.value))));
    document.querySelectorAll('[data-preset]').forEach(button => button.setAttribute('aria-pressed', String(Object.values(state).every(value => value === Number(button.dataset.preset)))));
  }
  function applyState() {
    groupKeys.forEach(group => {
      const target = data.sections[group].target;
      if (target) document.getElementById(target).dataset.variant = String(state[group]);
      else root.dataset[group] = String(state[group]);
    });
    ['type','theme','background'].forEach(key => { root.dataset[key] = String(state[key]); });
    document.querySelector('meta[name="theme-color"]').content = ['#f7f8f4','#191d1b','#f5f7fc','#f2ede4'][state.theme-1];
    syncControls();
    try { localStorage.setItem('az-v5-mix', JSON.stringify(state)); } catch {}
    const url = new URL(location.href);
    url.searchParams.set('mix',Object.values(state).join('.'));
    try { history.replaceState(null,'',url); } catch {}
  }
  applyState();

  function transitionChoice(group, value) {
    const target = data.sections[group]?.target;
    const element = target ? document.getElementById(target) : null;
    const cards = group === 'projects' ? [...document.querySelectorAll('.project-card:not([hidden])')] : [];
    const before = cards.map(card=>card.getBoundingClientRect());
    state[group] = value;
    applyState();
    if (!reduced.matches && element) {
      if (cards.length) cards.forEach((card,index)=>{
        const after = card.getBoundingClientRect();
        card.animate([{transform:`translate(${before[index].x-after.x}px,${before[index].y-after.y}px)`},{transform:'translate(0,0)'}],{duration:360,easing:'cubic-bezier(.16,1,.3,1)'});
      });
      else element.animate([{opacity:.6},{opacity:1}],{duration:220,easing:'ease-out'});
    }
    measureScenes();
    refreshAmbientColors();
    document.getElementById('globalStatus').textContent = `${data.sections[group]?.title || (group === 'type' ? 'الخط' : group === 'theme' ? 'اللون' : 'الخلفية')}: الخيار ${value}`;
  }

  const mixer = document.getElementById('mixer');
  function closeMixer() {
    mixer.hidden = true;
    document.querySelectorAll('.mixer-open').forEach(button=>button.setAttribute('aria-expanded','false'));
    openTrigger?.focus({preventScroll:true});
  }
  function openMixer(trigger) {
    mixer.hidden = false;
    openTrigger = trigger;
    document.querySelectorAll('.mixer-open').forEach(button=>button.setAttribute('aria-expanded','true'));
    document.getElementById('mixerClose').focus({preventScroll:true});
    if (!reduced.matches) mixer.animate([{opacity:0,transform:'translateX(-18px)'},{opacity:1,transform:'translateX(0)'}],{duration:220,easing:'cubic-bezier(.16,1,.3,1)'});
  }
  document.querySelectorAll('.mixer-open').forEach(button=>button.addEventListener('click',()=>mixer.hidden?openMixer(button):closeMixer()));
  document.getElementById('mixerClose').addEventListener('click',closeMixer);
  document.addEventListener('click',event=>{
    const option=event.target.closest('[data-set]');
    if (option) transitionChoice(option.dataset.set,Number(option.dataset.value));
    const preset=event.target.closest('[data-preset]');
    if (preset) {
      const value=Number(preset.dataset.preset);
      Object.keys(state).forEach(key=>{state[key]=value;});
      applyState(); measureScenes(); refreshAmbientColors();
      document.getElementById('globalStatus').textContent = `تم تطبيق الاتجاه ${value}`;
    }
    const jump=event.target.closest('[data-jump]');
    if(jump) closeMixer();
  });
  document.getElementById('cleanPreview').addEventListener('click',()=>{
    cleanPreview=!cleanPreview;
    root.dataset.clean=String(cleanPreview);
    document.getElementById('cleanPreview').innerHTML=icon('play')+(cleanPreview?'إظهار خيارات المقارنة':'معاينة بدون الخيارات');
    closeMixer();
  });
  document.getElementById('resetMix').addEventListener('click',()=>{
    state=defaultState();applyState();measureScenes();refreshAmbientColors();
    document.getElementById('mixStatus').textContent='رجعنا لاتجاه الاستوديو. تقدر تخلط من جديد.';
  });
  document.getElementById('copyMix').addEventListener('click',async()=>{
    try {
      if(navigator.clipboard?.writeText) await navigator.clipboard.writeText(location.href);
      else {
        const field=document.createElement('textarea');field.value=location.href;field.style.position='fixed';field.style.opacity='0';document.body.appendChild(field);field.select();
        if(!document.execCommand('copy')) throw new Error('copy');field.remove();
      }
      document.getElementById('mixStatus').textContent='تم نسخ الرابط. كل اختياراتك موجودة فيه.';
    } catch { document.getElementById('mixStatus').textContent='انسخ الرابط من شريط العنوان؛ اختياراتك محفوظة فيه.'; }
  });
  const nav=document.getElementById('siteNav'),menuButton=document.getElementById('menuToggle');
  function closeMenu(){nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');}
  menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));});
  nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
  document.addEventListener('keydown',event=>{if(event.key==='Escape'){if(!mixer.hidden)closeMixer();closeMenu();}});

  document.querySelectorAll('[data-booking]').forEach(button=>button.addEventListener('click',()=>{
    document.querySelectorAll('[data-booking]').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
    document.querySelector('.booking-confirm span').textContent=`الثلاثاء، ${button.dataset.booking}`;
    if(!reduced.matches) document.querySelector('.booking-confirm').animate([{transform:'translateY(8px)',opacity:.3},{transform:'translateY(0)',opacity:1}],{duration:260,easing:'cubic-bezier(.16,1,.3,1)'});
  }));
  let stock=18;
  document.getElementById('sellButton').addEventListener('click',()=>{
    stock=stock<=11?18:stock-1;
    document.getElementById('stockNumber').textContent=String(stock);
    document.getElementById('stockMessage').textContent=stock<=12?'قرب ينتهي. وقت إعادة الطلب.':'تم البيع. والكمية تحدّثت.';
    document.querySelectorAll('.stock-shelves i').forEach((item,index)=>{item.classList.toggle('sold',index>=stock-6);});
    document.getElementById('sellButton').innerHTML=(stock<=11?'إعادة التجربة':'تسجيل عملية بيع')+icon('arrow');
  });
  document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{
    document.querySelectorAll('[data-filter]').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
    let count=0;
    document.querySelectorAll('.project-card').forEach(card=>{
      card.hidden=button.dataset.filter!=='all'&&card.dataset.category!==button.dataset.filter;
      if(!card.hidden)count++;
    });
    document.getElementById('projectCount').textContent=`${count} مشاريع`;
  }));

  // Motion state lives separately from configuration so changing a layout does not duplicate loops.
  const scenes=[...document.querySelectorAll('.motion-scene')];
  const visibleScenes=new Set();
  const metrics=new Map();
  const projectState=new Map(data.featured.map(project=>[project.id,{phase:0,manual:false,start:0}]));
  function updateProjectPhase(id,phase,manual=false){
    const record=projectState.get(id);record.phase=phase;record.manual=manual;
    const project=document.querySelector(`[data-project="${id}"]`);
    project.querySelector('.feature-stage').dataset.phase=String(phase);
    project.querySelectorAll('[data-project-phase]').forEach(button=>button.setAttribute('aria-pressed',String(Number(button.dataset.projectPhase)===phase)));
    project.querySelectorAll('.phone-view').forEach((view,index)=>view.setAttribute('aria-hidden',String(index!==phase)));
  }
  data.featured.forEach(project=>updateProjectPhase(project.id,0));
  document.addEventListener('click',event=>{
    const phase=event.target.closest('[data-project-phase]');
    if(phase)updateProjectPhase(phase.dataset.projectId,Number(phase.dataset.projectPhase),true);
    const replay=event.target.closest('[data-project-replay]');
    if(replay){const record=projectState.get(replay.dataset.projectReplay);record.start=motionTime;updateProjectPhase(replay.dataset.projectReplay,0,false);}
  });
  function fitHeroHeadline(){
    const heading=document.getElementById('heroTitle');
    const line=heading.querySelector('.hero-line');
    heading.style.fontSize='';
    const available=heading.clientWidth;
    if(line.scrollWidth>available){
      const size=parseFloat(getComputedStyle(heading).fontSize);
      heading.style.fontSize=`${size*(available-2)/line.scrollWidth}px`;
    }
  }
  function measureScenes(){
    fitHeroHeadline();
    scenes.forEach(scene=>{
      const bounds=scene.getBoundingClientRect();
      metrics.set(scene,{width:bounds.width,height:bounds.height,progress:.5});
    });
    scrollDirty=true;
  }
  let scrollDirty=true;
  window.addEventListener('scroll',()=>{scrollDirty=true;},{passive:true});
  window.addEventListener('resize',()=>{measureScenes();resizeCanvas();},{passive:true});
  const resizeObserver=new ResizeObserver(()=>{measureScenes();});
  scenes.forEach(scene=>resizeObserver.observe(scene));
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
    entry.target.classList.toggle('is-visible',entry.isIntersecting);
    if(entry.isIntersecting)visibleScenes.add(entry.target);else visibleScenes.delete(entry.target);
    if(entry.isIntersecting && entry.target.classList.contains('feature-stage')){
      const id=entry.target.closest('[data-project]').dataset.project;
      if(!projectState.get(id).manual)projectState.get(id).start=motionTime;
    }
  }),{threshold:.05,rootMargin:'70px 0px'});
  scenes.forEach(scene=>observer.observe(scene));

  // Different objects arrive differently: cropped media, assembled cards, and device depth.
  const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(!entry.isIntersecting)return;
    const element=entry.target;
    if(!reduced.matches){
      if(element.classList.contains('project-card')) element.animate([{opacity:.25,transform:'translateY(36px) rotate(1.5deg)'},{opacity:1,transform:'translateY(0) rotate(0deg)'}],{duration:700,delay:Math.min(Number(element.style.getPropertyValue('--card-index'))%3*80,160),easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'});
      else if(element.classList.contains('reveal-media')) element.animate([{clipPath:'inset(12% 7% 12% 7%)',transform:'scale(.96)'},{clipPath:'inset(0 0 0 0)',transform:'scale(1)'}],{duration:900,easing:'cubic-bezier(.16,1,.3,1)'});
      else element.animate([{opacity:.35,transform:'translateY(24px)'},{opacity:1,transform:'translateY(0)'}],{duration:650,easing:'cubic-bezier(.16,1,.3,1)'});
    }
    element.classList.add('has-entered');revealObserver.unobserve(element);
  }),{threshold:.18});
  document.querySelectorAll('.project-card,.reveal-media,.section-header h2').forEach(element=>revealObserver.observe(element));

  let pointerX=0,pointerY=0;
  document.getElementById('heroStage').addEventListener('pointermove',event=>{
    if(!finePointer.matches||paused||reduced.matches)return;
    const bounds=event.currentTarget.getBoundingClientRect();
    pointerX=(event.clientX-bounds.left)/bounds.width-.5;pointerY=(event.clientY-bounds.top)/bounds.height-.5;
  });
  document.getElementById('heroStage').addEventListener('pointerleave',()=>{pointerX=0;pointerY=0;});

  const ambient=document.getElementById('ambient');
  const context=ambient.getContext('2d');
  let canvasWidth=0,canvasHeight=0,ambientInk='#263328',ambientAccent='#9ba780';
  function resizeCanvas(){
    const ratio=Math.min(devicePixelRatio||1,1.5);
    canvasWidth=innerWidth;canvasHeight=innerHeight;
    ambient.width=Math.round(canvasWidth*ratio);ambient.height=Math.round(canvasHeight*ratio);
    context?.setTransform(ratio,0,0,ratio,0,0);
  }
  function refreshAmbientColors(){
    const styles=getComputedStyle(root);ambientInk=styles.getPropertyValue('--ink').trim();ambientAccent=styles.getPropertyValue('--accent').trim();lastAmbient=-1;
  }
  function drawAmbient(time){
    if(!context)return;
    context.clearRect(0,0,canvasWidth,canvasHeight);
    const w=canvasWidth,h=canvasHeight;
    context.lineWidth=1;context.strokeStyle=ambientInk;
    if(state.background===1){
      context.globalAlpha=.045;
      for(let i=0;i<3;i++){context.beginPath();context.ellipse(w*.52+Math.sin(time*.06+i)*45,h*.45,w*(.28+i*.12),h*(.15+i*.08),-.2+Math.sin(time*.04)*.12,0,Math.PI*2);context.stroke();}
    }else if(state.background===2){
      const x=w*(.5+Math.sin(time*.08)*.25),y=h*(.45+Math.cos(time*.06)*.2);
      const gradient=context.createRadialGradient(x,y,0,x,y,w*.65);gradient.addColorStop(0,ambientAccent);gradient.addColorStop(1,'transparent');context.globalAlpha=.06;context.fillStyle=gradient;context.fillRect(0,0,w,h);
    }else if(state.background===3){
      context.globalAlpha=.04;
      for(let i=0;i<6;i++){context.beginPath();for(let x=0;x<=w;x+=16){const y=h*.23+i*54+Math.sin(x*.003+time*.1+i*.5)*70;x?context.lineTo(x,y):context.moveTo(x,y);}context.stroke();}
    }else{
      context.globalAlpha=.045;
      for(let i=0;i<4;i++){context.beginPath();context.moveTo(-100,h*.1+i*110);context.bezierCurveTo(w*.3,h*.7+Math.sin(time*.1+i)*60,w*.6,-h*.3,w+100,h*.5+i*70);context.stroke();}
    }
    context.globalAlpha=1;
  }

  const orbitElements=[...document.querySelectorAll('[data-orbit]')];
  function animateHero(scene,time,staticFrame=false){
    const metric=metrics.get(scene);if(!metric)return;
    const w=metric.width,h=metric.height,mobile=w<700;
    const clock=staticFrame?1.8:time;
    orbitElements.forEach((element,index)=>{
      const angle=clock*(state.hero===2?.26:.2)+index*Math.PI/2;
      let x,y,depth,rotation,scale;
      if(mobile){
        const points=[[.22,.76],[.77,.8],[.78,.32],[.21,.25]];
        x=w*points[index][0]+Math.sin(clock*.45+index)*5;
        y=h*points[index][1]+Math.cos(clock*.35+index)*8;
        depth=index<2?1:-1;rotation=index%2?5:-5;scale=index>1?.8:.9;
      }else if(state.hero===3){
        const points=[[.16,.31],[.83,.35],[.77,.8],[.22,.76]];
        x=w*points[index][0]+Math.sin(clock*.3+index)*18+pointerX*22;
        y=h*points[index][1]+Math.cos(clock*.4+index)*16+pointerY*14;
        depth=index>1?1:-1;rotation=Math.sin(clock*.22+index)*4;scale=1;
      }else{
        const radius=w*(state.hero===4?.39:.34);
        x=w*.5+Math.cos(angle)*radius;
        y=h*(state.hero===2?.62:.65)+Math.sin(angle)*h*(state.hero===2?.15:.19);
        depth=Math.sin(angle);rotation=Math.cos(angle)*(state.hero===4?8:5);scale=.88+depth*.1;
      }
      element.style.transform=`translate3d(${x}px,${y}px,0) translate(-50%,-50%) rotate(${rotation}deg) scale(${scale})`;
      element.style.zIndex=depth>0?'8':'2';element.style.opacity=String(.83+Math.max(0,depth)*.17);
    });
    if(!paused)scene.style.setProperty('--scene-scroll',String(reduced.matches?0:(metric.progress-.5)));
  }
  function bezier(p0,p1,p2,p3,t){const u=1-t;return u*u*u*p0+3*u*u*t*p1+3*u*t*t*p2+t*t*t*p3;}
  function animateFeatured(scene,time){
    const metric=metrics.get(scene);if(!metric)return;
    const id=scene.closest('[data-project]').dataset.project,record=projectState.get(id);
    const elapsed=Math.max(0,time-record.start),phase=(record.manual||paused||reduced.matches)?record.phase:Math.floor(elapsed/3.1)%3;
    if(phase!==record.phase)updateProjectPhase(id,phase);
    const t=(elapsed%3.1)/3.1,w=metric.width,h=metric.height;
    const coordinates=[[[.81,.21],[.4,.03],[.14,.28],[.2,.66]],[[.2,.66],[.33,.85],[.42,.2],[.56,.43]],[[.56,.43],[.72,.24],[.94,.43],[.83,.77]]][phase];
    const packet=scene.querySelector('.transit-packet');
    packet.style.transform=`translate(${bezier(...coordinates.map(p=>p[0]*w),t)}px,${bezier(...coordinates.map(p=>p[1]*h),t)}px)`;
    packet.style.opacity=record.manual||reduced.matches?'0':String(Math.sin(t*Math.PI));
    scene.style.setProperty('--device-drift',`${reduced.matches?0:Math.sin(time*.7)*5}px`);
    if(!paused)scene.style.setProperty('--scene-scroll',String(metric.progress-.5));
  }
  const motionButton=document.getElementById('motionToggle');
  function syncMotion(){
    root.dataset.paused=String(paused);motionButton.setAttribute('aria-pressed',String(paused));
    const label=paused?'تشغيل الحركة':'إيقاف الحركة';motionButton.setAttribute('aria-label',label);motionButton.title=label;
    motionButton.querySelector('use').setAttribute('href',paused?'#play':'#pause');
    if(reduced.matches){
      data.featured.forEach(project=>updateProjectPhase(project.id,2));
      animateHero(document.getElementById('heroStage'),0,true);drawAmbient(0);
    }
  }
  motionButton.addEventListener('click',()=>{manualMotion=true;paused=!paused;syncMotion();});
  reduced.addEventListener('change',()=>{if(!manualMotion)paused=reduced.matches;syncMotion();});
  let previousTime=performance.now(),motionTime=0,lastAmbient=-1,lastProcess=-1;
  function frame(now){
    const delta=Math.min((now-previousTime)/1000,.05);previousTime=now;
    if(!paused&&!document.hidden)motionTime+=delta;
    if(scrollDirty){
      const updates=[];
      visibleScenes.forEach(scene=>{const bounds=scene.getBoundingClientRect();updates.push([scene,clamp((innerHeight-bounds.top)/(innerHeight+bounds.height))]);});
      updates.forEach(([scene,progress])=>{if(metrics.has(scene))metrics.get(scene).progress=progress;});scrollDirty=false;
    }
    if(!document.hidden){
      visibleScenes.forEach(scene=>{
        if(scene.id==='heroStage')animateHero(scene,motionTime,paused&&reduced.matches);
        else if(scene.classList.contains('feature-stage'))animateFeatured(scene,motionTime);
        else if(scene.id==='processBoard'){
          const step=Math.floor(motionTime/2.8)%5;
          if(step!==lastProcess){lastProcess=step;scene.dataset.active=String(step);scene.querySelectorAll('.process-step').forEach((item,index)=>item.classList.toggle('step-active',index===step));}
        }
      });
      if(motionTime-lastAmbient>.04 || lastAmbient<0){drawAmbient(motionTime);lastAmbient=motionTime;}
    }
    requestAnimationFrame(frame);
  }
  document.addEventListener('visibilitychange',()=>{previousTime=performance.now();});
  measureScenes();resizeCanvas();refreshAmbientColors();syncMotion();
  animateHero(document.getElementById('heroStage'),0,true);
  document.fonts.ready.then(measureScenes);
  document.fonts.addEventListener('loadingdone',measureScenes);
  requestAnimationFrame(frame);
})();
