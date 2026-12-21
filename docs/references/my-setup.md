# The user's Claude Code setup (main machine)

Read from `C:\Users\zubai\.claude` on 2026-12-21.

Use this for the "أدواتي" (my tools) slide. **Do not assume these are installed on the device you are working on.**

## What the user named as their daily tools

This is the list for the slide. Everything else below is background.

- **AI agents:** Claude Code is the main one. Antigravity, Codex and OpenCode are used sometimes.
- **Skills:**
  - Matt Pocock workflow
  - impeccable for websites and design
  - ui-ux-pro-max for presentations and PDFs
  - emil-design-eng for animations and transitions
  - the guard skills for code review
  - the delegate skills for work between agents
- **MCP / plugins:**
  - Context7
  - Playwright, which gives the agent its own browser
- **Deployment:** Vercel, and the user's own VPS from Contabo.

## Full inventory (user scope)

**Skills**
- **Matt Pocock:** setup-matt-pocock-skills, ask-matt, grill-with-docs, grill-me, grilling, domain-modeling, to-spec, to-tickets, implement, triage, wayfinder, to-questionnaire, handoff, prototype, tdd, diagnosing-bugs, improve-codebase-architecture, codebase-design, design-an-interface, resolving-merge-conflicts, writing-for-agents, writing-great-skills, code-review, research, teach, wait-what
- **Design:** impeccable, design-taste-frontend (taste-skill, "the anti-slop frontend skill"), ui-ux-pro-max, high-end-visual-design, minimalist-ui, industrial-brutalist-ui, stitch-design-taste, gpt-taste, redesign-existing-projects, image-to-code, imagegen-frontend-web, imagegen-frontend-mobile, brandkit, branding, logo-design, pick-ui-library, apple-design
- **Motion:** emil-design-eng, animate, animation-vocabulary, improve-animations, review-animations, find-animation-opportunities
- **Code quality (guard):** clean-code-guard, test-guard, docs-guard, wp-guard, woo-guard
- **Delegation:** codex-delegate, opencode-delegate, agy-delegate (Antigravity), delegate-setup, claude-handoff
- **Other:** context7-mcp, find-skills, full-output-enforcement, remotion-best-practices, earshot, real-sfx, real-sound, ask-sonner, wizard, synced

**Custom subagents**

A real example of a different model per role:
- `sincro-scout` (Haiku, read-only research)
- `sincro-implementer` (Sonnet, one ticket per agent)
- `sincro-reviewer` (Opus, reviews and fixes a phase)
- `sincro-wave` (Opus, medium effort)

The four `impeccable-*` agents belong to the impeccable skill.

**Plugins**
- **Enabled:** plannotator (review and annotate the AI's plan before it acts), playwright (turned on 2026-12-21), video analyzer
- **Installed but off:** superpowers, claude-mem, hyperframes

**MCP:** Context7.

## Building the deck on another device

- **ui-ux-pro-max** is the user's skill for presentations. It was **not copied** into this repo: it is a third-party skill with no license file, and this repo will go public. If it is not installed on your device, ask the user to install it before you build the deck, or ask how they want to proceed.
- The deck is a single Arabic RTL HTML file, so no other skill is required.
