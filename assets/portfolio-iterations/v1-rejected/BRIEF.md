# Prototype brief — alzubair.dev homepage directions

You are building **one self-contained HTML file**: a full homepage prototype for one design direction. Six directions are being built in parallel by different people, and the site owner will open all six and pick the look he likes. So each file must be **finished-looking, complete and distinct**, not a sketch.

The owner's top requirement, in his words: it must **never look like AI vibe-coding or AI slop, and must not look like other normal portfolios**. It must look professional and new.

Read these before building (all paths relative to the project root `C:\myWork\my-portfolio`):
- `.taste-skill/kit/SKILL.md` — the taste method and **house rules**. Follow the run (steps 1–10) and every house rule. The kit's scripts are in `.taste-skill/kit/scripts/`, references in `.taste-skill/kit/references/`.
- Your direction sheet: `.taste-skill/<direction-id>/sheet.md` (named in your assignment). Adopt it: idea engine, composition, hero blueprint, section blueprints, motion. Its typefaces are Latin; use the **Arabic typeface assigned to you below** for all Arabic text, and the sheet's Latin face (via Google Fonts) only for Latin words and digits if it pairs well.
- `docs/research/portfolio-research.md` — research on what converts clients and on AI-slop tells (sections 2.2, 3 and 6 matter most).
- `docs/content-brief.md` and `GLOSSARY.md` — the agreed content and vocabulary.

## Who and what

- **Alzubair (الزبير)**, a developer in **Benghazi, Libya**. Domain: `alzubair.dev`.
- He builds, for companies (mostly Libyan): **business systems (منظومات)** — warehouse, booking, point-of-sale, school/university systems; **company websites**; **online stores**; **AI automation**.
- He also builds **his own SaaS products** (two, both launching now, each with its own landing page elsewhere).
- He is a content creator (TikTok, Facebook, Instagram) and shares free AI **prompts** and small **tools**.
- Primary visitor: a **Client** (business owner, mostly in Libya, often on a phone). Secondary: a **Follower** from social media.

## Language and direction

- The page is **Arabic, right-to-left**: `<html lang="ar" dir="rtl">`. Write Arabic as Arabic (simple modern standard Arabic, first person "أنا", short sentences), never as translated English.
- Use CSS logical properties (`margin-inline-start`, `padding-inline`, `inset-inline-end`, `text-align: start`). Flip directional arrows for RTL; don't flip logos or play icons.
- Arabic text: `letter-spacing: 0` always (tracking breaks letter joins; ignore any tracking a sheet gives for display type when the text is Arabic), body line-height 1.6–1.8, no opacity/rgba on Arabic text colour, no uppercase.
- Wrap embedded Latin (brand names, `alzubair.dev`, emails, phone numbers) in `<bdi>` or `<span dir="ltr">`. Use **Western digits (0–9)**.
- A language link `EN` in the nav (it can point to `#`; the English version is not part of this prototype).

## Layout

- The owner wants the design **centred on the screen**: one centred page container with equal outer margins at every width. Inside it, text is start-aligned (right) by default; centre-align at most one moment. Do not read "centred" as the AI-default hero (centred headline + pill badge + two buttons); that combination is banned.
- **Mobile first** — most Clients arrive on phones. The phone layout is its own composition (check 390px).

## Required prototype controls (both required)

1. **Light / dark mode toggle.** Default follows `prefers-color-scheme`; the toggle overrides it. Both modes must be fully designed (not an inverted afterthought) and pass contrast.
2. **Colour switcher**: 3 or 4 named palettes for this direction (the dealt palette is the first). Each palette defines **both** a light and a dark variant. Switching updates CSS custom properties on `:root` instantly.

Put both controls in one small, plain, fixed panel at the bottom-start corner (or in the nav), labelled in Arabic (e.g. "الوضع" and "الألوان"), with swatches named in Arabic. It is a prototype control: keep it quiet and flat (no glass, no blur, no pill-shaped floating nav, no shadow at rest). Persist the choice in `localStorage` wrapped in try/catch; the page must render correctly without it.

## Content (write the full content; nothing thin)

Nav: wordmark **الزبير** · المشاريع · البرومبتات · الأدوات · one action **كلّمني على واتساب** · EN.

Sections, in this order (the order is agreed; the composition of each comes from your sheet):

1. **Hero.** `h1`: **أبني منظومات ومواقع للشركات** — supporting sentence directly under it: **وأبني منتجاتي الخاصة بنفس الطريقة. من بنغازي، لكل ليبيا.** One primary action: WhatsApp.
2. **My products (منتجاتي)** — two products, both with status **قيد الإطلاق** (launching) and a launch date of نوفمبر 2026. For each: name, one sentence (what it does, for whom), why I built it (2–3 sentences), a real-looking interface fragment built in HTML (see imagery), and a link **شوف صفحة المنتج** to its own landing page (`#`). SAMPLE names (owner will replace): **حجزلي** — online booking for clinics and salons; **مخزوني** — simple stock and sales for small shops.
3. **Featured Projects (مشاريع مختارة)** — each told as a short story: client → the problem (how they worked before) → what I built → what changed → interface fragment. The owner asked that **each featured project gets its own uniquely designed section** (not cards in a grid). SAMPLE projects (owner will replace; never present numbers as business statistics):
   - Warehouse system for a food distribution company in Benghazi — before: stock counted on paper and Excel, two warehouses never agreed; after: one live stock for both warehouses, monthly count done in an afternoon.
   - Booking system for a dental clinic in Tripoli — before: phone calls and a paper notebook, double bookings; after: patients book online, the reception sees the day at a glance, a reminder message the day before.
   - School system for a private school in Benghazi — before: grades and attendance in separate spreadsheets; after: teachers enter grades once, parents get the report.
   - (optional 4th) Online store for a clothing shop — cash on delivery, orders arrive on the owner's phone.
   Then a link **كل المشاريع** to `#projects`.
4. **Services and starting prices (الخدمات والأسعار)** — prices are "يبدأ من", excluding domain and hosting (say so):
   - موقع شركة — 1,200 د.ل
   - متجر إلكتروني — 3,000 د.ل
   - منظومة (مخازن، حجوزات، نقاط بيع، مدارس وجامعات) — 4,000 د.ل
   - أتمتة بالذكاء الاصطناعي — 1,500 د.ل
   Add one honest line: كل مشروع له سعره حسب حجمه — هذا أقل سعر نبدأ منه.
5. **How I work (طريقة الشغل)** — 1) a call to understand your idea; 2) price offer and agreement; 3) I build in parts and show you after each part; 4) launch; 5) **3 months free maintenance: I fix any bug or malfunction for free** (new features are separate). Order shown by position or a real `<ol>`, never "01/02/03" labels.
6. **About (مين أنا)** — real-photo slot (the owner has a real photo; use a clearly marked placeholder frame or a drawn stand-in, never a stock face or AI face), Benghazi, short first-person text. SAMPLE text (owner will replace): how he started building, and one belief, e.g. "أفضل منظومة هي اللي الموظف يفهمها من أول يوم بدون دورة تدريبية."
7. **Contact (تواصل)** — WhatsApp primary (`https://wa.me/218000000000?text=` + URL-encoded Arabic prefilled message: "السلام عليكم، عندي مشروع: [نوع المشروع] — الميزانية التقريبية: — الموعد:"), email as a small secondary line `hello@alzubair.dev` with click-to-copy and a visible "تم النسخ" state, and the promise **أرد خلال 12 ساعة — العطلة الجمعة**.
8. **Footer** — TikTok, Facebook, Instagram links (handles `@alzubair`, no follower numbers), links to البرومبتات and الأدوات (for followers), `alzubair.dev`, year 2026. Make it a designed close, not a sitemap.

Never invent proof: no testimonials, client logos, ratings, follower/user/revenue numbers, "trusted by", or stats rows.

## Banned (in addition to the kit's house rules)

- Purple/indigo, blue-purple gradients, any gradient, glows, glassmorphism/blur panels, shadows on resting things, emoji, icon-topped feature cards, rows of identical cards, bento grids, stat rows, count-up numbers, pill badge above the headline, styled accent word in a headline, tiny tracked uppercase labels, eyebrow labels, monospace (except real code), 01/02/03 numbering, hairline rules and 1px outlined boxes, skill bars, tech-logo walls, typewriter text, particle backgrounds, floating round WhatsApp bubble.
- The "second wave" of AI tells: cream ground + serif + terracotta; near-black + one neon accent; newspaper hairlines and columns; mono meta strings "A · B · C"; arrows on every link.
- Generic Arabic copy: نحوّل أفكارك إلى واقع · حلول رقمية متكاملة · شغوف · تجربة مستخدم سلسة · في عالم اليوم المتسارع · بأحدث التقنيات · فريق من المحترفين · نصنع الفرق. And the English list in research §2.2.
- Arabic fonts Cairo, Tajawal, Almarai (they read as the Arabic default).

## Imagery

The strongest pictures this subject has are **its own interfaces**: build real interface fragments in HTML/CSS (a warehouse stock table with real Libyan product names and quantities that add up, a booking day view, a POS receipt, a grade sheet, a store order on a phone) with the attribute `data-ui` on their root, in the page's palette. The kit counts these toward the picture floor. You may also use real archival pictures of Benghazi found with `node .taste-skill/kit/scripts/assets.mjs "<query>"` (credit them in the footer), if network is available. No stock photos of people, no AI images, no fake dashboards of grey bars.

## Motion — required, rich and purposeful

The owner explicitly wants the site to feel **alive and amazing** with animation and motion graphics. Give it:
- the direction's **signature move**, built from the idea (not a generic fade);
- **one live thing** the visitor can do (see the kit, step 4), made from the subject;
- staggered entrances per section part (heading, text, picture), feedback on every control, at least one moving picture (an interface fragment that runs, a drifting picture);
- interface fragments that *run* (orders arriving, stock changing, a receipt printing) are encouraged.
Rules: transform and opacity only; never hide content if JS fails (add the hidden state from JS); full `prefers-reduced-motion` fallback. Vanilla JS is fine; if you use a library, load it from cdnjs with an exact version (e.g. `https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js`). Fonts from Google Fonts only. Everything else inline in the one file.

## Gates

Run from the project root:
```
node .taste-skill/kit/scripts/lint.mjs <your-file>
node .taste-skill/kit/scripts/inspect.mjs <your-file> --out .taste-skill/inspect/<your-id>
```
Fix every FAIL; treat each WARN as wrong unless you can defend it in one sentence. Open the screenshots it saves (1440, 768, 390) and critique them with `.taste-skill/kit/references/critique.md`; fix the top problems; repeat (three rounds at most). Check dark mode and at least two palettes visually too (you can add `?theme=dark&palette=2` URL params support to make this easy — recommended).

## Boundaries

- Write **only** your one HTML file (and, if needed, assets under `prototypes/<you>/assets/<your-id>/`), plus inspection output under `.taste-skill/inspect/<your-id>/`. Do not edit any other file, do not touch the other prototypes, docs, or the kit.
- Do not commit anything.

## Report (your final message)

1. File path. 2. The idea sentence ("On this page, X becomes Y") and the live thing. 3. The palettes (names) and how dark mode is handled. 4. Signature move and other motion. 5. Gate results (last lint + inspect output summary, FAIL/WARN counts) and your last critique score; anything that still falls short. 6. Every SAMPLE item the owner must replace. 7. Any rule you could not satisfy and why.
