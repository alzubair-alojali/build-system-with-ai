---
name: Alzubair Portfolio v5
description: Four independently mixable Arabic portrait-orbit systems; no final preset selected.
colors:
  bg: '#f7f8f4'
  surface: '#edf0e7'
  paper: '#ffffff'
  ink: '#20261f'
  muted: '#5c6559'
  line: '#d7ddd1'
  accent: '#dce69b'
  accent-ink: '#28311e'
  strong: '#263321'
  dark: '#20271f'
  on-dark: '#f7f8ee'
  theme-2-bg: '#191d1b'
  theme-2-surface: '#252b26'
  theme-2-paper: '#2c322c'
  theme-2-ink: '#f5f3e9'
  theme-2-muted: '#bdc5b7'
  theme-2-line: '#414a3f'
  theme-2-accent: '#dfce8f'
  theme-2-accent-ink: '#292b1e'
  theme-2-strong: '#e3d6a0'
  theme-2-dark: '#101511'
  theme-2-on-dark: '#f6f4e9'
  theme-3-bg: '#f5f7fc'
  theme-3-surface: '#e7edf8'
  theme-3-paper: '#fff'
  theme-3-ink: '#142d5c'
  theme-3-muted: '#506181'
  theme-3-line: '#cfdaee'
  theme-3-accent: '#bfd4fb'
  theme-3-accent-ink: '#153777'
  theme-3-strong: '#234fba'
  theme-3-dark: '#173b92'
  theme-3-on-dark: '#f7f9ff'
  theme-4-bg: '#f2ede4'
  theme-4-surface: '#e7ded0'
  theme-4-paper: '#fffaf1'
  theme-4-ink: '#30261f'
  theme-4-muted: '#6f5a48'
  theme-4-line: '#d4c7b5'
  theme-4-accent: '#b64725'
  theme-4-accent-ink: '#fff8ee'
  theme-4-strong: '#9f3b20'
  theme-4-dark: '#30261f'
  theme-4-on-dark: '#fff7eb'
  process-line: '#56624b'
  process-muted: '#c0c9b5'
  process-accent: '#dce69b'
  cta-blue: '#244fba'
  cta-blue-ink: '#f9fbff'
  cta-warm-emphasis: '#efba90'
  cta-muted: '#d1d8c8'
typography:
  display:
    fontFamily: Noto Naskh Arabic, serif
    fontSize: clamp(58px,6.4vw,88px)
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: '0'
  headline:
    fontFamily: Noto Naskh Arabic, serif
    fontSize: clamp(38px,4.5vw,62px)
    fontWeight: 600
    lineHeight: 1.25
  title:
    fontFamily: Noto Naskh Arabic, serif
    fontSize: 38px
    fontWeight: 600
    lineHeight: 1.3
  body:
    fontFamily: IBM Plex Sans Arabic, sans-serif
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.85
  label:
    fontFamily: IBM Plex Sans Arabic, sans-serif
    fontSize: 12px
    lineHeight: 1.7
  type-2-display:
    fontFamily: Alexandria, sans-serif
    fontSize: clamp(45px,5.1vw,72px)
    fontWeight: 600
    lineHeight: 1.45
    letterSpacing: '0'
  type-2-display-mobile:
    fontFamily: Alexandria, sans-serif
    fontSize: clamp(31px,7.5vw,48px)
    fontWeight: 600
    lineHeight: 1.6
    letterSpacing: '0'
  type-2-body:
    fontFamily: IBM Plex Sans Arabic, sans-serif
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.85
  type-3-display:
    fontFamily: Tajawal, sans-serif
    fontSize: clamp(52px,5.8vw,82px)
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: '0'
  type-3-display-mobile:
    fontFamily: Tajawal, sans-serif
    fontSize: clamp(39px,9vw,58px)
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: '0'
  type-3-body:
    fontFamily: Tajawal, sans-serif
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.85
  type-4-display:
    fontFamily: IBM Plex Sans Arabic, sans-serif
    fontSize: clamp(50px,5.8vw,80px)
    fontWeight: 600
    lineHeight: 1.45
    letterSpacing: '0'
  type-4-display-mobile:
    fontFamily: IBM Plex Sans Arabic, sans-serif
    fontSize: clamp(36px,8.6vw,53px)
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: '0'
  type-4-body:
    fontFamily: IBM Plex Sans Arabic, sans-serif
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.85
rounded:
  control: 8px
  demo: 12px
  card: 14px
  stage: 16px
  phone: 27px
  pill: 30px
  preset: 5px
  filter: 6px
  photo: 10px
spacing:
  control-gap: 14px
  control-x: 24px
  card: 30px
  section: 84px
  section-tablet: 66px
  section-mobile: 54px
components:
  button-primary:
    backgroundColor: '{colors.ink}'
    textColor: '{colors.bg}'
    rounded: '{rounded.control}'
    padding: 14px 24px
  button-outline:
    backgroundColor: transparent
    textColor: '{colors.ink}'
    rounded: '{rounded.control}'
    padding: 14px 24px
  button-pill:
    backgroundColor: '{colors.ink}'
    textColor: '{colors.bg}'
    rounded: '{rounded.pill}'
    padding: 14px 31px
  button-arrow:
    backgroundColor: '{colors.ink}'
    textColor: '{colors.bg}'
    rounded: '{rounded.control}'
  project-card:
    backgroundColor: '{colors.paper}'
    textColor: '{colors.ink}'
    rounded: '{rounded.card}'
  product-demo:
    backgroundColor: '{colors.paper}'
    rounded: '{rounded.demo}'
    padding: 20px
---

# Design System: Alzubair Portfolio v5

## Overview

**Creative North Star: "A developer and his work in motion"**

The approved monochrome portrait sits among living interfaces, followed by real client screens and explanatory diagrams. Arabic editorial display type, precise hardware construction, spacious headings and direct first-person copy give the work a recognizable human author.

This is an implemented comparison system. Four complete presets and ten independent four-way component groups coexist with four font, palette and background options; no final mix has been selected. Paper/ink, charcoal/gold, cobalt/white and warm ink/orange are alternative systems. The mixer is a review surface with browser persistence and shareable URL settings. This continues the selected portrait-orbit direction from v4, not a newly chosen catalog world.

**Key Characteristics:**

- Arabic RTL with locally hosted type and readable small labels.
- Monochrome portrait, original client screenshots and explicitly illustrative interfaces.
- Independently selectable geometry, typography, theme and background.
- Depth explains relationships; pause and reduced motion preserve readable states.

## Colors

Four token sets share semantic roles. Unprefixed primitives describe theme 1; theme-2, theme-3 and theme-4 record the corresponding source overrides. Runtime components bind to the active CSS custom properties.

### Primary

- **Paper and olive ink:** pale paper, green-black ink and quiet citron accent; strong green carries links and emphasized display text.
- **Charcoal and gold:** dark backgrounds and surfaces with pale text and muted gold controls; native color scheme changes to dark.
- **Cobalt and white:** cool paper, blue ink, pale blue accents and a strong cobalt structural color.
- **Warm ink and orange:** sand paper and brown ink with burnt-orange emphasis and light text on accent controls.

### Neutral

Background is the page field; surface separates service/product/footer regions; paper supports floating interfaces and cards. Ink is primary text, muted is supporting text, line is structural separation, and dark/on-dark support inverse regions. Keep the active theme's role assignments together. The CTA-muted token supports secondary copy on dark contact surfaces.

Project scenes retain olive, blue and sand case palettes, with explicit dark-theme overrides. Physical device cases and embedded screenshots have their own materials. Process accents remain olive across themes. The centered blue CTA deliberately uses its own cobalt field regardless of page theme. Warm-theme dark CTA variants 1 and 4 use the lighter warm-emphasis token for legible large display text. Ambient light uses a radial gradient; the laptop keyboard uses a hardware gradient. Both are native materials here.

**The Independent Mix Rule.** Keep section geometry, type, palette and ambient background independent; a preset is a convenient combination, never the only valid system.

## Typography

**Display Font:** Noto Naskh Arabic, serif fallback. **Body Font:** IBM Plex Sans Arabic, sans-serif fallback. All fonts are local WOFF2 assets with swap loading.

The default display uses Naskh's editorial rhythm (hero weight 500, normal headings 600). Type option 2 uses Alexandria display with Plex body; option 3 uses Tajawal throughout and a 700-weight hero; option 4 uses Plex throughout. These alter width and rhythm as implemented, rather than substituting one family into identical hero sizing.

### Hierarchy

- **Display:** default hero follows the frontmatter clamp and a two-line composition. Between 651-1649px the CSS clamp becomes 58px-78px at 5.6vw; the large-screen rule reaches 96px. Narrow-screen rules and fitHeroHeadline() reduce the measured first line to available width after fonts and layout settle.
- **Headline:** section titles follow the frontmatter clamp; tablet treatment is 48px and compact titles reach 39px.
- **Title:** product headings use the recorded title role; featured headings are 46px and service headings 39px. Variants deliberately change emphasis.
- **Body:** hero and CTA copy use 18px, service/about copy 17px and product descriptions 15px. Paragraph line heights usually range from 1.8 to 1.9.
- **Label:** small statuses and illustrative notices use the label role; navigation, tags and phase controls commonly use 13-15px. No uppercase or tracking convention is imposed on Arabic. Latin names and email use bidirectional isolation where needed.

**The Readable Arabic Rule.** Preserve the two-part hero headline and its first-line fitting behavior; keep ordinary interface text at least 12px and primary copy at 15-18px. Preserve literal whitespace after line breaks where variants remove those breaks, so Arabic words remain separate.

## Layout

RTL document flow with centered bounded containers: content width is min(1240px, viewport minus 88px), while the wide header uses min(1400px, viewport minus 72px). Normal sections have the recorded section spacing. Hero and device stages are intentional scene canvases with local clipping.

Responsive source boundaries are 1180, 1050, 900, 650 and 375px, plus a 1650px large-screen treatment. At 900px content gutters reduce to 24px per side; at 650px they become 18px. At 375px the wide container uses 12px gutters. Section spacing steps through the recorded tablet/mobile values. Mobile navigation is disclosed by its menu control, headings and tools stack, project grids collapse, and process layouts explicitly reset desktop spans. Featured laptop sizes are additionally bounded above 900px and in the 901-1180px range.

Product columns may be balanced or weighted; project galleries may be regular, large, flexible or overlapping. All services remain in document flow. Mobile compositions preserve variant differences through ordering, grouping and device proportions without inherited desktop grid spans. No pinned scroll sequence is used.

## Elevation & Depth

Structural borders and tonal sections coexist with diffuse interface shadows. Floating hero objects, product demos and the service browser use the active theme shadow; hardware uses its own contact shadows and blurred stage ground. Orbit scale, occlusion, z-index, rotation and scroll depth are structural parts of this world. Shadows are soft, not hard offsets.

### Shadow Vocabulary

- **Default interface:** 0 18px 46px -24px #26332138.
- **Dark interface:** 0 22px 45px -20px #0008.
- **Blue interface:** 0 18px 46px -24px #1f418d38.
- **Warm interface:** 0 18px 46px -24px #573e2538.
- **Mixer overlay:** 0 20px 70px -25px #0008.

A shared requestAnimationFrame clock drives orbit, visible scene depth, project staging and ambient Canvas. Background choices are fine ellipses, moving radial light, calm sinusoidal waves and connected bezier threads. CSS sequences show assembly, commerce, connected operations and human-reviewed AI output; WAAPI handles finite entrances and layout movement. Automatic project phases advance every 3.1 seconds, but a manually selected phase holds until replay. Scene visibility and document state gate ongoing work. Pause freezes ongoing motion; reduced motion removes decorative animation and depth while retaining readable states and feedback.

Authored reveals (650-900ms), project FLIP (360ms) and phone transitions (up to 650ms) exceed the direction brief's general UI-transition target. These are observed timings, not a new universal timing prescription.

**The Explanatory Depth Rule.** Use depth to connect interfaces, devices and workflow states; retain manual phase selection, immediate pause and readable reduced-motion diagrams.

## Shapes

Preset controls (5px), filters (6px), photo containers (10px), demos, cards and scene wells use distinct corners from the frontmatter, with circular icon controls and an optional pill button treatment. Hardware is intentionally different: laptop screen corners are 13px/3px, tablet corners 17px, phone shell 27px and phone inset 22px. Responsive tablet and phone constructions adjust their own geometry. Do not normalize these physical forms into one radius. Hero variant 3 uses tighter interface corners and an angled rectangular aura; variant 4 uses a full-width rectangular ground. Fine SVG connectors, rounded chips and soft ground ellipses recur.

## Components

### Buttons

Direct, large controls. Base minimum height is 54px with a 14px gap, 14px/24px padding and 8px corners. Primary uses ink on background; hover switches to strong and lifts 3px, active returns and scales to .975. Large hero controls reach 62px; the desktop contact control reaches 74px.

Four independent treatments: (1) solid and clear; (2) transparent outlined primary; (3) 30px pill corners and wider inline padding; (4) a separate accent arrow compartment. The fourth treatment reserves inline space rather than covering text; the mobile header keeps its icon inline. Reduced motion removes hover transforms.

Keyboard focus is a 3px outline offset by 5px using the contextual focus-ring property, falling back to strong. Process uses process-accent; dark contact uses on-dark; light contact variant 2 uses strong; cobalt contact variant 3 uses its light text color. Inverted footer variant 4 and the preset bar use the page background color for contrast.

### Navigation, Chips and Review Controls

Header links, circular motion/menu controls and WhatsApp action share the active theme. Mobile navigation is disclosed by the menu control. Filters have a filled ink/background selected state; project tags and service tags remain distinct from filters. Variant controls show four labeled alternatives with aria-pressed states. The mixer has a 365px desktop overlay, bounded mobile insets, scrolling options and a fixed action area. Selections persist in localStorage and the mix URL; clean preview hides comparison controls and reset restores the default mix. No input-field component exists in this build.

### Cards / Containers

Project cards use paper, a thin line border and 14px corners; hover strengthens the border and reveals the action. Product cards use surface and 30px padding with inset paper demos (20px padding, 12px corners and diffuse shadow). Booking and stock demos are explicitly illustrative with selected/count feedback. Service visuals retain illustrative labels. Client screenshots retain original colors.

### Independent Variant Inventory

Each row lists options 1-4 in source order. Review choices may be combined across columns.

| Group | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- |
| Hero | Live orbit | Interface belt | Construction space | Cinematic depth |
| Products | Balanced pair | Weighted feature | Open panels | Alternating product strip |
| Featured | Laptop/phone | Tablet/phone | Three screens | Panoramic scene |
| Projects | Three-column gallery | Large cards | Flexible matrix | Overlapping cards |
| Services | Connected paths | Four workshops | Alternating order | Service matrix |
| Process | Project strip | Workshop board | Journey line | Connected stages |
| About | Story/photo | Wide portrait | Personal notes | Copy first |
| CTA | Large start | Open invitation | Blue field | Reversed composition |
| Footer | Contact directory | Studio | Open links | Large signature |
| Buttons | Solid | Outlined | Pill | Separate arrow |

### Portrait, Device and Process Scenes

Four HTML interfaces orbit the approved monochrome portrait; front objects remain below facial features. Featured scenes use real laptop/tablet screenshots and an explicitly illustrative phone, with messages, validation and outcomes. Three phase buttons select a stable explanatory state; replay resumes sequencing. All five delivery steps remain visible with artwork; active treatments accompany the sequence without hiding copy. The footer uses SVG social icons and supports a larger signature treatment. Three example.com social destinations are authorized placeholders to replace before production.

## Do's and Don'ts

### Do:

- **Do** preserve the selected monochrome portrait and original colors inside client screenshots.
- **Do** keep all four services and five process steps visible in normal scrolling.
- **Do** retain independent four-way options, pressed states, keyboard focus and shareable mixes.
- **Do** use the source responsive rules and headline fitting when changing Arabic copy.

### Don't:

- **Don't** treat one preset as an approved final identity.
- **Don't** replace hardware corners with one universal card radius.
- **Don't** add the removed portrait nameplate or client-logo strip.
- **Don't** present illustrative interfaces or placeholder social destinations as verified production artifacts.
