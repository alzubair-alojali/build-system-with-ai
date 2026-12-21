(() => {
  'use strict';
  const root = document.documentElement;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const icon = name => `<svg class="icon" aria-hidden="true"><use href="#${name}"/></svg>`;
  const portraits = {
    studio: { image:'portrait-warm.webp', label:'ستوديو دافئ', detail:'بورتريه فوتوغرافي · زيتوني وورقي', color:'#f7f7f2' },
    mono: { image:'portrait-mono.webp', label:'أبيض وأسود', detail:'بورتريه فوتوغرافي · هدوء وتباين', color:'#f8f8f6' },
    clay: { image:'character-clay.webp', label:'شخصية طينية', detail:'شخصية 3D · ملمس دافئ', color:'#f5f0e6' },
    vinyl: { image:'character-ink.webp', label:'شخصية فينيل', detail:'شخصية 3D · فحمي وذهبي', color:'#242624' }
  };
  document.getElementById('portraitGallery').innerHTML = Object.entries(portraits).map(([key,p]) => `<button data-direction="${key}" aria-pressed="false"><span class="gallery-image gallery-${key}"><img src="assets/${p.image}" alt="${p.label}، بورتريه الزبير" loading="lazy" width="400" height="500"></span><span class="gallery-label"><b>${p.label}</b><small>${p.detail}</small>${icon('diagonal')}</span></button>`).join('');
  const directionButtons = [...document.querySelectorAll('button[data-direction]')];
  function selectDirection(direction, announce = false) {
    const selected = portraits[direction];
    if (!selected) return;
    root.dataset.direction = direction;
    document.getElementById('heroPortrait').src = `assets/${selected.image}`;
    document.getElementById('heroPortrait').alt = `الزبير العوجلي — ${selected.label}`;
    directionButtons.forEach(button => button.setAttribute('aria-pressed',String(button.dataset.direction === direction)));
    document.querySelector('meta[name="theme-color"]').content = selected.color;
    try { localStorage.setItem('az-v4-direction',direction); } catch {}
    if (announce) {
      document.getElementById('directionStatus').textContent = `تم اختيار اتجاه ${selected.label}`;
      const url = new URL(location.href);
      url.searchParams.set('direction',direction);
      history.replaceState(null,'',url);
    }
  }
  selectDirection(root.dataset.direction);
  directionButtons.forEach(button => button.addEventListener('click',() => {
    selectDirection(button.dataset.direction,true);
    if (button.closest('.portrait-gallery')) document.getElementById('top').scrollIntoView({behavior:reducedMotion.matches?'instant':'smooth'});
  }));

  const caseStudies = [
    { theme:'olive', client:'الشرشارة لزيت الزيتون', title:'الرسالة توصل.<br> والطلب ما يضيع.', description:'رسائل وتعليقات من أكثر من مكان، وطلبات تحتاج متابعة. بنيت منصّة تجمعها، ومساعدين يفهموا الزبون ويرتّبوا طلبه.', built:'صندوق رسائل موحّد، خمسة مساعدين أذكياء، وطلبات جاهزة لمراجعة الموظف.', result:'ردود في أي وقت، والموظف يدخل وقت ما يحتاجه الزبون.', slug:'al-shirshara', image:'shirshara', name:'منصّة الشرشارة', caption:'كيف تمشي العملية؟', steps:['رسالة','فهم ورد','طلب مرتب'], phases:[['chat','«نبي نطلب زيت زيتون، توصلوا لبنغازي؟»','رسالة زبون · مثال توضيحي'],['spark','المساعد يفهم الطلب، ويسأل على التفاصيل.','رد بالعربي، من معلومات الشركة'],['check','طلب جديد، جاهز للمراجعة.','المنتج + العنوان + تفاصيل التواصل']] },
    { theme:'blue', client:'الجامعة الليبية الدولية', title:'تسجيل مقررات.<br> من غير تعارضات.', description:'مراجعة المتطلبات والجداول باليد كانت تخلي التعارضات تتكشف متأخر. بنيت Nexus عشان القواعد تتراجع قبل اعتماد التسجيل.', built:'تسجيل مقررات، متطلبات سابقة، سعة الشعب، وحد الوحدات في منظومة واحدة.', result:'كل تسجيل يتراجع تلقائياً، وكل قرار متسجّل باسم صاحبه.', slug:'nexus', image:'nexus', name:'Nexus', caption:'قبل ما يضغط الطالب «تسجيل»', steps:['اختيار','مراجعة القواعد','اعتماد'], phases:[['calendar','اختيار المقررات والشُعب المناسبة.','ورقة تسجيل الطالب · مثال توضيحي'],['check','المتطلبات، الجدول، والسعة: تمت المراجعة.','القواعد تتراجع تلقائياً قبل الاعتماد.'],['check','ورقة تسجيل معتمدة، وقرار محفوظ.','الطالب والمرشد يشوفوا نفس المعلومة.']] },
    { theme:'sand', client:'التضامن الأفريقي', title:'أسطول كامل.<br> وحجز ما يتداخل.', description:'السيارة الواحدة ممكن تنحجز لجهتين في نفس الوقت. بنيت منظومة توقف التعارض، وتربط الحجز بالمصاريف والإدارة المسؤولة.', built:'إدارة أسطول، جدولة حجوزات، توزيع مصاريف، وتنبيهات التصاريح.', result:'التعارض يترفض قبل الحفظ، والمصاريف تتوزع حسب مدة الاستخدام.', slug:'eltadamun-fleet', image:'fleet', name:'إدارة أسطول التضامن', caption:'سيارة واحدة، جدول واضح', steps:['طلب حجز','منع التعارض','وقت متاح'], phases:[['calendar','طلب حجز سيارة لفترة محددة.','الإدارة، السيارة، والفترة · مثال توضيحي'],['chat','الفترة تتعارض مع حجز موجود.','النظام يوقف الحجز قبل ما يتحفظ.'],['check','اختيار وقت متاح، واعتماد الحجز.','السيارة، الإدارة، والمصاريف مرتبطين.']] }
  ];
  function sceneGraphic(project,index) {
    if(project.theme==='blue' && index===1) return `<div class="validation-list">${['المتطلبات','الجدول','السعة'].map(t=>`<span>${icon('check')}${t}</span>`).join('')}</div>`;
    if(project.theme==='sand' && index===0) return '<div class="fleet-schedule"><span>سيارة 07 · مثال توضيحي</span><div><b>الإدارة المالية</b><i>طلب جديد</i></div></div>';
    const p=project.phases[index];
    return `${icon(p[0])}<div><strong>${p[1]}</strong><span>${p[2]}</span></div>${project.theme==='olive'&&index===1?'<span class="typing-dots" aria-hidden="true"><i></i><i></i><i></i></span>':''}`;
  }
  document.getElementById('caseStudies').innerHTML = caseStudies.map(p => `<article class="case case-${p.theme}"><div class="case-copy"><h3>${p.title}</h3><div class="client-name">${p.client}</div><p>${p.description}</p><dl><div><dt>اللي بنيته</dt><dd>${p.built}</dd></div><div><dt>الفرق</dt><dd>${p.result}</dd></div></dl><a class="text-link" href="https://www.alzubair.dev/ar/work/${p.slug}" target="_blank" rel="noopener">شوف القصة كاملة ${icon('diagonal')}</a></div><div class="case-visual"><div class="device-scene"><div class="laptop"><div class="device-camera"></div><img src="assets/${p.image}.webp" alt="واجهة ${p.name} الحقيقية" loading="lazy" width="1280" height="800"></div><div class="laptop-base"></div><div class="device-tag"><i class="live-dot"></i>${p.name}</div></div><div class="story-demo" data-scene="${p.slug}" data-phase="0" aria-label="شرح توضيحي لمشروع ${p.name}"><div class="demo-caption"><span>${p.caption}</span><button class="replay-button" aria-label="إعادة شرح ${p.name}">${icon('play')} إعادة</button></div><div class="scene-window">${p.phases.map((phase,i)=>`<div class="scene-frame phase-${i}">${sceneGraphic(p,i)}</div>`).join('')}</div><div class="scene-steps" role="group" aria-label="مراحل ${p.name}">${p.steps.map((step,i)=>`${i?'<span></span>':''}<button data-phase="${i}" aria-pressed="${i===0}">${step}</button>`).join('')}</div></div></div></article>`).join('');

  const projects = [
    {title:'المعادن',description:'سوق للمعدات الصناعية، بلغتين',image:'al-maaden',slug:'al-maaden',category:'store'},
    {title:'Coretronic',description:'متجر إلكترونيات ومساعدين أذكياء',image:'coretronic',slug:'coretronic',category:'store'},
    {title:'The Ocean Line',description:'شحنات وفواتير بعملات مختلفة',image:'ocean-line',slug:'ocean-line',category:'system'},
    {title:'ARChive',description:'أرشيف طلاب، من الملف للدرج',image:'archive',slug:'archive-os',category:'system'},
    {title:'كوبونات Decakila',description:'مكافآت للفنيين، وسجل مراجعة',image:'decakila',slug:'decakila-coupons',category:'system'},
    {title:'Slinger Swap',description:'سوق لتبادل وبيع الألعاب',image:'slinger',slug:'slinger-swap',category:'store'}
  ];
  const projectList = document.getElementById('projectList');
  projectList.innerHTML = projects.map(p=>`<a class="project-link" href="https://www.alzubair.dev/ar/work/${p.slug}" target="_blank" rel="noopener" data-category="${p.category}"><img src="assets/${p.image}.webp" alt="واجهة مشروع ${p.title}" loading="lazy" width="198" height="144"><div><h4><bdi>${p.title}</bdi></h4><p>${p.description}</p></div>${icon('diagonal')}</a>`).join('');
  document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{
    document.querySelectorAll('[data-filter]').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
    let count=0;
    projectList.querySelectorAll('.project-link').forEach(link=>{const show=button.dataset.filter==='all'||link.dataset.category===button.dataset.filter;link.hidden=!show;if(show)count++;});
    document.getElementById('filterStatus').textContent=`عرض ${count} مشاريع`;
  }));

  const services = [
    {title:'موقع يعرّف بيك.',description:'خدماتك، شغلك، وطريقة التواصل معاك. موقع واضح يخلّي الزبون يفهم إيش تقدّم، من أول زيارة.',for:'للشركات والمشاريع والخدمات',art:`<div class="service-art website-art"><div class="site-menu"><b>مدار.</b><i></i><i></i><span>تواصل</span></div><div class="site-poster"><strong>شغلك يستاهل<br>ينشاف صح.</strong>${icon('diagonal')}</div><div class="site-bottom"><i></i><i></i><i></i></div></div>`},
    {title:'متجر يسهّل الطلب.',description:'منتجاتك مرتّبة، والزبون يطلب من جواله. من اختيار المنتج، لطلب كامل يوصل عندك بكل تفاصيله.',for:'للمحلات والعلامات التجارية',art:`<div class="service-art store-art"><div class="store-product">${icon('box')}<span>منتجك</span></div><div class="store-receipt"><b>ملخّص الطلب</b><span>المنتجات <i>02</i></span><span>التوصيل <i>بنغازي</i></span><strong>كل التفاصيل، جاهزة ${icon('check')}</strong></div></div>`},
    {title:'منظومة ترتّب الشغل.',description:'مخازن، حجوزات، نقاط بيع، مدارس وجامعات. بدل الملفات المتفرّقة، كل خطوة مرتبطة باللي بعدها.',for:'للشغل اللي كبر على الجداول',art:`<div class="service-art system-art"><div class="system-hub">${icon('box')}<b>شغلك</b></div><div class="system-node node-a">المخزون</div><div class="system-node node-b">المبيعات</div><div class="system-node node-c">التقارير</div><svg viewBox="0 0 320 180"><path d="M160 90 65 40M160 90l95-50M160 90v65"/></svg><span class="system-packet"></span></div>`},
    {title:'أتمتة توفّر وقتك.',description:'ردود على الرسائل، ترتيب طلبات، ومهام تتكرر كل يوم. الذكاء الاصطناعي يخدم شغلك، وأنت تبقى متحكّم.',for:'للمهام اللي تعيدها كل يوم',art:`<div class="service-art automation-art"><div class="auto-source">${icon('chat')}<span>رسالة جديدة</span></div><div class="auto-line"></div><div class="auto-brain">${icon('spark')}</div><div class="auto-line"></div><div class="auto-done">${icon('check')}<span>مهمة منجزة</span></div></div>`}
  ];
  document.getElementById('serviceGrid').innerHTML=services.map(s=>`<article class="service"><div class="service-copy"><h3>${s.title}</h3><p>${s.description}</p><span>${s.for}</span></div><div aria-hidden="true">${s.art}</div></article>`).join('');

  const menu=document.getElementById('mainNav'),menuToggle=document.getElementById('menuToggle');
  function closeMenu(){menu.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');menuToggle.setAttribute('aria-label','فتح القائمة');}
  menuToggle.addEventListener('click',()=>{const open=menu.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open));menuToggle.setAttribute('aria-label',open?'إغلاق القائمة':'فتح القائمة');});
  menu.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
  document.addEventListener('click',e=>{if(!e.target.closest('.header'))closeMenu();});
  document.querySelectorAll('[data-time]').forEach(button=>button.addEventListener('click',()=>{
    document.querySelectorAll('[data-time]').forEach(item=>{item.classList.toggle('selected',item===button);item.setAttribute('aria-pressed',String(item===button));});
    document.querySelector('.booking-status span').textContent=`موعدك الثلاثاء، ${button.dataset.time}`;
  }));
  let stock=18;
  document.getElementById('sellDemo').addEventListener('click',()=>{
    stock=stock===11?18:stock-1;
    document.getElementById('stockCount').textContent=String(stock);
    document.getElementById('stockLevel').style.width=`${stock/24*100}%`;
    document.getElementById('stockLevel').style.background=stock<=12?'#a55a36':'';
    document.getElementById('stockStatus').textContent=stock<=12?'تنبيه: الصنف قرب ينتهي. وقت إعادة الطلب.':'تم تسجيل البيع، والكمية تحدّثت.';
    document.getElementById('sellDemo').innerHTML=(stock===11?'إعادة التجربة':'جرّب تسجيل بيع')+icon('arrow');
  });

  // Automatic explanations run only while visible. Manual selection holds the chosen state.
  const sceneStates=new Map(),scenes=[...document.querySelectorAll('.story-demo')];
  function setPhase(scene,phase){
    scene.dataset.phase=String(phase);
    const state=sceneStates.get(scene);if(state)state.last=performance.now();
    scene.querySelectorAll('button[data-phase]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.phase)===phase)));
    scene.querySelectorAll('.scene-frame').forEach((frame,i)=>frame.setAttribute('aria-hidden',String(i!==phase)));
  }
  scenes.forEach(scene=>{
    sceneStates.set(scene,{visible:false,last:0,manual:false});setPhase(scene,reducedMotion.matches?2:0);
    scene.querySelectorAll('button[data-phase]').forEach(button=>button.addEventListener('click',()=>{sceneStates.get(scene).manual=true;setPhase(scene,Number(button.dataset.phase));}));
    scene.querySelector('.replay-button').addEventListener('click',()=>{sceneStates.get(scene).manual=false;setPhase(scene,0);});
  });
  const processSteps=[
    {title:'أسمع منك، قبل ما أكتب كود.',description:'نتكلم على فكرتك، مين بيستخدم المشروع، وكيف يمشي شغلك اليوم. نفهم المشكلة مع بعض، وبعدين نحدّد إيش نبني.',sheet:'فكرتك، على الورق',blocks:['الفكرة','الناس','الحل'],status:'فهم مشترك، وبداية واضحة'},
    {title:'كل شي واضح، قبل ما نبدأ.',description:'أرسلك عرض فيه المطلوب، المراحل، والتكلفة. نتفق على التفاصيل وطريقة التسليم، عشان تعرف إيش بتستلم ومتى.',sheet:'عرض واتفاق واضح',blocks:['النطاق','الوقت','التكلفة'],status:'متفقين على كل التفاصيل'},
    {title:'تشوف مشروعك وهو يتبني.',description:'أبني على أجزاء، وأوريك بعد كل جزء. تجرّب بنفسك، نسمع ملاحظاتك، ونعدّل قبل ما نكمّل للمرحلة اللي بعدها.',sheet:'نبني، نجرّب، ونراجع',blocks:['تصميم','بناء','مراجعة'],status:'كل جزء توصلك تجربته'},
    {title:'جاهز لأول يوم شغل.',description:'نراجع المشروع مع بعض، نختبر الخطوات الأساسية، ونطلقه. أتأكد إنك تعرف تستخدمه وإن كل شي شغّال عندك.',sheet:'المشروع، جاهز للإطلاق',blocks:['اختبار','تسليم','إطلاق'],status:'موقعك شغّال، وفريقك جاهز'},
    {title:'والإطلاق، مش آخر الكلام.',description:'بعد التسليم أبقى معاك 3 شهور صيانة مجانية لإصلاح الأخطاء والخلل. أي تطوير جديد نتفق عليه بشكل منفصل وواضح.',sheet:'متابعة بعد الإطلاق',blocks:['متابعة','إصلاح','اطمئنان'],status:'3 شهور صيانة للأخطاء والخلل'}
  ];
  let processStep=0,processVisible=false,processManual=false,processLast=performance.now(),animationTimeout;
  const processStage=document.querySelector('.process-stage');
  function setProcessStep(step,manual=false){
    processStep=step;processManual=manual;processLast=performance.now();
    const p=processSteps[step];processStage.dataset.step=String(step);
    document.getElementById('processHeading').textContent=p.title;
    document.getElementById('processDescription').textContent=p.description;
    document.getElementById('sheetTitle').textContent=p.sheet;
    document.getElementById('sheetStatus').textContent=p.status;
    document.querySelectorAll('.plan-blocks>span').forEach((span,i)=>{span.textContent=p.blocks[i];});
    document.getElementById('processCounter').textContent=`${step+1} / 5`;
    document.querySelectorAll('button[data-step]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.step)===step)));
    processStage.classList.remove('is-changing');clearTimeout(animationTimeout);
    animationTimeout=setTimeout(()=>processStage.classList.add('is-changing'),30);
  }
  document.querySelectorAll('button[data-step]').forEach(button=>button.addEventListener('click',()=>setProcessStep(Number(button.dataset.step),true)));
  document.getElementById('processNext').addEventListener('click',()=>setProcessStep((processStep+1)%5,true));
  let paused=reducedMotion.matches,userSetMotion=false;
  const motionButton=document.getElementById('motionToggle');
  function updateMotion(){
    root.dataset.paused=String(paused);const label=paused?'تشغيل الحركة':'إيقاف الحركة';
    motionButton.setAttribute('aria-label',label);motionButton.title=label;
    motionButton.setAttribute('aria-pressed',String(paused));motionButton.querySelector('use').setAttribute('href',paused?'#play':'#pause');
  }
  updateMotion();motionButton.addEventListener('click',()=>{paused=!paused;userSetMotion=true;updateMotion();});
  reducedMotion.addEventListener('change',()=>{if(!userSetMotion){paused=reducedMotion.matches;updateMotion();}});
  if('IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
      entry.target.classList.toggle('offscreen',!entry.isIntersecting);
      if(sceneStates.has(entry.target)){const state=sceneStates.get(entry.target);state.visible=entry.isIntersecting;state.last=performance.now();}
      if(entry.target===processStage){processVisible=entry.isIntersecting;processLast=performance.now();}
    }),{threshold:.25});
    [...scenes,processStage,document.querySelector('.hero-stage'),...document.querySelectorAll('.service-art')].forEach(el=>observer.observe(el));
  }else{sceneStates.forEach(s=>{s.visible=true;});processVisible=true;}
  setInterval(()=>{
    if(paused||document.hidden)return;const now=performance.now();
    sceneStates.forEach((s,scene)=>{if(s.visible&&!s.manual&&now-s.last>3600)setPhase(scene,(Number(scene.dataset.phase)+1)%3);});
    if(processVisible&&!processManual&&now-processLast>8000)setProcessStep((processStep+1)%5);
  },250);
})();
