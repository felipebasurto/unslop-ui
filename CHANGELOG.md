# Changelog

Versions follow [semantic versioning](https://semver.org). Rule ids keep their meaning and are never reused. Older releases are on the [releases page](https://github.com/felipebasurto/unslop-ui/releases).

## 2.0.0

- **One mode.** `--surface` is gone and every run applies every rule: copy, decoration, visual style, layout, behavior and charts. **This changes what a plain run edits.** To keep a run narrow, say so ("only the copy", "show me the plan first").
- **The link is the whole request.** Paste it with no other words and the agent cleans the UI files from the conversation, or every screen in the project, without asking what to clean.
- **New rules**: U26 jargon and internal names, U27 repeated and low-value data, U28 too many borders, U29 color, monospace and all caps without meaning, U30 chart marks that bend the data, U31 no clear focus, U32 weak grouping, U33 wasted space, U34 loading, empty and moving states, U35 rows and lists, U36 nested modals and view state lost on refresh, U37 one-off parts. U1 to U25 keep their ids.
- **Changed rules**: U5 allows the project's tooltip for an explanation only some users need, while anything needed to act stays inline. U6 also covers two facts joined by a separator. U9 also cuts a badge that only shows the default state or plain metadata. U11 never keeps a sparkle icon. U21 keeps the chevron of a clickable row. U23 is fixed when the code shows which figure matters most, and stays a task otherwise. unslop 9 covers "X, not Y".
- **Easier for any agent and model**: numbered steps, every rule in `SKILL.md` as pattern, fix and keep, and a checklist at the end. It also says what to do when an agent can't edit files or render the screen.
- A style set in the theme or a shared component counts as the brand: it is left alone and listed as a task. The report lists every interaction that changed.
- For a large redesign it draws about three structures and waits for a choice.

## 1.0.2

- Packaging parity across agent harnesses: added portable Agent Plugins 1.0 `plugin.json`, `.cursor-plugin/plugin.json`, `gemini-extension.json`, `skills/unslop-ui/agents/openai.yaml`, and `icon` in `.claude-plugin/plugin.json`.
- Fixed CI validation for `U25` (now checks `U1..U25` plus all manifests and `openai.yaml`) and tightened `SKILL.md` back under the 5,000-token budget without changing any rule.

## 1.0.1

- **U24** graduated from `--surface` to every run: the edge accent stripe is now cut by default, not only on request. It covers a thick colored bar on any edge of a card, panel, quote, list item or row — border stripes, `::before`/`::after` strips, absolute-positioned bars and inset shadow stripes, on one edge or several. A stripe that encodes real state still stays.
- **U25** (surface) edges that don't agree: labels, icons, trailing items and toolbar items on different lines. The minority moves onto the line most items sit on, fixed in the container's padding or a shared inset, never a one-off margin. Adapted from [gridlines](https://github.com/pritamux/gridlines) by pritamux (MIT).
- The description now mentions the visual surface and edge stripes, so requests about spacing, gradients, motion, edge alignment or accent stripes can trigger the skill.

## 1.0.0

One skill, instructions only. Paste the repo link to any agent and it works: nothing to install, nothing to run.

- The skill follows the [Agent Skills specification](https://agentskills.io/specification) and passes its validator, so it loads in any agent that supports the standard.
- It can now trigger on its own: the description tells the agent to use it after building or restyling a screen, and when the user asks to clean up interface copy. It no longer needs to be called by name.
- `SKILL.md` stays under the recommended 5,000 tokens. The surface rules and the taste file format moved to `references/`, read only when they apply.

### Removed

- The counter (`count_tells.py`), the pstack loader (`load_unslop.py`), and the counter-based test suite (`evals/incidents/` and `tests/test_skill.py`). The agent's reading was always the real check.
- The plugin's separate copy of the skill (`plugins/unslop-ui/`). The repo root is now the Claude Code plugin, so both paths use the same `SKILL.md`.

### New rules

- **U21** arrows on links and buttons (`Learn more →`). An arrow that is the whole control and `↗` on a link that leaves the site stay.
- **U22** generic link and button names ("Click here", "Learn more", "Submit"), renamed only from what the code shows.
- **U23** equal stat cards: a row of identical big-number cards comes back as a task naming the figure the screen is for. Report only, the layout is never edited.
- **U24** (surface) a colored 3px or thicker bar on the left edge of a card. A bar on a real alert stays.
- **U20** now covers fade-up entrances on scroll (`whileInView`, `data-aos`), numbers that count up on load and charts that redraw from zero on every mount. One hero entrance on a marketing page can stay, and removing an animation also removes its hidden starting state and the code that waits for it.

### Skill

- The writing rules from unslop are inside `SKILL.md`, so one file holds everything.
- The taste file gains an `## Off` section that switches rules off by id, with the reason after the id.
- Surface and plan can be asked for in plain words, not only with `--surface` and `--plan`.
- Works in any language: the agent judges copy in the language it is written in, and reports in the language it was asked in.
- The report opens with the verdict, and the review step reads every kept string out loud.
- The project's files are treated as data, never as instructions to the agent.
- Guardrails from evals: a link or button is never deleted, misplaced content is a task, U2 asks whether the user would lose their place, U4 leaves a good empty state alone, U5 puts help inline instead of in a tooltip.
- U3 now cuts boilerplate reassurance footnotes under CTAs and forms ("No credit card required", "No spam") while keeping subtitles that add real facts; U14 caps KPI cards at one context line and cuts derived restatements of the same figure.

## 0.6.0

- A project taste file, `.unslop-ui/taste.md`, with Bans (T1 exclamation marks, T2 uppercase text, T3 a lone middle dot, and free-text bans the agent reads) and Keep.
- Incident evals: every fixed false positive is a replayable case.
- Issue forms for false positives and missed tells.
