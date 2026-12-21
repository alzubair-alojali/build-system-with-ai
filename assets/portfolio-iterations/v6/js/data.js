/* Portfolio v6 — content.
   Every client, project and product below comes from v3–v5 and docs/content-brief.md.
   Prompts and tools are SAMPLE content (flag: sample) until the owner supplies the real list. */

window.SITE = {
  name: 'الزبير الاوجلي',
  short: 'الزبير',
  city: 'بنغازي ليبيا',
  whatsapp: '218911592831',
  email: 'zubairalojali@gmail.com',
  reply: 'الشغل من السبت للخميس والجمعة عطلة',

  nav: [
    { href: 'index.html#work', label: 'شغلي', id: 'work' },
    { href: 'index.html#services', label: 'إيش أبني لك', id: 'services' },
    { href: 'index.html#process', label: 'كيف نشتغل', id: 'process' },
    { href: 'prompts.html', label: 'البرومبتات', id: 'prompts' },
    { href: 'tools.html', label: 'الأدوات', id: 'tools' }
  ],

  social: [
    { name: 'TikTok', icon: 'tiktok', url: 'https://example.com/tiktok' },
    { name: 'Instagram', icon: 'instagram', url: 'https://example.com/instagram' },
    { name: 'Facebook', icon: 'facebook', url: 'https://example.com/facebook' },
    { name: 'LinkedIn', icon: 'linkedin', url: 'https://linkedin.com/in/alzubair-alojali' },
    { name: 'GitHub', icon: 'github', url: 'https://github.com/alzubair-alojali' }
  ],

  products: [
    {
      id: 'hajzli', name: 'حجزلي', latin: 'Hajzli', icon: 'calendar', status: 'قيد الإطلاق',
      line: 'يومك مرتب قبل ما يبدأ',
      story: 'الصالونات والعيادات تضيع وقتها في المكالمات ودفتر المواعيد. حجزلي يخلي الزبون يحجز بنفسه، وأنت تشوف يومك كامل في شاشة وحدة',
      before: ['مكالمات طول اليوم', 'دفتر مواعيد', 'موعدين في نفس الوقت'],
      after: ['الزبون يحجز بنفسه', 'تذكير قبل الموعد', 'يومك واضح من جوالك'],
      steps: [
        { title: 'الزبون يختار وقت', text: 'يفتح الرابط ويشوف الأوقات الفاضية بس' },
        { title: 'يوصلك الحجز', text: 'إشعار فيه الاسم والخدمة والوقت' },
        { title: 'يومك مرتب', text: 'كل المواعيد في جدول واحد بدون تعارض' }
      ]
    },
    {
      id: 'makhzouni', name: 'مخزوني', latin: 'Makhzouni', icon: 'box', status: 'قيد الإطلاق',
      line: 'تعرف إيش عندك وإيش ناقصك',
      story: 'المحلات الصغيرة تعرف إن البضاعة خلصت لما الزبون يطلبها. مخزوني يسجل كل بيع، وينبهك قبل ما الرف يفضى، من جوالك',
      before: ['جرد بالورقة', 'بضاعة تخلص فجأة', 'ما تعرف الربح الحقيقي'],
      after: ['كل بيع ينقص من المخزون', 'تنبيه قبل ما يخلص', 'مبيعات اليوم في نظرة'],
      steps: [
        { title: 'تسجل البيع', text: 'ضغطة وحدة من الجوال وقت البيع' },
        { title: 'المخزون يتحدث', text: 'الكمية تنقص لحالها بدون جرد' },
        { title: 'ينبهك بدري', text: 'تعرف إيش لازم تطلب قبل ما يخلص' }
      ]
    }
  ],

  featured: [
    {
      slug: 'al-shirshara', name: 'منصّة الشرشارة', latin: 'Al Shirshara', client: 'الشرشارة لزيت الزيتون',
      kind: 'منصة طلبات + مساعد ذكي', image: 'shirshara.webp', tablet: 'shirshara-tablet.webp',
      line: 'من أول رسالة لطلب مرتب يراجعه الموظف',
      problem: 'الطلبات توصل من واتساب وفيسبوك وانستقرام، وكل موظف يرد من مكان. رسائل تضيع، وطلبات ناقصة عنوان أو كمية',
      built: 'صندوق رسائل واحد لكل القنوات، ومساعد ذكي يرد على الأسئلة المتكررة ويجمع تفاصيل الطلب',
      changed: 'كل طلب يوصل للموظف كامل ومرتب. والقرار الأخير يبقى في يد الموظف',
      tags: ['رسائل موحّدة', 'مساعد ذكي', 'طلبات مرتّبة'],
      phone: [
        { who: 'زبون', text: 'نبي 2 لتر زيت توصيل بنغازي' },
        { who: 'مساعد', text: 'أكيد. نأكد العنوان؟' },
        { who: 'طلب', text: 'طلب جاهز للمراجعة' }
      ]
    },
    {
      slug: 'nexus', name: 'Nexus', latin: 'Nexus', client: 'الجامعة الليبية الدولية',
      kind: 'منظومة تسجيل جامعية', image: 'nexus.webp', tablet: 'nexus-tablet.webp',
      line: 'تسجيل المقررات والقواعد تتراجع قبل الاعتماد',
      problem: 'تسجيل المقررات كان يمشي بالورق والمراجعة اليدوية. تعارض في المواعيد ومتطلبات ناقصة تنكشف متأخر',
      built: 'منظومة تسجيل تراجع المتطلبات والوحدات والتعارض لحالها، قبل ما الطلب يوصل للاعتماد',
      changed: 'الطالب يعرف من البداية إذا تسجيله سليم. والقرار محفوظ باسم اللي اعتمده',
      tags: ['تسجيل المقررات', 'مراجعة المتطلبات', 'منع التعارض'],
      phone: [
        { who: 'طالب', text: 'برمجة 2 — الشعبة ب' },
        { who: 'المنظومة', text: 'المتطلبات مكتملة ✓' },
        { who: 'اعتماد', text: 'تسجيل معتمد' }
      ]
    },
    {
      slug: 'eltadamun-fleet', name: 'أسطول التضامن', latin: 'Tadamun Fleet', client: 'التضامن الأفريقي',
      kind: 'منظومة حجز وإدارة سيارات', image: 'fleet.webp', tablet: 'fleet-tablet.webp',
      line: 'جدول واضح وحجز متعارض يوقف قبل ما يتحفظ',
      problem: 'حجز السيارات بين الإدارات كان بالمكالمات. نفس السيارة تنحجز مرتين، والمصاريف ما تعرف لمين',
      built: 'جدول حجوزات لكل الأسطول، يكشف التعارض قبل الحفظ، ويربط كل مصروف بالإدارة والسيارة',
      changed: 'ما فيه حجز مكرر. وكل إدارة تعرف إيش صرفت',
      tags: ['إدارة الحجوزات', 'كشف التعارض', 'توزيع المصاريف'],
      phone: [
        { who: 'إدارة', text: 'سيارة — الأحد 9:00' },
        { who: 'المنظومة', text: 'الفترة محجوزة واقتراح 11:00' },
        { who: 'تأكيد', text: 'الحجز مؤكد' }
      ]
    }
  ],

  projects: [
    { slug: 'al-maaden', title: 'المعادن', latin: 'Al Maaden', image: 'al-maaden.webp', category: 'store', tag: 'تجارة إلكترونية', line: 'سوق للمعدات الصناعية بلغتين', year: '2025' },
    { slug: 'coretronic', title: 'Coretronic', latin: 'Coretronic', image: 'coretronic.webp', category: 'store', tag: 'متجر وأتمتة', line: 'متجر إلكترونيات ومساعدين أذكياء', year: '2025' },
    { slug: 'ocean-line', title: 'The Ocean Line', latin: 'The Ocean Line', image: 'ocean-line.webp', category: 'system', tag: 'شحن ولوجستيات', line: 'شحنات بحرية وجوية وفواتير بعملات مختلفة', year: '2024' },
    { slug: 'archive-os', title: 'ARChive', latin: 'ARChive', image: 'archive.webp', category: 'system', tag: 'أرشفة وإدارة', line: 'ملفات الطلاب من الأرشيف لحد الدرج', year: '2024' },
    { slug: 'decakila-coupons', title: 'Decakila', latin: 'Decakila', image: 'decakila.webp', category: 'system', tag: 'ولاء ومكافآت', line: 'كوبونات ومكافآت للفنيين وسجل مراجعة', year: '2024' },
    { slug: 'slinger-swap', title: 'Slinger Swap', latin: 'Slinger Swap', image: 'slinger.webp', category: 'store', tag: 'سوق إلكتروني', line: 'مساحة لبيع الألعاب وتبادلها', year: '2023' }
  ],

  services: [
    { id: 'website', num: '01', icon: 'globe', title: 'موقع شركة', head: 'موقع يعرّف بيك', text: 'خدماتك وقصتك وشغلك، في صفحة يفهمها الزبون من أول زيارة، ويعرف كيف يوصلك', points: ['سريع على الجوال', 'عربي وإنجليزي', 'تواصل مباشر'] },
    { id: 'store', num: '02', icon: 'cart', title: 'متجر إلكتروني', head: 'متجر يكمّل الطلب', text: 'من اختيار المنتج للتوصيل. كل خطوة واضحة للزبون، وكل طلب يوصلك بكل تفاصيله', points: ['كتالوج منتجات', 'سلة وطلبات', 'لوحة إدارة'] },
    { id: 'system', num: '03', icon: 'layers', title: 'منظومة', head: 'منظومة تربط التفاصيل', text: 'مخازن، حجوزات، نقاط بيع، مدارس وجامعات. أبنيها على نفس الخطوات اللي يمشي عليها شغلك', points: ['صلاحيات', 'تقارير مفهومة', 'عمليات مترابطة'] },
    { id: 'automation', num: '04', icon: 'spark', title: 'أتمتة بالذكاء الاصطناعي', head: 'أتمتة تردّ لك وقتك', text: 'ردود، ترتيب طلبات، ومهام تتكرر كل يوم. مساعد يفهم المطلوب، والقرار يبقى في يدك', points: ['مساعد ذكي', 'رسائل وطلبات', 'تدخل بشري'] }
  ],

  process: [
    { num: '01', icon: 'chat', title: 'نفهم الفكرة', text: 'مكالمة نتكلم فيها على شغلك، المشكلة، والناس اللي بيستخدموا المشروع', out: 'فكرة واضحة' },
    { num: '02', icon: 'doc', title: 'نتفق بوضوح', text: 'عرض فيه النطاق، المراحل، والتكلفة. كل شي مكتوب قبل البداية', out: 'عرض واتفاق' },
    { num: '03', icon: 'code', title: 'نبني على أجزاء', text: 'بعد كل جزء نوريك اللي تبنى. تجربه، ونعدّل مع بعض', out: 'أجزاء تجربها' },
    { num: '04', icon: 'rocket', title: 'نطلقه', text: 'نختبر ونسلّم ونتأكد إن المشروع شغّال عندك من أول يوم', out: 'مشروع شغّال' },
    { num: '05', icon: 'shield', title: '3 شهور صيانة مجانية', text: 'أي خطأ أو خلل بعد الإطلاق أصلحه بدون تكلفة', out: 'راحة بال' }
  ],

  about: {
    facts: [
      { k: 'من', v: 'بنغازي ليبيا' },
      { k: 'أبني من', v: 'أكثر من 3 سنين' },
      { k: 'أقدّم في', v: 'Google Developer Groups' }
    ],
    quote: 'أفضل منظومة هي اللي الموظف يفهمها من أول يوم'
  },

  prompts: [
    { n: 27, slug: 'brand-voice', title: 'صوت علامتك التجارية', cat: 'تسويق', lang: 'en', video: true, sample: true, text: 'Act as a senior brand strategist. Based on the business description below, write a one-page brand voice guide: 3 personality traits, words we use, words we avoid, and 5 example social captions in Libyan Arabic.\n\nBusiness: [describe your business]', explain: 'دليل لصوت علامتك فيه كيف تتكلم وإيش تتجنب مع أمثلة جاهزة' },
    { n: 26, slug: 'landing-copy', title: 'نص صفحة هبوط كاملة', cat: 'مواقع', lang: 'en', video: true, sample: true, text: 'You are a conversion copywriter. Write landing page copy for [product]. Sections: headline (max 8 words), subheadline, 3 benefits with one-line proof each, FAQ (5), and a single call to action. Plain language, no hype words.', explain: 'نص صفحة كامل بأقسامها بلغة بسيطة وبدون مبالغة' },
    { n: 25, slug: 'excel-formula', title: 'معادلة إكسل من وصف', cat: 'إنتاجية', lang: 'ar', video: true, sample: true, text: 'أنت خبير إكسل. اكتب لي المعادلة اللي تعمل التالي: [اشرح المطلوب]. اشرح كل جزء من المعادلة بسطر، وأعطني مثال بأرقام', explain: 'توصف اللي تبيه بالعربي ويرجع لك المعادلة مع شرحها' },
    { n: 24, slug: 'customer-reply', title: 'رد محترم على زبون زعلان', cat: 'خدمة عملاء', lang: 'ar', video: false, sample: true, text: 'اكتب رد قصير ومحترم على رسالة الزبون هذي. اعترف بالمشكلة، اعتذر بدون مبالغة، واقترح حل واضح بخطوة وحدة.\n\nرسالة الزبون: [الصق الرسالة]', explain: 'رد هادي ومحترم يحل المشكلة بدل ما يزيدها' },
    { n: 23, slug: 'db-schema', title: 'تصميم قاعدة بيانات', cat: 'برمجة', lang: 'en', video: true, sample: true, text: 'Design a relational database schema for [system]. List tables, columns with types, primary/foreign keys, and indexes. Then explain 3 tradeoffs you made.', explain: 'جداول وعلاقات وفهارس لأي منظومة مع سبب كل قرار' },
    { n: 22, slug: 'meeting-notes', title: 'ملخص اجتماع لمهام', cat: 'إنتاجية', lang: 'ar', video: false, sample: true, text: 'حوّل ملاحظات الاجتماع هذي لقائمة مهام: المهمة، المسؤول، والموعد. وفي الآخر سطرين بأهم قرار.\n\nالملاحظات: [الصق هنا]', explain: 'من ملاحظات مبعثرة لقائمة مهام واضحة' },
    { n: 21, slug: 'product-photo', title: 'صورة منتج احترافية', cat: 'تصميم', lang: 'en', video: true, sample: true, text: 'Studio product photo of [product] on a seamless warm beige background, soft window light from the left, subtle shadow, 85mm lens, high detail, commercial catalogue style.', explain: 'وصف جاهز لصورة منتج بإضاءة استوديو' },
    { n: 20, slug: 'code-review', title: 'مراجعة كود قبل الرفع', cat: 'برمجة', lang: 'en', video: false, sample: true, text: 'Review this code like a senior engineer. List bugs first, then security issues, then readability. For each, quote the line and give the fixed version.\n\n[paste code]', explain: 'مراجعة مرتبة تبدأ بالأخطاء وبعدين الأمان وبعدين الوضوح' }
  ],

  tools: [
    { id: 'wa-link', mine: true, sample: true, name: 'رابط واتساب جاهز', icon: 'whatsapp', line: 'اكتب رقمك ورسالة وخذ رابط ينفتح مباشرة في واتساب', opinion: '', kind: 'داخل الموقع' },
    { id: 'invoice', mine: true, sample: true, name: 'فاتورة سريعة', icon: 'doc', line: 'فاتورة PDF مرتبة بالعربي في دقيقة', opinion: '', kind: 'داخل الموقع' },
    { id: 'qr', mine: true, sample: true, name: 'مولّد QR', icon: 'grid', line: 'رمز QR لموقعك أو منيو مطعمك بألوانك', opinion: '', kind: 'داخل الموقع' },
    { id: 'figma', mine: false, sample: true, name: 'Figma', icon: 'pen', line: 'تصميم الواجهات مع فريقك', opinion: 'أبدأ فيه كل مشروع قبل ما نكتب سطر كود', kind: 'رابط خارجي' },
    { id: 'notion', mine: false, sample: true, name: 'Notion', icon: 'doc', line: 'ملاحظات وخطط ومهام في مكان واحد', opinion: 'نشارك فيه خطة المشروع مع العميل', kind: 'رابط خارجي' },
    { id: 'claude', mine: false, sample: true, name: 'Claude', icon: 'spark', line: 'مساعد ذكي للكتابة والبرمجة', opinion: 'أستخدمه في الكتابة والمراجعة كل يوم', kind: 'رابط خارجي' }
  ]
};

/* Review metadata: names of the four directions for every section. */
window.REVIEW = {
  sections: [
    { key: 'header', title: 'الهيدر', names: ['كبسولة عائمة', 'شعار في الوسط', 'قائمة كاملة', 'شريط سفلي'] },
    { key: 'hero', title: 'الهيرو', names: ['حلقة الواجهات', 'جدار الشاشات', 'الكوكبة', 'مروحة البطاقات'] },
    { key: 'products', title: 'أبني لغيري', names: ['جوالين يشتغلوا', 'قصة بالتمرير', 'مسرح المنتج', 'قبل وبعد'] },
    { key: 'featured', title: 'من شغلي', names: ['المسرح', 'تمرير سينمائي', 'منصة الأجهزة', 'شريط ثلاثي الأبعاد'] },
    { key: 'projects', title: 'المعرض الثلاثي', names: ['معرض ثلاثي', 'أعمدة متحركة', 'مميز وشبكة', 'لابتوب ثلاثي الأبعاد'] },
    { key: 'services', title: 'الخدمات', names: ['بنتو', 'تبويبات حية', 'بطاقات مكدسة', 'صفوف عريضة'] },
    { key: 'process', title: 'طريقة الشغل', names: ['خط يرسم نفسه', 'مسار رأسي', 'متابعة المشروع', 'بطاقات مرقمة'] },
    { key: 'about', title: 'عنّي', names: ['حكاية وصورة', 'جملة تحريرية', 'بطاقة تعريف', 'وجه وأرقام'] },
    { key: 'cta', title: 'التواصل', names: ['محادثة حية', 'شريط كبير', 'رسالة جاهزة', 'وقت بنغازي'] },
    { key: 'footer', title: 'الفوتر', names: ['توقيع كبير', 'بسيط ومتوسط', 'دليل كامل', 'نتكلم؟'] },
    { key: 'bg', title: 'خلفية متحركة', names: ['بدون', 'هالة ناعمة', 'خطوط تتموج', 'شبكة تتبعك', 'مدارات', 'حبر يتمدد'] }
  ],
  palettes: [
    { name: 'ورق وحبر', bg: '#F2EFE7', ink: '#171614' },
    { name: 'ورق وحبر أزرق', bg: '#F1EFEA', ink: '#1B2230' },
    { name: 'ورق عتيق وبني', bg: '#EFE8DB', ink: '#2A2019' },
    { name: 'كتّان وفحم', bg: '#EAE9E4', ink: '#1E1E1C' },
    { name: 'ورق وحبر زيتي', bg: '#EEEDE5', ink: '#222A21' },
    { name: 'ورق وختم أحمر', bg: '#F2EFE7', ink: '#96402D' },
    { name: 'ورق وحبر أخضر', bg: '#F1EEE6', ink: '#3D5A48' },
    { name: 'ورق ونحاس', bg: '#F3EDE2', ink: '#7A5A32' },
    { name: 'حبر وورق', bg: '#191816', ink: '#ECE8DF' },
    { name: 'ليل وورق', bg: '#161A21', ink: '#D8CBB2' }
  ],
  types: ['نسخ تحريري', 'إسكندرية معاصر', 'بلكس هندسي', 'تجوال دافئ']
};
