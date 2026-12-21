# Portfolio v6

Static prototype. Earlier versions (v1–v5) are untouched. Serve the `prototypes` folder
(`.claude/launch.json` → "prototypes") and open `/prototypes/v6/index.html`. No build step.

## Review panel
The round button at the bottom-left (لوحة التصميم) opens the panel:
- **10 duotone palettes** (3 are dark: كحلي وكريمي، جرافيت وليموني، قهوة وعنبري).
- **4 type pairings** (Naskh / Alexandria / Plex / Tajawal; Instrument Serif for Latin numbers).
- **4 directions for every section**: header, hero, products, featured, gallery, services,
  process, about, contact, footer. Each section also has an inline 1 to 4 switch.
- **Background motion** (6 options: none, soft halo, flowing lines, grid that follows the
  cursor, orbits, contour lines), in `js/bg.js`.
- The owner's picks from 2026-11-18 are the defaults: header 1, hero 1, products 3,
  featured 3, gallery 4, services 1, process 1, about 1, contact 4, footer 3.
- Choices persist in the browser and in the `mix` URL parameter
  (`palette.type.header.hero.products.featured.projects.services.process.about.cta.footer.bg`).
- "معاينة نظيفة" hides all review tools.

## Pages
`index.html` · `projects.html` · `project.html?slug=…` · `prompts.html` · `prompt.html?n=27` · `tools.html`.
Header, footer and contact section follow the chosen directions on every page.

## Content status
- Clients, projects, products and services come from v3–v5 and `docs/content-brief.md`.
- **Prompts and tools are sample content** (marked "محتوى تجريبي" in review mode). Replace in `js/data.js`.
- TikTok / Instagram / Facebook links are still the authorised example.com placeholders.
- Phone screens, product apps and service scenes are illustrative UI, not live data.

## Files
- `js/data.js` content · `js/core.js` state, header/footer, review panel, motion engine
- `js/parts.js` devices, unified project card, product phones, service scenes
- `js/home-a.js` hero / products / featured · `js/home-b.js` gallery / services / process / about / contact
- `js/pages.js` inner pages · `css/*.css` matching styles

## Motion
One shared rAF clock; scenes only run while on screen; CSS scenes pause off-screen;
`prefers-reduced-motion` gets static, readable states.
