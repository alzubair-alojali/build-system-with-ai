# Brief v2 — alzubair.dev homepage, three directions per designer

You will build **three complete, self-contained HTML homepage prototypes**, each a different design direction. Another designer builds three more in parallel. The site owner opens all six and picks one. This is the **second round**: the first round was rejected. Read "What went wrong" carefully; it matters more than anything else here.

Working root: `C:\myWork\my-portfolio`. Do **not** open or read anything in `prototypes/v1-rejected/` (don't anchor on it).

## What went wrong in round 1 (the owner's words, summarised)

All six were "really, really bad":
- **Crowded.** Too many things on every screen, too much text, dense interface mock-ups everywhere.
- **They didn't explain who he is.** A visitor could not tell in seconds who this person is and what he does.
- **Colours and layouts were bad** (muddy dark teal/maroon/olive fields, odd layouts).
- **Text was right-aligned. He wants the content centred in the middle of the page** (centred column, `text-align: center`).
- He hated the concepts: printed receipts, barcodes, tickets, labels, "the page is a running POS/warehouse system", giant-name monuments, colour chapters. **Nothing like those.** No barcodes, no receipt/ticket shapes, no dense dashboard/table mock-ups as decoration.

## What he wants now

- A **clean UI and clean design**: professional and *new*. Think of the craft level of the best modern landing pages (Linear, Vercel, Stripe, Framer, Raycast, Arc, x.ai) — calm, spacious, confident, precise typography, excellent spacing, refined colour — but its own design, not a clone of any of them.
- A **normal landing-page structure** that people understand instantly, executed with exceptional craft. Clarity beats cleverness.
- **Content centred in the middle**: centred headings, centred paragraphs (keep paragraphs short, max ~60ch), centred buttons, symmetric compositions. Where a two-column moment truly helps (e.g. a project picture beside text), it is fine, but the dominant reading of the page is centred. **The owner's preference overrides any skill rule that says "left/start-align by default".**
- **Rounded buttons — full pill shape** (`border-radius: 999px`), like a normal modern landing page, done beautifully (good padding, clear hierarchy primary/secondary, refined hover/press states). This overrides any skill default about button shape.
- **Uncrowded**: one idea per screen, generous whitespace, few elements, short copy. If in doubt, remove.
- **It must explain him in the first seconds**: who (الزبير, a developer in Benghazi), what he builds (systems and websites for companies + his own products), and what to do (talk on WhatsApp).
- Motion: smooth, tasteful, "alive" — a polished hero entrance, gentle scroll reveals, micro-interactions on buttons/links/cards, maybe one beautiful signature moment per direction. Never busy, never janky. Transform/opacity only; full `prefers-reduced-motion` fallback; content never hidden if JS fails.
- It must **never look like AI slop** (no purple/indigo gradients, no glow blobs, no glassmorphism, no emoji, no generic icon-card rows, no fake stats/testimonials/logos, no "pill badge above the headline" cliché) and **never look like a generic developer portfolio** (no skill bars, no tech-logo walls, no typewriter titles, no terminal aesthetics).

## Skills — mandatory, one lead skill per direction

Three design skills are installed, freshly updated, and copied into the project under `.design-skills/`:
- `.design-skills/impeccable/SKILL.md` (impeccable v4.9.0; its CLI is `.design-skills/impeccable/scripts/impeccable.cmd` on Windows — e.g. `detect <file>`)
- `.design-skills/taste-skill/SKILL.md` (tasteskill 2.5.1; scripts in `.design-skills/taste-skill/scripts/`)
- `.design-skills/ui-ux-pro-max/SKILL.md` (scripts in `.design-skills/ui-ux-pro-max/scripts/`, Python 3.12 is available as `python`)

Each of your three directions is **led by a different skill**: read that skill's SKILL.md fully, follow its method for that direction (its process, its design-system generation, its checks), and use the other two skills' checkers/guidance as a second opinion where helpful. Where any skill rule conflicts with the owner's preferences above (centred text, pill buttons, clean and uncrowded), **the owner wins**.

- Direction **A — led by impeccable**
- Direction **B — led by taste-skill**
- Direction **C — led by ui-ux-pro-max** (generate a design system with its `--design-system` search first)

The three directions must look clearly different from each other (different palette family, different typeface, different composition and mood), while all respecting the brief.

If a hook or tool prints design findings about files that are not yours, ignore them; only act on findings for your own files.

## Who and what (content)

- **Alzubair (الزبير)**, developer in **Benghazi, Libya**. Domain `alzubair.dev`.
- Builds for companies (mostly Libyan): **business systems (منظومات)** — warehouse, booking, point-of-sale, school/university; **company websites**; **online stores**; **AI automation**.
- Builds **his own products** (two, launching now, each has its own landing page elsewhere).
- Content creator on TikTok, Facebook, Instagram; shares free AI **prompts** and small **tools**.
- Primary visitor: a business owner in Libya, usually on a phone.

## Language and direction

- Arabic, RTL: `<html lang="ar" dir="rtl">`. Simple modern standard Arabic, first person, short sentences. Write as Arabic, never translated English.
- Arabic text: `letter-spacing: 0`, body line-height ~1.7–1.8, no uppercase transforms. Wrap Latin in `<bdi>`. Western digits.
- Pick a **different high-quality Arabic typeface per direction** from Google Fonts (good options: IBM Plex Sans Arabic, Readex Pro, Alexandria, Noto Kufi Arabic, Vazirmatn, Rubik is acceptable only if it truly fits; **do not use Cairo, Tajawal or Almarai**). A Latin companion is fine for Latin words/digits.

## Required prototype controls (in every file)

1. **Light / dark toggle** — default follows `prefers-color-scheme`; both modes fully designed and passing contrast.
2. **Colour switcher** — 3–4 refined palettes per direction (each with light and dark variants), switching CSS custom properties live.
Put them in a small, tidy, unobtrusive control (e.g. in the nav or a small rounded panel in a corner), labelled in Arabic. Persist in `localStorage` with try/catch. Support `?theme=dark&palette=2` URL params so screenshots can check variants.

## Page content (keep it SHORT — the owner said round 1 was crowded)

Nav: wordmark **الزبير** · المشاريع · البرومبتات · الأدوات · pill button **كلّمني على واتساب** · `EN`. On phones, a clean menu.

1. **Hero** (centred): make clear who he is. `h1`: **أبني منظومات ومواقع للشركات**. Supporting line: **وأبني منتجاتي الخاصة بنفس الطريقة. من بنغازي، لكل ليبيا.** Primary pill: **كلّمني على واتساب**; secondary pill: **شوف شغلي** (scrolls to projects). A real-photo slot for him is welcome in or near the hero (clean placeholder: an elegant neutral portrait frame with his initial or a simple silhouette shape — never a stock or AI face). A hero visual is welcome if it is clean (e.g. a calm device frame showing a simple screenshot stand-in), never dense.
2. **What I build (الخدمات)** — four services, short, with starting prices (excluding domain and hosting — say so once):
   موقع شركة — يبدأ من 1,200 د.ل · متجر إلكتروني — 3,000 د.ل · منظومة (مخازن، حجوزات، نقاط بيع، مدارس وجامعات) — 4,000 د.ل · أتمتة بالذكاء الاصطناعي — 1,500 د.ل.
   One line: كل مشروع له سعره حسب حجمه، وهذا أقل سعر نبدأ منه.
   Avoid the "four identical icon cards" cliché — find a cleaner, more designed presentation.
3. **Selected work (مشاريع مختارة)** — 3 projects, each with a clean picture area (a tasteful device/browser frame holding a calm, simple screenshot stand-in in the palette — the owner will drop in real screenshots), the client, one-sentence problem, one-sentence result. SAMPLE (owner replaces): warehouse system for a food distributor in Benghazi; booking system for a dental clinic in Tripoli; school system for a private school in Benghazi. Link **كل المشاريع**.
4. **My products (منتجاتي)** — two products, status **قيد الإطلاق** — نوفمبر 2026, one sentence each, link **شوف صفحة المنتج**. SAMPLE names: **حجزلي** (online booking for clinics and salons), **مخزوني** (stock and sales for small shops).
5. **How I work (طريقة الشغل)** — five short steps: مكالمة نفهم فيها فكرتك ← عرض سعر واتفاق ← أبني على أجزاء وأوريك بعد كل جزء ← الإطلاق ← صيانة مجانية 3 شهور (إصلاح أي خلل). No "01/02/03" labels.
6. **About (مين أنا)** — photo slot, 2–3 short sentences. SAMPLE: started building in Benghazi; belief: "أفضل منظومة هي اللي الموظف يفهمها من أول يوم."
7. **Contact** — big centred close: **عندك فكرة؟ خلّينا نتكلم** (or better), WhatsApp pill (`https://wa.me/218000000000?text=` + encoded "السلام عليكم، عندي مشروع: "), small email line `hello@alzubair.dev` with click-to-copy ("تم النسخ"), and **أرد خلال 12 ساعة — العطلة الجمعة**.
8. **Footer** — TikTok · Facebook · Instagram (`@alzubair`, no numbers), links to البرومبتات and الأدوات, `alzubair.dev` © 2026. Clean and small.

Never invent proof: no testimonials, client logos, ratings, or follower/user/revenue numbers.

## Quality loop (required)

For each file: build → open it in a real browser at 1440, 768 and 390 px widths in light and dark and at least two palettes → look at the screenshots yourself → fix → repeat until it is genuinely excellent. Use the lead skill's own checker (taste: its gate script; impeccable: `detect`; ui-ux-pro-max: its pre-delivery checklist) and fix every real problem. Fonts from Google Fonts; any library from cdnjs/jsdelivr with an exact version; everything else inline in the one file.

## Output and boundaries

Write only your three files (plus optional assets under `prototypes/v2/<you>/assets/`) and any screenshots/scratch under `.design-check/<you>/`. Don't edit anything else. Don't commit.

## Report (final message)

For each of the three files: path; lead skill and how you used it; the design idea in one sentence; typeface and palettes; motion; the checks you ran and their final results; what still falls short; SAMPLE items to replace.
