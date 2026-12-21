# Portfolio v4

An independent redesign of v3. Open `index.html` directly in a browser; it also runs on any static HTTP server. All assets and fonts are local. No build step or package installation is required.

## Compare directions

The top comparison strip and portrait gallery switch the entire page's palette and hero portrait. The choice persists in this browser and can be linked explicitly:

- `index.html?direction=studio`: warm olive photographic portrait.
- `index.html?direction=mono`: monochrome photographic portrait.
- `index.html?direction=clay`: clay character and warm paper palette.
- `index.html?direction=vinyl`: vinyl character and charcoal/gold palette.

The strip and lower gallery are prototype-only review controls.

## Implemented changes

Centered portrait hero with native HTML orbit cards; compact interactive booking/inventory demos; three alternating project stories with framed screenshots and independently explorable animated explanations; filtered secondary-project rows; four visible services without pinned scrolling; clickable five-step process; documentary about section; concise contact strip and static footer.

Project figures and appointment/inventory interactions are clearly labelled illustrative demos. Product status and factual project claims come from v3. Contact links use the original WhatsApp number and email. No message is sent automatically.

## Motion and accessibility

The header pause button controls animation. Reduced-motion preferences default to static scenes. Animations pause offscreen, timers skip hidden documents, and manually selected project/process states remain selected. Buttons, links, menus and filters support keyboard access. Mobile navigation closes with Escape or after choosing a link.

## Files

- `index.html`: page structure and primary copy.
- `style.css`: four palette directions and responsive layouts.
- `app.js`: project/service rendering and local interactions.
- `assets/`: self-hosted fonts, screenshots, generated portrait assets, original photo, and source manifest.
- `DIRECTION.md`: the design brief used for this copy.
- `.impeccable/review/`: desktop/mobile and section captures.

The original `../v3/index.html` and `../v3/profile.jpg` were not edited.
