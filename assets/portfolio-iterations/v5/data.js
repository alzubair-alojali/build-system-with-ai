window.portfolioData = {
  sections: {
    hero: { target:'top', title:'الهيرو', names:['مدار حي','حزام الواجهات','مساحة البناء','عمق سينمائي'] },
    products: { target:'products', title:'منتجاتي', names:['ثنائي متوازن','منتج في الواجهة','لوحات مفتوحة','شريط المنتجات'] },
    featured: { target:'work', title:'المشاريع المختارة', names:['لابتوب وجوال','تابلت وجوال','ثلاث شاشات','مشهد بانورامي'] },
    projects: { target:'projects', title:'بطاقات المشاريع', names:['معرض ثلاثي','بطاقات كبيرة','مصفوفة مرنة','بطاقات متداخلة'] },
    services: { target:'services', title:'الخدمات', names:['مسارات متصلة','أربع ورش','ترتيب متبادل','مصفوفة الخدمات'] },
    process: { target:'process', title:'طريقة الشغل', names:['شريط المشروع','لوحة الورشة','خط الرحلة','مراحل متصلة'] },
    about: { target:'about', title:'عنّي', names:['حكاية وصورة','بورتريه واسع','ملاحظات شخصية','الكلام أولاً'] },
    cta: { target:'contact', title:'الدعوة للتواصل', names:['بداية كبيرة','دعوة مفتوحة','مساحة زرقاء','نبدأ؟'] },
    footer: { target:'footer', title:'الفوتر', names:['دليل التواصل','الاستوديو','روابط مفتوحة','توقيع كبير'] },
    buttons: { target:null, title:'الأزرار', names:['صلبة وواضحة','بإطار','حواف ناعمة','سهم مستقل'] }
  },
  themes:['ورقي وحبر','فحمي وذهبي','أزرق وأبيض','رملي وبرتقالي'],
  typeNames:['نسخ تحريري','إسكندرية معاصر','تجوال إنساني','بلكس دقيق'],
  backgrounds:['مدارات دقيقة','ضوء يتحرك','موجات هادئة','خيوط متصلة'],
  featured:[
    { id:'shirshara', name:'منصّة الشرشارة', client:'الشرشارة لزيت الزيتون', description:'من أول رسالة، لطلب مرتب يراجعه الموظف.', slug:'al-shirshara', image:'shirshara.webp', tablet:'shirshara-tablet.webp', color:'olive', tags:['رسائل موحّدة','مساعد ذكي','طلبات مرتّبة'], phases:[{icon:'chat',label:'رسالة من الزبون',title:'نبي نطلب زيت زيتون',detail:'توصيل إلى بنغازي',status:'رسالة جديدة'},{icon:'spark',label:'المساعد يفهم ويرد',title:'أكيد، توصيل بنغازي متوفر.',detail:'نراجع المنتج والعنوان مع الزبون.',status:'الرد قيد الإرسال'},{icon:'check',label:'طلب جاهز للمراجعة',title:'طلب جديد',detail:'المنتج، العنوان، والتواصل في مكان واحد.',status:'للموظف'}] },
    { id:'nexus', name:'Nexus', client:'الجامعة الليبية الدولية', description:'تسجيل المقررات، والقواعد تتراجع قبل الاعتماد.', slug:'nexus', image:'nexus.webp', tablet:'nexus-tablet.webp', color:'blue', tags:['تسجيل المقررات','مراجعة المتطلبات','منع التعارضات'], phases:[{icon:'calendar',label:'اختيار المقرر',title:'برمجة 2',detail:'اختيار الشعبة والوقت المناسب.',status:'ورقة التسجيل'},{icon:'layers',label:'مراجعة المتطلبات',title:'المتطلبات مكتملة',detail:'الوقت، الوحدات، والسعة متاحة.',status:'مراجعة تلقائية'},{icon:'check',label:'اعتماد التسجيل',title:'تسجيل معتمد',detail:'قرار واضح، ومحفوظ باسم صاحبه.',status:'تم الاعتماد'}] },
    { id:'fleet', name:'أسطول التضامن', client:'التضامن الأفريقي', description:'جدول واضح، وحجز متعارض يوقف قبل ما يتحفظ.', slug:'eltadamun-fleet', image:'fleet.webp', tablet:'fleet-tablet.webp', color:'sand', tags:['إدارة الحجوزات','كشف التعارض','توزيع المصاريف'], phases:[{icon:'calendar',label:'طلب حجز سيارة',title:'موعد سيارة',detail:'اختيار الإدارة، السيارة، والفترة.',status:'طلب جديد'},{icon:'shield',label:'كشف التعارض',title:'الفترة محجوزة',detail:'النظام يراجع الحجز قبل الحفظ.',status:'نختار وقت بديل'},{icon:'check',label:'تأكيد الوقت المتاح',title:'الحجز مؤكد',detail:'السيارة والإدارة والمصاريف مرتبطين.',status:'جاهز للاستخدام'}] }
  ],
  projects:[
    {title:'المعادن',description:'سوق للمعدات الصناعية، بلغتين.',image:'al-maaden.webp',slug:'al-maaden',category:'store',tag:'تجارة إلكترونية'},
    {title:'Coretronic',description:'متجر إلكترونيات، ومساعدين أذكياء.',image:'coretronic.webp',slug:'coretronic',category:'store',tag:'متجر وأتمتة'},
    {title:'The Ocean Line',description:'شحنات بحرية وجوية، وفواتير بعملات مختلفة.',image:'ocean-line.webp',slug:'ocean-line',category:'system',tag:'شحن ولوجستيات'},
    {title:'ARChive',description:'ملفات الطلاب، من الأرشيف لحد الدرج.',image:'archive.webp',slug:'archive-os',category:'system',tag:'أرشفة وإدارة'},
    {title:'Decakila',description:'كوبونات ومكافآت للفنيين، وسجل مراجعة.',image:'decakila.webp',slug:'decakila-coupons',category:'system',tag:'ولاء ومكافآت'},
    {title:'Slinger Swap',description:'مساحة لبيع الألعاب وتبادلها.',image:'slinger.webp',slug:'slinger-swap',category:'store',tag:'سوق إلكتروني'}
  ],
  services:[
    {id:'website',title:'موقع يعرّف بيك.',description:'خدماتك، قصتك، وشغلك. واجهة تخلي الزبون يفهم إيش تقدّم، ويعرف كيف يوصل لك.',tags:['تصميم واضح','سريع على الجوال','تواصل مباشر'],icon:'globe'},
    {id:'store',title:'متجر يكمّل الطلب.',description:'من اختيار المنتج للتوصيل. كل خطوة واضحة للزبون، وكل طلب يوصلك مرتب بكل تفاصيله.',tags:['كتالوج منتجات','سلة وطلبات','إدارة سهلة'],icon:'cart'},
    {id:'system',title:'منظومة تربط التفاصيل.',description:'مخزون، حجوزات، نقاط بيع، مدارس وجامعات. أبنيها على الخطوات اللي يمشي عليها شغلك.',tags:['صلاحيات','عمليات مترابطة','تقارير مفهومة'],icon:'layers'},
    {id:'automation',title:'أتمتة تردّ لك وقتك.',description:'ردود، ترتيب طلبات، ومهام تتكرر. مساعد يفهم المطلوب، والقرار يبقى في يدك.',tags:['مساعد ذكي','رسائل وطلبات','تدخل بشري وقت الحاجة'],icon:'spark'}
  ],
  process:[
    {title:'نفهم الفكرة.',description:'نتكلم على شغلك، المشكلة، والناس اللي بيستخدموا المشروع.',icon:'chat',labels:['فكرتك','طريقة شغلك','المطلوب']},
    {title:'نتفق بوضوح.',description:'عرض فيه النطاق، المراحل، والتكلفة. كل التفاصيل قبل البداية.',icon:'check',labels:['النطاق','الوقت','الاتفاق']},
    {title:'نبني، ونراجع.',description:'تشوف كل جزء وهو يتبني. تجرّبه، ونراجع ملاحظاتك مع بعض.',icon:'code',labels:['تصميم','بناء','تجربة']},
    {title:'نطلقه صح.',description:'نختبر، نسلّم، ونتأكد إن المشروع شغّال عندك من أول يوم.',icon:'globe',labels:['اختبار','تسليم','إطلاق']},
    {title:'نكمل معاك.',description:'ثلاثة شهور صيانة للأخطاء والخلل، ومتابعة بعد الإطلاق.',icon:'shield',labels:['متابعة','إصلاح','اطمئنان']}
  ],
  social:[
    {name:'TikTok',icon:'tiktok',url:'https://example.com/tiktok'},
    {name:'Instagram',icon:'instagram',url:'https://example.com/instagram'},
    {name:'Facebook',icon:'facebook',url:'https://example.com/facebook'},
    {name:'LinkedIn',icon:'linkedin',url:'https://linkedin.com/in/alzubair-alojali'},
    {name:'GitHub',icon:'github',url:'https://github.com/alzubair-alojali'}
  ]
};
