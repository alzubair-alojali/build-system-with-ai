# Handoff: workshop presentation and handbook

## Context

The user is running a 3-hour workshop on **2026-12-22** titled **بناء الأنظمة والتطبيقات بالذكاء الاصطناعي** (Building systems and apps with AI).

In the previous session the user and Claude agreed on all of the content. The previous session built nothing. The next job is to build the deliverables.

**The agreed content, in order, is in [docs/workshop-outline.md](docs/workshop-outline.md).** That file is the source of truth. It is written in Arabic, the language of the slides. Read it in full before doing anything else.

### Other files in this repo

**Reference notes, in `docs/references/`:**
- [portfolio-iterations.md](docs/references/portfolio-iterations.md): the AI-slop story, version by version, and how to view each version.
- [matt-pocock-skills.md](docs/references/matt-pocock-skills.md): notes on the Matt Pocock skills.
- [my-setup.md](docs/references/my-setup.md): the user's tools and skills on their main machine. Use it for the "my tools" slide. Don't assume these tools are installed on your device.

**Design rounds, in [assets/portfolio-iterations/](assets/portfolio-iterations/):** the user's real portfolio design rounds, v1-rejected through v6. They are the material for stage 4.

The user writes in Libyan Arabic. Reply in Arabic, and keep technical terms in English.

## What this repo is for

This folder (`C:\myWork\workshops\build-system-with-ai`) will be a **public repo**. It holds only:

1. **The presentation:** a single HTML deck, in Arabic, laid out right to left.
2. **A handbook:** a reference attendees read after the workshop. Its contents are listed at the end of the outline. The format is not decided yet; propose markdown that renders on GitHub unless the user wants something else.

The demo project (a debt notebook for small shops, دفتر الديون) lives in a **separate folder**. Do not build it here, and do not add checkpoints or demo code to this repo.

The folder is not a git repo yet.

## Decisions already made (don't reopen them)

**Audience and format**
- Audience: students and developers.
- Every attendee brings a laptop with an AI agent they pay for. Most use **Antigravity**, and the Matt Pocock skills work on it.
- Attendees may not have Git or Node installed. Their own agent installs them during setup.
- Attendees do not build a whole app. They learn the full method and apply the start of it: setup, PRD, plan, design, then one cycle on Phase 1. They finish the rest later with the handbook.

**Slide rules**
- No shell commands on any slide. The attendees' agents run every command.
- Deployment is covered in theory only: Vercel compared with a VPS (Contabo). There is no live deploy.

**The workflow is the user's own**, adapted from Matt Pocock's skills (https://www.aihero.dev/skills-setup-matt-pocock-skills). The steps:
1. `setup-matt-pocock-skills`
2. `grill-with-docs`, with a prompt that says the goal is `PRD.md`
3. `PRD.md`
4. `plan.md`, split into phases
5. Design
6. For each phase, in a new session:
   - `grill-with-docs` for phase X (optional)
   - `to-spec`
   - `to-tickets`
   - `implement`
   - review

**Choices left to each attendee**
- Ticket tracker: picked during setup (GitHub or local markdown).
- How to run subagents for `implement`.

**Design stage**
- impeccable produces HTML directions.
- The attendee picks one and iterates on it.
- Save `DESIGN.md` and the final HTML in the project.

**Code verification is limited to:**
- the code review skill
- typecheck and lint
- checking the frontend in a browser, through the agent or Playwright
- running the app and trying it

Leave out TDD, security reviews and secrets.

**Real example for the AI-slop section:** the user's portfolio design rounds.
- Copied into `assets/portfolio-iterations/` (v1-rejected through v6).
- The story is in `docs/references/portfolio-iterations.md`.
- The live site is alzubair.dev.
- Take screenshots from these files for the slides.

## How to build the deck

- The user builds presentations and PDFs with the **ui-ux-pro-max** skill. It is not in this repo and may not be installed on your device. If it is missing, ask the user before you start.
- The deck is Arabic and RTL, so check that the Arabic fonts and the bidi layout are correct.
- The workflow map (slide 9) comes back at the start of each practical stage, with the current stage highlighted.
- The repo QR code goes at the start and the end.

## Open items to raise with the user

1. **"Prompt before vs now" (slide 6):** no real example yet. Ask for one from the user's own work.
2. **AI-slop skill:** earlier the user mentioned "a skill to remove the AI slop" without naming it. `taste-skill` (design-taste-frontend) is installed and describes itself as the anti-slop skill, while the user named impeccable for design work. Confirm which one to cite.
3. **Handbook format:** confirm markdown, or another format.
4. **Before the repo goes public:** `assets/portfolio-iterations/` holds the user's photos, contact details and client project names. Ask the user whether to keep all of it.
5. **Timing:** the time split in the outline is a draft. Two parts carry the most risk: the grill, and installing Git and Node.

## What the previous session changed outside this repo

It enabled the Playwright plugin in `C:\Users\zubai\.claude\settings.json`, so `playwright@claude-plugins-official` is now `true`. It takes effect in new sessions. Check that it works before the workshop.

## Next step

The user will now describe how they want the presentation built. Wait for those instructions, then build the deck in line with `docs/workshop-outline.md`.
