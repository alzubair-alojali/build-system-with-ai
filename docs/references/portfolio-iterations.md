# Portfolio design iterations: the story for the AI-slop section

These are the user's real design rounds for their portfolio site, alzubair.dev. They are copied from `C:\myWork\my-portfolio\prototypes` into [assets/portfolio-iterations/](../../assets/portfolio-iterations/).

Use them for the stage 4 slides. They show two things:
- the same AI and the same skills give look-alike results;
- taste and several iterations are what make the difference.

## How to view them

- **v1–v5:** open `index.html` directly in a browser.
- **v6:** needs a static server, because it loads several pages and scripts. Run `python serve.py` from `assets/portfolio-iterations/`, then open `http://127.0.0.1:5173/v6/index.html`.
- **Screenshots:** take them with Playwright or the agent's browser.

## The rounds

| Version | What was tried | Outcome |
|---|---|---|
| **v1-rejected** | Six homepage directions built in parallel, one per direction, by two models. Claude built `01-printed`, `02-live-systems` and `03-name`; GPT built `04-chapters`, `05-sentence` and `06-dressed`. Each followed a taste-skill direction sheet. The brief's top rule was "must never look like AI slop or like other normal portfolios". | **All six rejected** as "really, really bad". |
| **v2** | Second round with a new brief that lists what went wrong. Each model (Claude, GPT) built three directions, one per design skill: `A-impeccable`, `B-taste` and `C-uiux` (ui-ux-pro-max). Same brief, three skills, two models, so six pages. | No pick. It led to a single direction in v3. |
| **v3** | One single-page direction, "الزبير — أبني منظومات ومواقع للشركات". | Became the base that v4 redesigned. |
| **v4** | Independent redesign of v3: centered portrait hero with live interface cards orbiting it. Four full colour treatments in one layout: studio, mono, clay and vinyl. | Kept the monochrome portrait idea. |
| **v5** | A "mix" prototype: four complete starting points, four layout options for each section, plus four fonts, four colours and four animated backgrounds. The combination is shareable in the URL. | No final mix chosen yet. |
| **v6** | A review panel: 10 duotone palettes, 4 type pairings, 4 directions for every section, and 6 background motions. The owner's picks on 2026-11-18 became the defaults. | **Approved.** |

**After v6:** the real site was built from it. The portfolio repo has the commit `d2e5da0 Build the site from the v6 design` (2026-11-18, Next.js 16). The live site is alzubair.dev.

## Read-outs for the slides

- **v1 to v2:** six directions from the best design skills still looked like AI work, and all were rejected. That is the "same AI, same skills, same result" point.
- **v2:** one brief through three skills and two models gives the clearest side-by-side of how alike, or how different, the outputs come out.
- **v4 to v6:** the owner's own taste narrowed the choice step by step, from whole directions, to palettes, to per-section choices. That is what "iterate until it's yours" looks like.
- **The brief files** show the human feedback that drove each round: [v1-rejected/BRIEF.md](../../assets/portfolio-iterations/v1-rejected/BRIEF.md) and [v2/BRIEF.md](../../assets/portfolio-iterations/v2/BRIEF.md). The v2 brief quotes the rejection reasons: crowded, unclear who he is, bad colours, wrong alignment.

## Before the repo goes public

These files contain the user's photos, contact details and client project names. Ask the user before making the repo public.
