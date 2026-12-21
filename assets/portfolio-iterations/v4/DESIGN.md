---
name: "Alzubair Portfolio v4 — exploratory system"
description: "Arabic portrait-led portfolio with four implemented directions for comparison."
colors:
  studio-bg: "#f7f7f2"
  studio-surface: "#eeeee5"
  studio-paper: "#fffefa"
  studio-ink: "#22291f"
  studio-muted: "#61665b"
  studio-line: "#d9dcd0"
  studio-brand: "#3b5234"
  studio-accent: "#e9b95f"
  studio-soft: "#e6eadc"
  studio-dark: "#202a23"
  studio-on-dark: "#faf9f1"
  mono-bg: "#f8f8f6"
  mono-surface: "#eaeae7"
  mono-paper: "#fff"
  mono-ink: "#222321"
  mono-muted: "#61625e"
  mono-line: "#d8d9d4"
  mono-brand: "#30332d"
  mono-accent: "#d9e4b3"
  mono-soft: "#e8ebdf"
  mono-dark: "#202220"
  clay-bg: "#f5f0e6"
  clay-surface: "#eae3d5"
  clay-paper: "#fffbf2"
  clay-ink: "#2d3528"
  clay-muted: "#5e624c"
  clay-line: "#d8d5c4"
  clay-brand: "#52603b"
  clay-accent: "#e2ac74"
  clay-soft: "#e8e8d5"
  clay-dark: "#303c2a"
  vinyl-bg: "#242624"
  vinyl-surface: "#2e312d"
  vinyl-paper: "#343831"
  vinyl-ink: "#f5f3e9"
  vinyl-muted: "#c0c4b6"
  vinyl-line: "#474c40"
  vinyl-brand: "#dccb8d"
  vinyl-accent: "#dccb8d"
  vinyl-soft: "#373e30"
  vinyl-dark: "#1a1d18"
  vinyl-on-dark: "#f5f3e9"
  case-olive-bg: "#e7ebdc"
  case-olive-brand: "#455b36"
  case-olive-soft: "#d8e0ca"
  case-olive-text: "#263321"
  case-blue-bg: "#e8eef1"
  case-blue-brand: "#436575"
  case-blue-soft: "#d4e1e8"
  case-blue-text: "#243b46"
  case-sand-bg: "#eee7da"
  case-sand-brand: "#77603e"
  case-sand-soft: "#e2d5bd"
  case-sand-text: "#403527"
  process-muted: "#b7c0b2"
  process-line: "#4c5646"
  process-accent: "#d7dea8"
typography:
  display:
    fontFamily: "Readex Pro, sans-serif"
    fontSize: "clamp(36px, 4.2vw, 60px)"
    fontWeight: 600
    lineHeight: 1.5
  headline:
    fontFamily: "Readex Pro, sans-serif"
    fontSize: "clamp(30px, 3.1vw, 44px)"
    fontWeight: 600
    lineHeight: 1.5
  title:
    fontFamily: "Readex Pro, sans-serif"
    fontSize: "26px"
    fontWeight: 600
    lineHeight: 1.55
  body:
    fontFamily: "IBM Plex Sans Arabic, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.8
  label:
    fontFamily: "IBM Plex Sans Arabic, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.8
  label-small:
    fontFamily: "IBM Plex Sans Arabic, sans-serif"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.8
rounded:
  control: "8px"
  filter: "6px"
  illustration: "10px"
  card: "14px"
  case: "16px"
spacing:
  icon-gap: "12px"
  card-padding: "17px"
  grid-gap: "40px"
  case-gap: "60px"
  section: "76px"
  section-tablet: "60px"
  section-mobile: "50px"
components:
  button-primary:
    backgroundColor: "{colors.studio-brand}"
    textColor: "{colors.studio-bg}"
    rounded: "{rounded.control}"
    padding: "12px 23px"
  button-accent:
    backgroundColor: "{colors.studio-accent}"
    textColor: "{colors.studio-ink}"
    rounded: "{rounded.control}"
    padding: "12px 23px"
  filter-selected:
    backgroundColor: "{colors.studio-soft}"
    textColor: "{colors.studio-brand}"
    rounded: "{rounded.filter}"
    padding: "7px 16px"
  demo-card:
    backgroundColor: "{colors.studio-paper}"
    rounded: "{rounded.card}"
    padding: "{spacing.card-padding}"
---

# Design System: Alzubair Portfolio v4

## Overview

**Creative North Star: "Portrait and working interfaces"**

A centered portrait and working interfaces establish a personal, practical Arabic portfolio. Quiet paper surfaces, olive accents, restrained corners, and fine rules frame the live examples. Readex Pro headings pair with IBM Plex Sans Arabic body text in an RTL document.

Studio, mono, clay, and vinyl are implemented comparison directions. Their shared geometry and behavior are the system recorded here; none is the user’s confirmed final identity. The descriptive north star below summarizes the shipped composition rather than declaring a selected catalog world.

**Key Characteristics:**
- Arabic RTL with proportioned heading and body faces.
- Portrait cutouts paired with live HTML demonstrations.
- Fine separators and compact rounded controls.
- Four coordinated palette and portrait directions.
- Visible-only explanatory motion with manual control.

## Colors

Paper and olive provide the studio base; monochrome, warm clay, and charcoal vinyl recast the same semantic roles. The frontmatter preserves the source CSS values, including the later clay muted-color override.

### Primary

Each direction’s `brand` colors heading emphasis, primary actions, selected controls, and small interface details. Studio uses forest olive; mono uses graphite; clay uses moss; vinyl uses pale brass. Each direction’s `accent` supports the contact action. Accent text remains studio ink, including in vinyl.

### Secondary

Olive, blue, and sand case palettes remain local to the three project demonstrations. Their background, brand, soft, and text roles stay constant when the shared portrait direction changes. The dark process panel has its own muted, line, and accent colors.

### Neutral

For each direction, `bg` is the page canvas, `surface` is the inset or section field, and `paper` is the raised interface surface. `ink` and `muted` supply text hierarchy; `line` separates content; `soft` groups small illustrations. `dark` supports process and contact sections. Studio `on-dark` is inherited by mono and clay; vinyl overrides it and uses the dark color scheme.

**The Coordinated Direction Rule.** Switch portrait and shared semantic palette together; preserve component geometry across the four comparison directions.

## Typography

**Display Font:** Readex Pro, sans-serif fallback.
**Body Font:** IBM Plex Sans Arabic, sans-serif fallback.

Both families are loaded locally. Heading weights are predominantly semibold; body text is regular with medium and semibold controls. Numeric inventory and process counters use tabular figures or a deliberate LTR run where observed.

### Hierarchy

- **Display:** Frontmatter hero role; at widths of at least 1600px it becomes 64px. At 900px it is 46px; at 680px it becomes `clamp(30px,7.2vw,44px)` with 1.6 line height; at 375px it is 28px.
- **Headline:** Frontmatter section-heading role; mobile section headings use 30px and 1.55 line height. Case titles use `clamp(29px,3vw,41px)` at 1.55, then 30px at 1.5 on mobile.
- **Title:** Product title role in frontmatter; service titles use 23px, process titles 28px. Mobile values are 23px, 20px, and 24px respectively, with an 18px service title at the smallest breakpoint.
- **Body:** Base role in frontmatter. Hero supporting text uses 18px with a 620px maximum width, then 14px with a 330px maximum on mobile. Main case and about paragraphs use 16px, then 14px on mobile. Service paragraphs use 15px, then 13px.
- **Label:** Desktop navigation uses the frontmatter label role. Supporting labels use the label-small role (12px); footer text is 12-13px on desktop and 12px on mobile. Direction controls, process steps, booking controls, and illustrative interface labels also retain a 12px minimum after the final cascade. Their containers reflow to accommodate the text.

**The Two Arabic Voices Rule.** Use Readex Pro for display and headings, IBM Plex Sans Arabic for reading text and controls.

**The Readable Label Rule.** Keep labels at or above 12px, including illustrative interfaces; grow or reflow the container instead of shrinking text.

## Layout

The desktop container is centered at `min(1200px,calc(100% - 80px))`. At 1150px and below it becomes `calc(100% - 56px)`; at 680px it uses `calc(100% - 36px)`. Section padding follows the frontmatter desktop, tablet, and mobile steps. Product/work transitions intentionally use 45px spacing.

The sticky header is 82px tall, 72px at 900px, and 68px at 680px. The direction bar precedes it in document flow. The mobile menu opens under the header in two columns. Scroll offsets are 100px and 85px on mobile.

Products use two outer columns and two inner columns; inner content stacks at 900px, then the outer layout becomes one column and inner pairs return at 680px. Cases alternate `.86fr / 1.14fr` column proportions with 60px gaps; tablet cases use `.9fr / 1.1fr`, then stack copy above visual on mobile. Secondary work rows and service grids collapse from two columns to one. About copy moves above its photo on mobile. The portrait gallery changes from four columns to two; the footer changes from three columns to two with a full-width identity row.

The centered hero stage is 385px tall, 420px on wide screens, and 360px at 900px. At 680px it returns to 385px with a larger portrait; at 375px it grows to 405px. Mobile interface cards move below the face: order/site offsets are 195px/183px, then 210px/202px at the narrow breakpoint. Build and note accents are hidden. The mobile comparison controls form a two-column, two-row grid. The five process steps use a three-column grid over two rows with 10px vertical and 6px horizontal gaps; connecting lines are hidden. These final overrides supersede earlier compact-row declarations.

## Elevation & Depth

Depth is local and soft. Fine borders and tonal surfaces organize the main page; floating hero cards, product demos, the laptop, and the planning sheet carry ambient shadows. Small illustration rotations and a metallic gradient on the laptop base are native to the implemented world.

### Shadow Vocabulary

- **Floating interface:** `0 12px 35px -18px #18291945`; vinyl substitutes `0 15px 40px -20px #0009`.
- **Product demo:** `0 10px 30px -22px #1c261c60`.
- **Device:** `0 14px 24px -17px #15231e77`.
- **Planning sheet:** `0 16px 32px -20px #000a`.
- **Store receipt:** `0 12px 20px -15px #15251a55`.
- **Mobile menu:** `0 18px 22px -22px #0005`.

**The Local Lift Rule.** Reserve soft shadows for floating interface examples, physical previews, and the planning sheet; ordinary page sections use tonal changes and rules.

## Shapes

Controls use the control radius, filters the filter radius, product and hero cards the card radius, and case surfaces the case radius from the frontmatter. Case surfaces reduce to 12px on mobile. About photos use 8px corners; service art and gallery shells use 10px. Small diagram parts use 3-6px corners; selector controls use 6px and message surfaces use 8px. Former 5px and 7px control corners have been aligned to those existing steps. Circular forms are reserved for icon buttons, process numbers, swatches, and status dots. Borders are generally one pixel; the selected portrait receives a two-pixel inset outline.

## Components

### Buttons

Primary and accent buttons are compact, semibold inline controls with a 12px icon gap, 52px minimum height, and the frontmatter padding. Small buttons are 43px tall with `9px 17px` padding. Hover lifts the button 2px; active returns it to rest. Text links move their arrow 4px left. Icon buttons are 42px circles with a fine border and tonal hover. Global keyboard focus is a three-pixel brand outline with five-pixel offset. Mobile hero buttons are 46px tall; contact buttons are 49px tall.

### Chips

Work filters have 38px minimum height and a soft selected fill. Direction controls use `aria-pressed`, a six-pixel radius, and inverse selected colors. Gallery selection uses the same pressed state with its own outline. These are selectors, not arbitrary status badges. Direction swatches reuse the existing studio brand, mono paper, clay accent, and vinyl accent colors.

### Cards / Containers

Demo cards use paper, card padding, card corners, and the product-demo shadow. Orbiting cards share that material but use the floating-interface shadow. Case surfaces use their own local palette, clip their laptop and explanation, and use the case radius. Service rows use a divider and normal flow rather than a separate enclosing card. Mobile product demos grow to a 280px minimum height with 12px padding (10px at 375px). Booking times retain 12px labels and a 38px minimum button height; status text wraps. Store illustrations use a vertical product/receipt arrangement in a 205px-tall field, with receipt detail rows hidden. Automation diagrams use vertical flow with horizontal source/result labels. Gallery labels reserve 100px of height, rising to 116px at the narrow breakpoint.

### Navigation

The header has a one-pixel lower rule. Desktop links reveal a two-pixel brand underline on hover. Mobile links are a two-column open panel; selecting a link, clicking outside, or pressing Escape closes it. Footer links underline on hover.

### Portrait and explanatory scenes

Case client attribution follows the case heading rather than introducing it; it is muted metadata, separated by a 12px top margin. Generated photographic gallery treatments are labelled as photographic portraits, without implying an unaltered original photo.

A transparent portrait sits centrally with live HTML cards on either side. The gallery and top control both switch the portrait and palette; the query parameter and local storage retain the direction. The real about photo starts grayscale and becomes color on hover.

Case scenes crossfade and translate with blur removal; opacity transitions take .45s, transform .6s, and filter .5s. Automatic phases advance every 3600ms when visible. The planning process advances every 8000ms with a .7s authored sheet build. Manual selection holds the chosen phase or step. Hero cards float on 8s and 9s cycles; service diagrams carry their own signal animation. The shared easing is `cubic-bezier(.16,1,.3,1)`.

A global motion button pauses animation. Intersection observation at a .25 threshold pauses offscreen scenes; background tabs suspend automatic advancement. Reduced motion disables transitions and animations, disables smooth scrolling, starts case explanations in the completed phase, and preserves manual controls. Reduced-motion preferences continue to suppress CSS animation even if the motion button is toggled.

## Do's and Don'ts

### Do:
- **Do** preserve RTL reading order and logical spacing.
- **Do** use the direction’s semantic colors for shared components.
- **Do** retain visible focus, pressed states, manual scene steps, and the motion switch.
- **Do** keep service content in normal document flow.
- **Do** reflow comparison controls, process steps, and miniature art around readable labels.

### Don't:
- **Don’t** treat an exploratory portrait direction as the user’s selected identity.
- **Don’t** rasterize the live interface cards or cover the face with them on mobile.
- **Don’t** shrink any interface or illustration label below 12px; reflow its container instead.
- **Don’t** replace real project imagery or the documentary about photo with fabricated evidence.


Not canonized or repaired: no outstanding small-text exception remains. The final hook audit reports zero unsuppressed findings; its scoped child-wrap padding false positive and literal typing-indicator pulsing-dot exception do not establish reusable design rules. Product code was not changed by this documentation refresh.
