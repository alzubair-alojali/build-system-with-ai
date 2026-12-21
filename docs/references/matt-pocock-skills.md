# Matt Pocock skills: reference notes

The previous session summarised these pages on 2026-12-21:
- https://www.aihero.dev/skills-setup-matt-pocock-skills
- https://aihero.dev/skills-ask-matt
- https://aihero.dev/skills-grill-with-docs

Re-check them if something looks off.

## The official chain (Matt's)

`grill-with-docs → to-spec → to-tickets → implement → code-review → retro`

- `to-spec` replaced the older `to-prd`. `wayfinder` replaced `pathfinder`.
- Run `setup-matt-pocock-skills` once per repo, before any other skill.

## The user's version (what the workshop teaches)

The user's version differs from Matt's: it adds `PRD.md` and a phased `plan.md`. See [workshop-outline.md](../workshop-outline.md), slide 9.

## Skills worth naming

| Skill | What it does |
|---|---|
| `setup-matt-pocock-skills` | Sets up one repo so the other skills know how it works. It asks for the issue tracker (GitHub, GitLab, local markdown under `.scratch/`, or other), labels and domain docs. It writes `docs/agents/*.md` and an "Agent skills" block in `CLAUDE.md` or `AGENTS.md`. |
| `ask-matt` | Recommends which skill to use next. Useful for attendees after the workshop. |
| `grill-with-docs` | Interviews you about a plan, one round at a time. It writes agreed terms to `GLOSSARY.md` and hard-to-reverse decisions to ADRs in `docs/adr/`; everything else stays in the conversation. It depends on `grilling` and `domain-modeling`. |
| `grill-me` | The same interview, without a repo and without writing files. |
| `to-spec` | Turns the conversation into a spec. |
| `to-tickets` | Publishes the work as tickets in the chosen tracker. |
| `implement` | Builds one ticket at a time. |
| `implement-spec` | Runs the whole ticket graph in parallel. It is **not installed** on the user's main machine. |
| `code-review` | Reviews the change. |
| `retro` | Feeds lessons from the build back into the agent's setup. |
| `wayfinder` | Maps efforts too big for one session. |
| `triage` | The way in for bug reports and incoming requests. |
| `handoff` | Moves the context to a new session, tool or person. |
| `prototype` | A throwaway prototype to answer a design or logic question. |

## Moving between phases

The router (`ask-matt`) suggests one of: continue, `/clear`, `handoff`, a subagent, or `/compact`. `/compact` is the default.
