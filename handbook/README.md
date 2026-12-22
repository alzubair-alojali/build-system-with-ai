<div dir="rtl">

# الـ handbook: بناء الأنظمة والتطبيقات بالذكاء الاصطناعي

هذا مرجع ورشة **بناء الأنظمة والتطبيقات بالذكاء الاصطناعي**. في الورشة شرحنا الطريقة كاملة وطبّقنا بدايتها: الـ setup، الـ PRD، الـ plan، التصميم، ودورة وحدة على Phase 1. هنا تلقى كل خطوة مكتوبة، مع برومبت جاهز لكل وحدة، باش تكمل مشروعك بروحك.

<!-- md-only -->
تبي نسخة للطباعة أو للقراءة بدون إنترنت؟ نزّل [نسخة الـ PDF](handbook.pdf). والبرزنتيشن موجود في مجلد [presentation](../presentation/).
<!-- /md-only -->

## المحتويات

1. [قبل ما تبدا](#start)
2. [الطريقة خطوة بخطوة](#flow)
3. [كيف تكمل باقي الـ phases بعد Phase 1](#next)
4. [التأكد من الكود بالتفصيل](#check)
5. [النشر بالتفصيل: Vercel و VPS](#deploy)
6. [الأدوات والـ skills مع روابطها](#tools)
7. [الخلاصة في صفحة وحدة](#sheet)

---

## <a id="start"></a>1. قبل ما تبدا

### الفكرة اللي تربط كل شي

> كتابة الكود بالـ AI صارت رخيصة. الشي الغالي توّا هو الوضوح: شن نبنو، ولمين، وكيف يبان.

كل خطوة في هذي الطريقة تعطيك نوع من الوضوح:

| الخطوة | الوضوح اللي تعطيه |
|---|---|
| الـ grilling والـ PRD | وضوح المشكلة |
| الـ phases والـ tickets | وضوح الخطوات |
| التصميم بالـ directions والـ iterations | وضوح الشكل |
| المراجعة | وضوح إن الكود صح |

### الخريطة

هذي طريقتي أنا، مبنية على [Matt Pocock skills](https://github.com/mattpocock/skills). فيها جزء تديره مرة وحدة للمشروع، وجزء يتكرر مع كل phase.

**مرة وحدة للمشروع:**

| الترتيب | الخطوة | اللي يطلع منها |
|---|---|---|
| 1 | تشغيل `setup-matt-pocock-skills` | المشروع جاهز للـ skills |
| 2 | تشغيل `grill-with-docs` والهدف `PRD.md` | الـ AI يسألك، وبعدها يكتب `PRD.md` |
| 3 | كتابة `plan.md` من الـ PRD | الشغل مقسّم لـ phases |
| 4 | التصميم | ملف `DESIGN.md` والـ HTML النهائي |

**لكل phase، في session جديدة:**

| الترتيب | الخطوة | اللي يطلع منها |
|---|---|---|
| 1 | تشغيل `grill-with-docs` على الـ phase (اختياري) | أسئلة أكثر لو الـ phase مش واضحة |
| 2 | تشغيل `to-spec` | الـ spec متاع الـ phase |
| 3 | تشغيل `to-tickets` | الـ tickets، كل ticket صغيرة ومستقلة |
| 4 | تشغيل `implement` | الكود، مع commit لكل ticket |
| 5 | المراجعة | كود متأكد منه |

السلسلة الرسمية عند Matt هي:

```text
grill-with-docs → to-spec → to-tickets → implement → code-review → retro
```

الفرق في طريقتي إني زدت قبل الكود ثلاثة حاجات: ملف `PRD.md`، وملف `plan.md` مقسّم لـ phases، ومرحلة التصميم.

### كيف تقرا البرومبتات اللي هنا

- **البرومبتات أمثلة.** مكتوبة على مشروع الورشة (دفتر الديون للمحلات). غيّر الوصف على مشروعك، وخلّي أسماء الـ skills والملفات كيف ما هي.
- **البرومبتات بالإنجليزي** باش أسماء الـ skills والملفات تبقى واضحة. لو تحب تكتب بالعربي اكتب، الـ agent يفهم.
- **اذكر اسم الـ skill صراحة.** أغلب الـ skills هذي ما تشتغلش بروحها، لازم إنت تطلبها باسمها. في Claude Code ابدا البرومبت بعلامة `/` وبعدها اسم الـ skill، كيف `/grill-with-docs`، وهكي مكتوبة كل الأمثلة هنا. لو الـ agent متاعك ما يعرفش العلامة هذي، اكتب له اسم الـ skill داخل البرومبت.
- **الـ agent هو اللي يشغّل الـ commands.** إنت تقرا شن حا يدير وتوافق. الـ commands القليلة اللي في هذا الملف مرجع بس، مش لازم تكتبها بيدك.

---

## <a id="flow"></a>2. الطريقة خطوة بخطوة

### المرحلة 1: تجهيز المشروع

**المفهوم: Git كشبكة أمان.** الـ commit هو نقطة حفظ. لما تدير commit بعد كل ticket، ولو الـ AI خرّب حاجة، ترجع لآخر نقطة سليمة بخطوة وحدة، وما يضيعش منك إلا شغل ticket وحدة.

#### الخطوة 1: Git و Node

الـ agent متاعك هو اللي يتأكد منهم وينزّلهم لو مش موجودين.

```text
Check whether Git and Node.js are installed on this computer. If one is missing, install it. Then show me the version of each.
```

#### الخطوة 2: تنزيل Matt skills

اطلب من الـ agent ينزّلهم، واختار كل الـ skills.

```text
Follow the installation section of https://github.com/mattpocock/skills to install the Matt Pocock skills for this agent. Install all of the skills, and make sure setup-matt-pocock-skills is included.
```

للمرجع، هذي طريقتين من الـ README الرسمي. اختار وحدة بس لكل agent، لأن الاثنين مع بعض يعطوك كل skill مرتين.

في Claude Code:

```bash
claude plugin install mattpocock-skills@claude-plugins-official
```

في أي agent ثاني (الأمر يسألك على الـ agent اللي تبي تنزّل له):

```bash
npx skills@latest add mattpocock/skills
```

طرق Codex و Gemini CLI و GitHub Copilot مكتوبة في [الـ README](https://github.com/mattpocock/skills).

#### الخطوة 3: مجلد المشروع

```text
Create a new folder called debt-notebook, open it as the project, and run git init inside it.
```

#### الخطوة 4: تشغيل الـ setup

تشغّله مرة وحدة في كل مشروع، قبل أي skill ثانية.

```text
/setup-matt-pocock-skills
```

الـ skill تستكشف المشروع، وبعدها تسألك. أهم سؤال هو **الـ tracker**، يعني وين تتحفظ الـ tickets:

| الاختيار | يناسب مين | وين تتحفظ الـ tickets |
|---|---|---|
| GitHub | اللي عنده حساب GitHub والمشروع عليه | في GitHub Issues متاع الـ repo |
| Local markdown | اللي يخدم بروحه أو ما عندهش remote | ملفات markdown في مجلد `.scratch/` داخل المشروع |

فيه كذلك GitLab، وتقدر توصف أي tracker ثاني (مثل Jira أو Linear) بكلامك.

ملاحظات على باقي الأسئلة:

- **لو اخترت GitHub** الـ skill تستعمل [GitHub CLI](https://cli.github.com) وتحتاج repo موجود على GitHub. الـ agent يجهّزهم معاك.
- **الـ triage labels:** وافق على الـ defaults.
- **ملف التعليمات:** لو ما فيش `CLAUDE.md` ولا `AGENTS.md` في المشروع، الـ skill تسألك أي واحد تنشئ. اختار اللي الـ agent متاعك يقراه. Claude Code يقرا `CLAUDE.md`. لو تستعمل agent ثاني ومش متأكد، اسأله هو.

في الآخر تلقى في المشروع مجلد `docs/agents/` فيه إعدادات الـ tracker، وقسم اسمه "Agent skills" في ملف التعليمات. باقي الـ skills تقرا من هذي الملفات.

#### الخطوة 5: أول commit

```text
Commit everything with the message "Set up the project".
```

### المرحلة 2: الـ PRD

**المفهوم: SRS مقابل PRD.**

| | SRS | PRD |
|---|---|---|
| الأسلوب | رسمي وتقني، بصيغة `The system shall…` | يركّز على المنتج |
| يجاوب على | كيف | ليش، وشن |
| يناسب | العقود والـ waterfall | الشغل مع الـ AI |

الـ PRD فيه: المشكلة، المستخدمين، الأهداف، الـ user stories، اللي داخل الـ scope واللي برّاه، ومقاييس النجاح. هو أنسب مع الـ AI لأنه يحمل الـ intent. التفاصيل التقنية تجي بعدين في الـ spec والـ tickets.

#### البرومبت

```text
/grill-with-docs I want to build a debt notebook app for small shops: the shop owner records what each customer owes and what they have paid. The goal of this session is a PRD.md file. Interview me until we both understand the product, then write PRD.md in the project root with these sections: problem, users, goals, user stories, in scope, out of scope, success metrics. Do not write any code.
```

#### كيف يمشي الـ grill

- **يسألك في جولات.** كل جولة فيها أسئلة مرقّمة، ومع كل سؤال الجواب اللي يقترحه هو.
- **كلمة "yes" تقبل اقتراحه.** لو مش موافق اكتب جوابك. ولو ما تعرفش، قولّه يختار هو ويشرح ليش.
- **هو يدوّر على المعلومات، وإنت تقرر.** أي حاجة يقدر يعرفها من الملفات يدوّر عليها بروحه. القرارات هي اللي يسألك عليها.
- **يكتب وهو يسأل.** المصطلحات اللي اتفقتوا عليها في `GLOSSARY.md`، والقرارات اللي صعب ترجع فيها في `docs/adr/`.
- **يخلص لما ما تبقاش أسئلة.** وقتها يطلب منك تأكيد إنكم فاهمين نفس الشي، وبعدها يكتب `PRD.md`.

نصايح:

- **حط حد زمني.** الـ grill ممكن يطوّل. لو طوّل قولّه: `Ask only the questions that block the PRD, then write it.`
- **اقرا الـ PRD كله قبل ما تكمل.** أي غلطة هنا تتراكم على كل اللي بعدها. صلّح بيدك أو اطلب منه يعدّل.
- **دير commit** بعد ما توافق على الـ PRD.

### المرحلة 3: plan.md

من الـ PRD نطلّعو خطة مقسّمة لـ phases.

```text
Read PRD.md and write plan.md in the project root. Split the work into phases. Each phase must be small, deliver something I can run and try, and build on the phase before it. Phase 1 is the thinnest version that works from start to end. For each phase write its goal, what it includes, and how I will know it is done. Do not write any code.
```

شن تراجع في الخطة:

- **أول phase صغيرة فعلاً.** أنحف نسخة تخدم من الأول للآخر. في دفتر الديون مثلاً: تضيف زبون، تسجّل عليه دين، وتشوف الباقي.
- **كل phase تتجرّب.** في آخرها حاجة تشغّلها وتشوفها، مش "نص الـ database".
- **الترتيب منطقي.** كل phase تبني على اللي قبلها.

ليش نقسّمو بدل برومبت واحد كبير:

1. الموديل يضعف في المحادثات الطويلة (context rot).
2. الغلطة في الأول تتراكم على كل اللي بعدها.
3. الـ diff الصغير تقدر تراجعه، والكبير ما تقدرش.
4. كل phase تختبرها وترجع لها لو صار مشكل.
5. الـ tasks المستقلة تقدر تخدم بالتوازي.

دير commit لـ `plan.md`.

### المرحلة 4: التصميم

**المفهوم: ليش كل التطبيقات نفس الشكل (AI slop).** الكل يستعملوا نفس الـ AI ونفس الـ skills، فالكل يطلعوا بنفس النتيجة. الموديل يميل للمتوسط الإحصائي: خط Inter، gradient بنفسجي، hero في النص، grid من الكروت، emojis. الـ skills تشيل العلامات الواضحة بس. الفرق الحقيقي هو ذوقك: توضّحه للـ AI، وتحسّن معاه في أكثر من iteration. لو خلّيته يخمّن، حتى مع الـ skills حا يعطيك نفس النتيجة اللي يعطيها للكل.

**قصة حقيقية.** البورتفوليو متاعي مرّ بست جولات قبل ما نعتمد التصميم. في الجولة الأولى طلعوا 6 directions من موديلين، والـ brief يقول "ما يبانش AI slop"، وانرفضوا الستة. الجولات اللي بعدها ضيّقت الاختيار خطوة خطوة: direction وحدة، بعدها الألوان، بعدها كل قسم بروحه. النتيجة على [alzubair.dev](https://alzubair.dev).

#### الخطوة 1: ملف واحد فيه أكثر من direction

قبل ما تكتب البرومبت جهّز ذوقك: الألوان، الخطوط، مين المستخدمين، مواقع أو تطبيقات تعجبك، وشن ما تبيش.

```text
/impeccable Read PRD.md first. Create one HTML file, design/directions.html, that shows 4 different design directions for the main screen of the app. My taste: [colours], [fonts], [who the users are], [sites or apps I like], [what I do not want]. It must not look like a generic AI-made app.
```

#### الخطوة 2: اختار واحد وحسّن عليه

افتح الملف في المتصفح، اختار direction، وقول شن تبي يتغيّر. كرّر هذي الخطوة لين توصل لنسخة تعجبك.

```text
I choose direction 2. Change these things: [what to change]. Keep everything else as it is.
```

كل ما كان كلامك محدد، كانت النتيجة أقرب. "الألوان مش متناسقة" أحسن من "مش عاجبني"، و"كبّر العنوان وقلّل الكروت" أحسن من الاثنين.

#### الخطوة 3: احفظ التصميم قبل الـ implement

```text
The design is approved. Save the final page as design/final.html, and write DESIGN.md in the project root with the colours, fonts, spacing, components and rules we agreed on, so the implementation follows it.
```

دير commit. من توّا `DESIGN.md` والـ HTML النهائي هم مرجع الشكل في كل phase.

### المرحلة 5: من الـ phase للـ spec للـ tickets

**ابدا session جديدة.** السياق اللي فات (الـ grill والتصميم) ما عادش تحتاجه، لأن كل شي مهم محفوظ في الملفات.

#### الخطوة 1 (اختيارية): grill على الـ phase

ديرها لو الـ phase فيها قرارات مش واضحة وتبي الـ AI يسألك أكثر.

```text
/grill-with-docs for phase 1 from plan.md.
```

#### الخطوة 2: الـ spec

```text
/to-spec for phase 1 from plan.md.
```

الـ skill هذي ما تسألكش أسئلة جديدة. تجمع اللي في المحادثة والملفات، وتتأكد معاك على الأماكن اللي حا يتم فيها الاختبار، وبعدها تكتب الـ spec وتنشره في الـ tracker. في الـ spec تلقى: المشكلة، الحل، قائمة طويلة من الـ user stories، قرارات الـ implementation، قرارات الاختبار، واللي برّا الـ scope.

#### الخطوة 3: الـ tickets

```text
/to-tickets
```

الـ skill تقسّم الـ spec لـ tickets وتعرضهم عليك قبل ما تنشرهم. كل ticket:

- **شريحة كاملة** تمشي من الـ database للواجهة، مش طبقة وحدة.
- **تتجرّب بروحها** لما تكمل.
- **صغيرة** باش تتنفذ في session وحدة نظيفة.
- **تعرف شن يسبقها:** مكتوب فيها الـ tickets اللي لازم يكملوا قبلها (Blocked by).

هي تسألك: الحجم مناسب؟ الترتيب صح؟ فيه tickets تندمج أو تتقسّم؟ جاوب لين توافق، وبعدها تنشرهم.

وين تلقاهم:

| الـ tracker | الـ spec | الـ tickets |
|---|---|---|
| Local markdown | الملف `.scratch/<feature>/spec.md` | ملف لكل ticket في `.scratch/<feature>/issues/`، مرقّمين من `01` |
| GitHub | issue في الـ repo | issue لكل ticket |

**خلّي الخطوات الثلاثة في نفس الـ session.** الـ grill والـ spec والـ tickets يبنوا على نفس التفكير، فما تمسحش السياق بيناتهم.

### المرحلة 6: الـ implement

#### المفاهيم

**الـ subagent** هو agent ثاني يخدم في سياقه الخاص ويرجّع لك الخلاصة بس. هكي السياق الرئيسي يبقى نظيف.

**الموديلات:** الأرخص للبحث، والمتوسط للتنفيذ، والأقوى للمراجعة. مثال حقيقي من شغلي:

| الـ subagent | الموديل | الدور |
|---|---|---|
| `sincro-scout` | Haiku | البحث |
| `sincro-implementer` | Sonnet | التنفيذ |
| `sincro-reviewer` | Opus | المراجعة |

**الـ delegation:** تعطي الـ implement لأداة ثانية (Codex أو OpenCode أو Antigravity)، والـ agent الأساسي يراجع الـ diff. هكي تستعمل الـ limits متاع أكثر من اشتراك.

**التوفير في التوكنز:**

- **جلسة (session) جديدة** لكل phase.
- **الملفات هي الذاكرة** (PRD، plan، spec)، مش المحادثة.
- **الـ subagents** للبحث.
- **الـ `handoff`** لنقل السياق لـ session جديدة.

#### العملي

نفّذ الـ tickets وحدة وحدة، واللي ما يسبقها شي أول.

```text
/implement ticket 01.
```

شن يدير الـ `implement` في كل ticket: يقرا الـ ticket، يكتب الكود، يشغّل الـ typecheck والاختبارات وهو يخدم، يشغّل `code-review` في الآخر، وبعدها يدير commit. يعني كل ticket تطلع بـ commit متاعها.

**امسح السياق بين كل ticket والثانية** (في Claude Code الأمر `/clear`)، أو افتح session جديدة. الـ ticket مكتوب فيها كل اللي يحتاجه، فسياق اللي قبلها ما عادش له لزوم.

كل واحد يختار طريقته في التنفيذ:

| الطريقة | كيف | متى |
|---|---|---|
| ticket في كل session | إنت تشغّل `implement` على كل ticket | الأبسط، وتشوف كل شي بعينك |
| الـ subagents | الـ agent الأساسي يعطي كل ticket لـ subagent ويراجع | لما تبي السياق الرئيسي يبقى نظيف |
| الـ delegation | أداة ثانية تنفذ، والأساسي يراجع الـ diff | لما عندك أكثر من اشتراك |

برومبت طريقة الـ subagents:

```text
/implement the tickets of this phase one at a time, blockers first. Give each ticket to a subagent with a fresh context, review its diff when it reports back, and make one commit per ticket.
```

**لو الـ AI خرّب حاجة:** ما تحاولش تصلّح فوق الخراب. ارجع لآخر commit وعاود الـ ticket.

```text
Discard all changes since the last commit.
```

### المرحلة 7: التأكد من الكود

بعد ما تكمل tickets الـ phase، تدور على loop من خمس خطوات: الـ typecheck والـ lint، الـ code review، فحص الـ frontend من الـ browser، تجربتك إنت، وبعدها commit. التفاصيل والبرومبتات في [القسم 4](#check).

### المرحلة 8: النشر

في الورشة غطّيناه نظري. التفاصيل في [القسم 5](#deploy).

---

## <a id="next"></a>3. كيف تكمل باقي الـ phases بعد Phase 1

في الورشة درنا دورة وحدة على Phase 1. الباقي هو نفس الدورة، تتكرر لين تكمل الـ phases اللي في `plan.md`.

### الدورة متاع كل phase

1. **افتح session جديدة.**
2. **اختياري:** شغّل `grill-with-docs` على الـ phase لو فيها حاجات مش واضحة.
3. **شغّل `to-spec`** على الـ phase.
4. **شغّل `to-tickets`** ووافق على التقسيم.
5. **نفّذ الـ tickets** بـ `implement`، مع commit لكل ticket.
6. **دور على loop التأكد** اللي في [القسم 4](#check).
7. **علّم على الـ phase** في `plan.md` إنها كملت، ودير commit.

برومبتات Phase 2 هي نفسها، بس غيّر الرقم:

```text
/to-spec for phase 2 from plan.md.
```

### لما تتغير الخطة

الخطة تتغير وهذا عادي. المهم إن الملفات تبقى صحيحة، لأنها هي الذاكرة.

- **لو تغيّر شن نبنو** (ميزة جديدة، أو ميزة انشالت): عدّل `PRD.md` أول، وبعدها `plan.md`.
- **لو تغيّر الترتيب أو الحجم بس:** عدّل `plan.md`.
- **لو تغيّر الشكل:** عدّل `DESIGN.md` والـ HTML النهائي قبل ما تنفّذ.

```text
We decided to [the change]. Update PRD.md and plan.md so they match, and tell me which phases are affected.
```

### بين session و session

- **الوضع العادي:** ما تحتاجش تنقل شي. الـ session الجديدة تقرا `PRD.md` و `plan.md` والـ spec والـ tickets.
- **لو وقفت في نص الشغل** وتبي تكمل في session ثانية أو أداة ثانية: استعمل `handoff`. يكتب ملخص للمحادثة في ملف، ويقولّك وين حفظه. في الـ session الجديدة اطلب من الـ agent يقرا الملف هذا.

```text
/handoff The next session will continue implementing the tickets of phase 2.
```

- **بعد ما تكمل phase** (خصوصاً لو مشت بصعوبة): الـ skill اللي اسمها `retro` تراجع اللي صار وتقترح تحسينات على إعدادات الـ agent، مش على الكود. هي آخر حلقة في سلسلة Matt.
- **لو مش عارف شن الخطوة الجاية:** اسأل `ask-matt`. توصف له وضعك، ويقولّك أي skill تناسبه.

```text
/ask-matt I finished phase 1 and I found two bugs while trying the app. What should I do next?
```

### لما يطلع bug

- **لو bug بسيط:** اوصف للـ agent شن توقعت وشن صار فعلاً، واطلب منه يصلّحه. بعدها عاود loop التأكد.
- **لو bug عنيد** (مرة يطلع ومرة لا، أو ما لقاش سببه من أول محاولة): استعمل `diagnosing-bugs`.
- **لو التصليح خرّب أكثر:** ارجع لآخر commit سليم.

---

## <a id="check"></a>4. التأكد من الكود بالتفصيل

الكود اللي يكتبه الـ AI يحتاج تأكد، حتى لو يبان يخدم. هذي loop من خمس خطوات تتكرر بعد كل phase. الترتيب مقصود: الفحص الآلي السريع أول، وعينك إنت في الآخر.

### 1. الـ typecheck والـ lint

**الـ typecheck** يتأكد إن أنواع البيانات متوافقة في كل الكود (مثلاً دالة تستنى رقم وإنت بعثت لها نص). **الـ lint** يلقط الأخطاء الشائعة والكود اللي يخالف قواعد المشروع. الاثنين سراع، ويلقطوا أخطاء قبل ما تشغّل التطبيق أصلاً.

```text
Run the typecheck and the linter for this project and fix every error. If the project has no typecheck or lint script yet, add them first.
```

ما تكملش للخطوة الجاية لين يطلعوا الاثنين بدون أخطاء.

### 2. الـ code review skill

الـ skill اللي اسمها `code-review` تراجع كل التغييرات من نقطة تحددها إنت، على محورين:

| المحور | السؤال |
|---|---|
| Standards | الكود ماشي على قواعد المشروع؟ |
| Spec | الكود ينفّذ اللي طلبته الـ spec بالضبط؟ |

المحورين يتراجعوا في subagents منفصلة، وكل واحد يطلع بتقريره. الفصل مقصود: ممكن كود نظيف جداً ينفّذ الحاجة الغلط، وممكن كود يدير المطلوب ويكسر قواعد المشروع.

```text
/code-review Review everything since the commit before this phase started. The spec is [the path of the spec file or the issue number].
```

الـ skill تحتاج "النقطة الثابتة" اللي تقارن منها (commit أو branch). لو ما حددتهاش تسألك عليها.

شن تدير بالنتايج:

- **نقص في الـ Spec** (حاجة مطلوبة وما اندارتش، أو اندارت غلط): يتصلّح.
- **زيادة على الـ Spec** (حاجة ما طلبتهاش): تنشال، إلا لو تبيها فعلاً، ووقتها زيدها للـ spec.
- **ملاحظات الـ Standards:** اللي تخالف قاعدة مكتوبة في المشروع تتصلّح. الباقي تقدير، اقراه وقرر.

### 3. فحص الـ frontend من الـ browser

الـ agent ما يشوفش الصفحة إلا لو عنده browser. فيه طريقتين: الـ browser المبني في الـ agent نفسه (لو فيه)، أو [Playwright MCP](https://github.com/microsoft/playwright-mcp) اللي يعطي الـ agent browser خاص به.

```text
Start the app, open it in your browser, and go through the main flow of this phase the way a user would. Check the browser console for errors, check the page at mobile width, and show me a screenshot of anything that looks wrong or does not match DESIGN.md.
```

شن تطلب منه يتأكد:

- **المسار الأساسي** متاع الـ phase يمشي من الأول للآخر.
- **الـ console** ما فيهاش أخطاء.
- **الشكل** يطابق `DESIGN.md` والـ HTML النهائي.
- **عرض الموبايل** ما فيهش عناصر فوق بعضها أو طالعة برّا الشاشة.
- **لو الواجهة عربية:** الاتجاه من اليمين لليسار، والنصوص المخلوطة (عربي وإنجليزي) بترتيبها الصح.

### 4. شغّل التطبيق وجرّبه بنفسك

هذي الخطوة ما يعوضهاش شي. الـ agent يتأكد إن الكود يخدم، وإنت تتأكد إنه يحل المشكلة.

جرّب:

- **المسار العادي:** الشي اللي المستخدم يديره كل يوم.
- **الحالة الفاضية:** أول مرة تفتح التطبيق وما فيش بيانات.
- **الإدخال الغلط:** خانة فاضية، رقم بالسالب، نص طويل جداً.
- **الـ refresh:** البيانات اللي دخلتها مازالت موجودة؟
- **الشاشة الصغيرة:** صغّر المتصفح أو افتحه من التليفون.

لما تلقى مشكلة اوصفها بثلاثة حاجات: شن درت، شن توقعت، وشن صار.

```text
On the customer page I added a payment of 50 and expected the balance to go from 200 to 150. It still shows 200 until I refresh the page. Fix it.
```

بعد أي تصليح عاود الـ loop من الخطوة 1.

### 5. الـ commit

```text
Commit the work of this phase with a clear message.
```

الـ `implement` يدير commit لكل ticket بروحه. الـ commit هذا للتصليحات اللي طلعت من المراجعة والتجربة.

### اللي ما غطّيناهش

هذي الـ loop هي الحد الأدنى. ما دخلناش في الورشة في كتابة الاختبارات (TDD)، ولا مراجعة الـ security، ولا إدارة الـ secrets. قبل ما تنشر مشروع حقيقي فيه بيانات ناس أو فلوس، هذي المواضيع لازم تتغطى.

---

## <a id="deploy"></a>5. النشر بالتفصيل: Vercel و VPS

### المقارنة

| | Vercel | VPS (مثلاً Contabo) |
|---|---|---|
| السهولة | سهل وسريع، push ويتنشر | يحتاج إعداد |
| التحكم | أقل | كامل |
| التكلفة | مجاني للبداية | أرخص على المدى الطويل للمشاريع الكبيرة |

### قبل ما تنشر في أي مكان

- **الـ build يخدم على جهازك.** اطلب من الـ agent يشغّل الـ build ويصلّح أي خطأ.
- **اعرف الـ environment variables.** هي القيم اللي تتغير من مكان لمكان (رابط الـ database، مفاتيح الخدمات). لازم تحطها في مكان النشر بيدك، وملف `.env` ما يدخلش في Git.
- **اعرف وين الـ database.** لو تطبيقك يحفظ في ملف على الجهاز (مثل SQLite)، هذا يخدم على VPS وما يثبتش على Vercel. مع Vercel استعمل database مستضافة.

```text
Run the production build of this project and fix any error. Then list every environment variable the app needs, and tell me where the data is stored.
```

### النشر على Vercel

1. **ارفع المشروع على GitHub.** اطلب من الـ agent ينشئ repo ويدير push.
2. **ادخل على [vercel.com](https://vercel.com)** وسجّل بحساب GitHub.
3. **اضغط New Project.** تطلع لك قائمة الـ repos متاعك، اختار المشروع.
4. **راجع صفحة الإعداد.** فيها اسم المشروع، الـ Framework Preset (Vercel يتعرف عليه بروحه في الغالب)، الـ root directory، إعدادات الـ build، والـ Environment Variables. حط قيم الـ environment variables هنا.
5. **اضغط Deploy.** بعد شوية يعطيك رابط التطبيق.

شن يصير بعد أول نشر:

| اللي تديره | اللي يصير |
|---|---|
| تدير push على الـ production branch (في العادة `main`) | نشر production جديد، والـ domain يتحدّث |
| تدير push على branch ثاني، أو تفتح pull request | نسخة preview برابط خاص بها، تجرّب عليها قبل الدمج |

**الـ domain متاعك:** من إعدادات المشروع ادخل على Domains، زيد الـ domain، وحط في مزوّد الـ domain السجلات (DNS records) اللي Vercel يعرضها لك. الشرح في [docs متاع Vercel](https://vercel.com/docs/domains/set-up-custom-domain).

ملاحظات:

- **الخطة المجانية اسمها Hobby** وفيها حدود استعمال شهرية. اقرا [شروطها](https://vercel.com/docs/plans/hobby) قبل ما تحط عليها مشروع تجاري.
- **لو غيّرت environment variable** لازم نشر جديد باش التغيير يتطبّق.

### النشر على VPS

الـ VPS هو سيرفر كامل تحت تصرفك. إنت المسؤول على كل شي فيه: النظام، الحماية، التشغيل، والتحديث. الخطوات:

#### 1. جهّز السيرفر

- **اشري VPS** (مثلاً من [Contabo](https://contabo.com)) واختار نظام Ubuntu بنسخة LTS.
- **ادخل له بـ SSH** بالعنوان (IP) وبيانات الدخول اللي يبعثوها لك.
- **حدّث النظام**، وانشئ مستخدم عادي تخدم به بدل root.
- **شغّل الـ firewall** وافتح ثلاثة منافذ بس: SSH، و 80، و 443.

```bash
sudo ufw allow OpenSSH
sudo ufw allow 80
sudo ufw allow 443
sudo ufw enable
```

#### 2. نزّل التطبيق وشغّله

- **نزّل Node و Git** على السيرفر، بنفس نسخة Node اللي على جهازك.
- **جيب الكود** من GitHub بـ `git clone`.
- **نزّل الـ dependencies، ودير build،** وحط الـ environment variables في ملف `.env` على السيرفر.
- **شغّل التطبيق بـ [PM2](https://pm2.keymetrics.io/docs/usage/quick-start/).** هو برنامج يخلّي التطبيق شغّال في الخلفية، ويرجّعه لو طاح أو لو السيرفر عمل restart.

```bash
pm2 start "npm run start" --name my-app
pm2 startup
pm2 save
```

الأمر `pm2 startup` يطبع لك أمر ثاني، شغّله قبل `pm2 save`. وللمتابعة: `pm2 list` يعرض التطبيقات، و `pm2 logs` يعرض الـ logs.

#### 3. اربط الـ domain وشغّل الـ HTTPS

- **وجّه الـ domain للسيرفر:** في مزوّد الـ domain زيد سجل من نوع A فيه عنوان (IP) السيرفر.
- **نزّل [Caddy](https://caddyserver.com/docs/install).** هو web server يستقبل الزوار على الـ domain ويوصّلهم للتطبيق، ويجيب شهادة الـ HTTPS ويجددها بروحه.
- **اكتب ملف الإعداد** `/etc/caddy/Caddyfile`. غيّر الـ domain، وغيّر الرقم للمنفذ اللي يخدم عليه تطبيقك:

```text
example.com

reverse_proxy :3000
```

- **حمّل الإعداد الجديد:**

```bash
sudo systemctl reload caddy
```

باش الـ HTTPS يخدم بروحه لازم: سجل الـ A يوصّل للسيرفر، والمنفذين 80 و 443 مفتوحين. التفاصيل في [docs متاع Caddy](https://caddyserver.com/docs/automatic-https).

#### 4. التحديث بعدين

كل ما تدير تعديل وتبي تنشره: ادخل السيرفر، اسحب الكود الجديد، نزّل الـ dependencies، دير build، وعاود تشغيل التطبيق.

```bash
git pull
npm install
npm run build
pm2 restart my-app
```

#### 5. النسخ الاحتياطي

على Vercel المنصة شايلة هم السيرفر. على الـ VPS إنت اللي شايله. دير نسخة احتياطية دورية من الـ database ومن ملف `.env`، واحفظها برّا السيرفر.

#### خلّي الـ agent يمشي معاك

```text
I have a new Ubuntu VPS and SSH access. Walk me through deploying this app on it step by step: system updates, a non-root user, the firewall, Node.js, PM2, and Caddy with my domain. Explain each command before I run it.
```

اقرا كل command قبل ما يتنفذ. السيرفر متاعك، وأي غلطة فيه تتحسب عليك.

### أي واحد تختار؟

- **ابدا بـ Vercel** لو المشروع جديد وتبي الناس تجربه بسرعة.
- **روح لـ VPS** لو تبي تحكم كامل، أو عندك أكثر من مشروع وتبي تحطهم على سيرفر واحد، أو التكلفة الشهرية على المنصات كبرت.

---

## <a id="tools"></a>6. الأدوات والـ skills مع روابطها

### أدوات الـ AI في كتابة الكود

| الفئة | الأدوات |
|---|---|
| Chat | [ChatGPT](https://chatgpt.com)، [Claude](https://claude.ai) |
| App builders | [Lovable](https://lovable.dev)، [Bolt](https://bolt.new)، [v0](https://v0.app) |
| IDE | [Cursor](https://cursor.com)، [Windsurf](https://windsurf.com) |
| CLI / agents | [Claude Code](https://claude.com/product/claude-code)، [Codex](https://openai.com/codex)، [Gemini CLI](https://github.com/google-gemini/gemini-cli)، [OpenCode](https://opencode.ai)، [Antigravity](https://antigravity.google) |

اللي نستعمله أنا: Claude Code هو الأساسي، و Antigravity و Codex و OpenCode أحياناً.

### ثلاثة مفاهيم لازم تعرفها

| المفهوم | يعني | مثال من الورشة |
|---|---|---|
| Skill | تعليمات جاهزة، الـ agent يقراها وقت ما يحتاجها | `grill-with-docs` |
| MCP | يوصل الـ agent بأداة أو مصدر برّا | Context7، Playwright |
| Subagent | هو agent ثاني يخدم في سياق منفصل ويرجّع لك النتيجة | الـ `implement` |

### الـ skills متاع Matt Pocock

المصدر: [github.com/mattpocock/skills](https://github.com/mattpocock/skills)، وشرح التنزيل في [aihero.dev](https://www.aihero.dev/skills-setup-matt-pocock-skills).

| الـ skill | شن تدير |
|---|---|
| `setup-matt-pocock-skills` | تجهّز المشروع: الـ tracker، الـ labels، ومكان الـ docs. مرة وحدة لكل مشروع |
| `grill-with-docs` | تستجوبك على الخطة في جولات، وتكتب `GLOSSARY.md` والقرارات المهمة. [الشرح](https://aihero.dev/skills-grill-with-docs) |
| `grill-me` | نفس الاستجواب، بدون مشروع وبدون ملفات |
| `to-spec` | تحوّل المحادثة لـ spec وتنشره في الـ tracker |
| `to-tickets` | تقسّم الـ spec لـ tickets صغيرة، كل وحدة تعرف شن يسبقها |
| `implement` | تنفّذ ticket، وتراجعها، وتدير commit |
| `code-review` | تراجع التغييرات على محورين: Standards و Spec |
| `retro` | تراجع اللي صار بعد البناء، وتقترح تحسينات على إعدادات الـ agent |
| `handoff` | تكتب ملخص للمحادثة باش تكمل في session أو أداة ثانية |
| `diagnosing-bugs` | للـ bugs العنيدة |
| `prototype` | نموذج سريع يجاوب على سؤال في التصميم أو المنطق |
| `ask-matt` | **تقولّك أي skill تستعمل في وضعك.** ابدا بها كل ما تحتار. [الشرح](https://aihero.dev/skills-ask-matt) |

### باقي الـ skills اللي نستعملها

| الـ skill | نستعملها في | الرابط |
|---|---|---|
| impeccable | المواقع والتصميم | [impeccable.style](https://impeccable.style) |
| ui-ux-pro-max | البرزنتيشن وملفات الـ PDF | [GitHub](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) |
| emil-design-eng | الـ animations والـ transitions | [GitHub](https://github.com/emilkowalski/skills) |
| guard skills | مراجعة الكود: `clean-code-guard`، `test-guard`، `docs-guard` | [GitHub](https://github.com/amElnagdy/guard-skills) |
| delegate skills | توزيع الشغل بين الـ agents: `codex-delegate`، `opencode-delegate`، `agy-delegate` | [GitHub](https://github.com/amElnagdy/delegate-skills) |
| find-skills | **تدوّر لك على skill تناسب اللي تبي تديره** وتنزّلها | [GitHub](https://github.com/vercel-labs/skills) |

تبي تشوف skills أكثر؟ الدليل [skills.sh](https://skills.sh) فيه skills كثيرة من مصادر مختلفة.

### الـ MCP والـ plugins

| الأداة | شن تدير | الرابط |
|---|---|---|
| Context7 | تعطي الـ agent الـ docs المحدّثة للمكتبات، باش ما يخترعش APIs | [context7.com](https://context7.com) |
| Playwright | تعطي الـ agent browser خاص به، يفتح التطبيق ويفحصه | [GitHub](https://github.com/microsoft/playwright-mcp) |

### الكتابة بالصوت

| الأداة | شن تدير | الرابط |
|---|---|---|
| Wispr Flow | تحكي البرومبت بالصوت، وهو يكتبه في أي برنامج مفتوح قدامك | [wisprflow.ai](https://wisprflow.ai) |

### الأساسيات والنشر

| الأداة | الرابط |
|---|---|
| Git | [git-scm.com](https://git-scm.com) |
| Node.js | [nodejs.org](https://nodejs.org) |
| GitHub CLI | [cli.github.com](https://cli.github.com) |
| Vercel | [vercel.com](https://vercel.com) |
| Contabo | [contabo.com](https://contabo.com) |
| PM2 | [pm2.keymetrics.io](https://pm2.keymetrics.io/docs/usage/quick-start/) |
| Caddy | [caddyserver.com](https://caddyserver.com/docs/quick-starts/reverse-proxy) |

---

## <a id="sheet"></a>7. الخلاصة في صفحة وحدة

### مرة وحدة للمشروع

| المرحلة | اللي تطلبه من الـ agent | اللي يطلع |
|---|---|---|
| تجهيز المشروع | ينزّل Git و Node و Matt skills، وبعدها `setup-matt-pocock-skills` | مشروع فيه Git ومجلد `docs/agents/` |
| الـ PRD | تشغيل `grill-with-docs` والهدف `PRD.md` | الملف `PRD.md` |
| الخطة | يقرا الـ PRD ويكتب `plan.md` | الملف `plan.md` مقسّم لـ phases |
| التصميم | يطلّع directions بـ impeccable، وإنت تختار وتحسّن | الملف `DESIGN.md` والـ HTML النهائي |

### لكل phase

| الخطوة | اللي تطلبه من الـ agent | اللي يطلع |
|---|---|---|
| جلسة جديدة | تفتح session جديدة | سياق نظيف |
| الـ spec | تشغيل `to-spec` على الـ phase | الـ spec في الـ tracker |
| الـ tickets | تشغيل `to-tickets` | الـ tickets في الـ tracker |
| التنفيذ | تشغيل `implement` على كل ticket | كود، و commit لكل ticket |
| التأكد | الـ loop: typecheck و lint، بعدها `code-review`، بعدها الـ browser، بعدها تجربتك | كود متأكد منه |
| الحفظ | يدير commit، وإنت تعلّم على الـ phase في `plan.md` | الـ phase كملت |

### خمس قواعد

1. **الوضوح قبل الكود.** لو مش عارف شن تبي، الـ AI حا يخمّن.
2. **الملفات هي الذاكرة.** الـ PRD والـ plan والـ spec يبقوا، والمحادثة تروح.
3. **كل phase في session جديدة.**
4. **كل ticket بـ commit.** هذي شبكة الأمان.
5. **ما تكملش لين تتأكد.** الـ loop بعد كل phase، مش في آخر المشروع.

</div>
