# Portfolio v5

Independent static prototype. Earlier v3/v4 files are preserved. Open `index.html` directly, or serve the portfolio workspace with a static HTTP server. No installation or build step is needed. Images and fonts are local.

## Pick a mix

The top bar offers four complete starting points: الاستوديو / الليل / الأزرق / المانيفستو.

Each section also has four layout choices. Use **ركّب مزيجك** to choose independently across hero, products, featured projects, project cards, services, process, about, CTA, footer, and buttons. Font, color, and animated background each have four options too. The user has not selected a final mix.

Selections persist locally and are encoded in the `mix` URL parameter. **انسخ رابط مزيجك** copies that exact combination. **معاينة بدون الخيارات** hides the comparison controls; the floating mixer button stays available to restore them.

## What changed

- Approved monochrome portrait with actual moving, layered HTML interfaces around it. The nameplate and client-logo strip were removed.
- Four typography directions, with an editorial Noto Naskh Arabic / IBM Plex Arabic default and local Alexandria, Tajawal, and Plex alternatives.
- Featured projects use laptop/phone, tablet/phone, three-device, or panoramic compositions. Real project screenshots are paired with clearly labelled illustrative phone interfaces. Workflow cues and data packets animate between states.
- Other projects use four card matrices with hover and scroll arrivals.
- Four service-layout directions demonstrate website construction, checkout, connected operations, and AI handoff.
- A new five-step process keeps every step visible and animates the work progressing through them.
- Larger CTAs, four footer arrangements, social icons, four subtle live backgrounds, and a full-page mix panel.

## Motion

Native CSS, Canvas, Web Animations API, and one shared animation loop. Continuous scenes pause offscreen; hidden documents stop advancing their clocks. The header control pauses movement. Reduced motion provides static scenes with short state feedback. Manually selected project stages remain selected until replay.

Scroll affects the portrait and device depth without pinning sections or trapping scrolling. Data demos are illustrations, not live client data or claims about results.

## Social links

As explicitly requested, **TikTok, Instagram, and Facebook currently use mock example.com URLs**. Replace them in `data.js` under `social`. GitHub, LinkedIn, WhatsApp, and email were read from the current portfolio.

## Files

- `index.html`: primary structure, copy, navigation, and mixer shell.
- `data.js`: project facts, layout names, services, steps, and social links.
- `app.js`: component rendering, independent configuration, interactions, scroll and motion engines.
- `style.css`: typography, palette, shared controls, hero, and products.
- `sections.css`: devices, cards, services, process, about, CTA, footer, and mixer.
- `motion.css`: authored sequences and responsive layouts.
- `assets/`: self-hosted fonts and images; image provenance sits in metadata or adjacent JSON.
- `.impeccable/review/`: render evidence and verification results.

This is a comparison prototype; there is no backend, message submission, or publication step.
