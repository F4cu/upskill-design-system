---
title: "Agentic moments"
sources:
  - .claude/commands/*.md
  - .claude/agents/adversarial-reviewer.md
  - docs/decisions/007-verified-component-loop.md
  - docs/decisions/016-layout-output-review-path.md
  - scripts/docs-check.js
# clock reset 2026-12-02: ADR-007 amendment text moved the run ledger to .claude/run-ledger.json (ADR-015 amendment); this page names the ledger without a path, still accurate. Case-study note no longer cites ROADMAP.md
  - scripts/sense.js
  - scripts/sense-component.js
  - .claude/agents/docs-scribe.md
# clock reset 2026-07-10: four commands gain deterministic-gate steps (PR #58); moment invariants in the table are unchanged, still accurate
# clock reset 2026-07-13: sense.js change was STATUS_QUO rendering only (checklist table, compact maturity lists); stage derivation and checklist semantics unchanged, still accurate
# clock reset 2026-07-21: layout-generation.md's inline-style column-fill wording changed (grow/minWidth/maxWidth props); this page describes moment invariants, not layout-file prop syntax, still accurate
# clock reset 2026-07-23: adds docs-scribe rubric summary + declares .claude/agents/docs-scribe.md as a source (was referenced in prose but not gated); see docs/11-self-improving-loops.md
# clock reset 2026-07-23: ADR-007 promoted proposed→accepted (exit condition met: Accordion 2026-07-09, 12 ledger runs) — status flip + amendment only, loop mechanics unchanged, page still accurate
# clock reset 2026-10-02: tokens-author Conventions gains a bullet (component dimension without a token → size primitive + named device alias, never raw px); this page doesn't list the convention bullets, still accurate
# clock reset 2026-10-02: /layout-generation validation text now names the Button emphasis-by-context check (ADR-024); loop mechanics unchanged, still accurate
# clock reset 2026-10-06: figma-variable-push.md example path swapped (button.ghost deleted → button.danger.default); moment behaviour unchanged, still accurate
# rewritten 2026-10-07: Stage 1 bullet names the API proposal checkpoint that /component-scaffold and /add-component gained (ADR-026)
# clock reset 2026-10-07: /figma-cli gains a Plugin API pitfalls list; this page names the command and its role only, still accurate
# clock reset 2026-10-07: parent-variant rule for nested state (TextField Has error) added to ADR-026, components.md Figma line and /figma-cli pitfalls; this page names /figma-cli and its role only, still accurate
# clock reset 2026-10-07: /figma-cli pitfalls gain the variant drag-out note; TextField set id updated in ADR-026; this page names /figma-cli and its role only, still accurate
# clock reset 2026-10-07: validate-metadata.js and lib.js share the package-export component set (#98); this page doesn't describe how validators define a component, still accurate
# rewritten 2026-10-08: Eval mode paragraph for /add-component --eval and /review-component --eval (harness-ablation Arm 2: guard, auto-approved API proposal, no visual checkpoint, no branch/PR)
# clock reset 2026-10-09: ADR-007 amendment (ADR-029) records a risk-triggered reviewer for /add-component; the command change ships in a later PR and the loop still runs as this page describes, still accurate
# clock reset 2026-10-09: three command files repoint the component set from CLAUDE.md to AGENTS.md (ADR-029); the moments index, MCP table and loop rules this page cites stay in CLAUDE.md, still accurate
# clock reset 2026-10-09: /add-component, /component-scaffold and /tokens-author repoint .claude/rules/*.md to the nested packages/*/AGENTS.md (ADR-029 Tier 1); the moments are unchanged, still accurate
# rewritten 2026-10-09: /add-component Stage 3 is risk-triggered (component:risk → full path for interactive, in-session standard path for display); moment 6 row updated
# 2026-10-09: Stage 1 bullet notes tokens.* is derived by metadata:derive-tokens (ADR-029 Step 5)
# clock reset 2026-10-10: /figma-cli pitfalls gain the truncated-snapshot note; this page describes no Plugin API pitfalls, still accurate
# clock reset 2026-10-10: /layout-generation grammar table: navItems active → current (ADR-026 Tier 1); moment 4 description unchanged, still accurate
# clock reset 2026-10-11: contract migration Tier 3 (ADR-025/026 amendments: Figma sets aligned, figmaNodeId pattern = node id or "none"; /figma-cli pitfalls for clone placement and auto-layout defaults); this page describes no Figma property detail or figmaNodeId format, still accurate
# rewritten 2026-10-12: ADR-027 spec rollout — scaffold writes the spec first, gate adds spec:validate, metadata:derive-tokens gone, extract-learnings routes accessibility.* to the spec
# clock reset 2026-10-12: /component-scaffold spec-template input no longer limited to Button/CardVertical (all 27 have specs); the Stage 1 bullet is unchanged, still accurate
# clock reset 2026-11-10: /component-scaffold's Concept column now names ADR-026's table as canonical; moment invariants unchanged, still accurate
# rewritten 2026-11-10: usage.json rename; /extract-learnings routing names notFor, composition.limits/rules, spec constraints/decisions (ADR-001 amendment 2026-11-10)
# rewritten 2026-11-10: second relabel (ADR-001 second amendment): composition.rules → donts, patterns → composition.patterns {name, useWhen} with stories
# clock reset 2026-11-10: /layout-generation's carousel and show-more recipes became pointers at pattern stories; the Recurring patterns consolidation pass described here is unchanged, still accurate
# clock reset 2026-11-10: generate-pattern-schema.js resolves local alias and union prop groups (Accordion's open/defaultOpen union); aggregate output and drift unchanged, still accurate
# clock reset 2026-11-11: /layout-generation's final step names the limits-driven composition check and the grammar table points at the fixed set instead of a count; nothing here described either, still accurate
# clock reset 2026-11-12: /layout-generation carousel recipe gained its a11y contract (#160); this page describes the moment, not its recipes, still accurate
# clock reset 2026-11-12 (#163): .carousel-outer now owns the carousel clip, mobile native scroll fixed; this page never describes the clip container, still accurate
# clock reset 2026-11-18: /extract-learnings drafts spec decisions with a topic in the reader-facing form; moment 8's routing invariant is unchanged, still accurate
# 2026-11-19: /extract-learnings routes rejected[] to spec ruledOut; the reviewer respects ruledOut[] and marks re-proposals
---
# Agentic moments

## What it is

Agent involvement in this system is limited to **ten developer-triggered moments**, each defined as a prompt file in `.claude/commands/`. Everything else — anything recurring, scheduled, or CI-bound — is a script or a GitHub Action calling REST APIs directly. This is the "lite agentic" charter: agents only do what a script can't, only when a developer asks, and always inside a bounded sequence that stops.

## Why it's built this way

The charter's economics are stated in `CLAUDE.md` and made concrete in [ADR-007](decisions/007-verified-component-loop.md): the runtime is Claude Pro, where "the scarce resource is a rolling usage window with weekly caps, *not* per-token dollars. Anything that runs N agents at once drains the window N× simultaneously and trips rate limits." Add the Figma plan wall (the Variables REST API is Enterprise-only, so variables are readable only interactively via the Plugin API — figma-cli or the Figma MCP) and the picture is fixed: MCP is for one-off interactive tasks with the developer present; recurring work is deterministic scripts; agents are bounded moments.

ADR-007 documents this by contrast with a blueprint it evaluated and rejected ("In-Demand, API-Driven Agentic Loop Architecture"): a parallel 2–3 worker swarm, Sonnet-router/Haiku-worker cost tiering (a large model routing tasks to small, cheap models that execute them), and Figma variables over REST. All three load-bearing assumptions were false for this setup — parallel is the *expensive* path on Pro, the REST endpoint is Enterprise-gated, and per-token tiering assumes API credits that don't exist. The blueprint's three plan-independent good ideas were kept: **frozen state-file [handoffs](08-glossary.md), an [adversarial](08-glossary.md) verification stage, and on-demand triggering.**

One boundary is worth stating explicitly (from `CLAUDE.md`): a developer-triggered loop that runs a bounded sequence once and stops is allowed — it's a moment with stages. A *continuous* loop, scheduled agent run, or always-on watcher is not; the documented response to a request for one is to push back and propose a script, a GitHub Action, or an existing moment.

## The ten moments

Each command file in `.claude/commands/` opens with the invariant the moment must never violate, followed by its full inputs, steps, and success signals; `CLAUDE.md` holds a one-line index (ADR-029 amendment 2026-11-10). The invariants:

| # | Moment | Command | Load-bearing invariant |
|---|---|---|---|
| 1 | Figma variable audit (drift check) | `/figma-variable-audit` | Never overwrite primitives without diffing against usage; capture the read into `figma-variables.json`; exclude representational divergences from the drift report. |
| 2 | Token deprecation pass | `/token-deprecation-pass` | Replace usages with the successor discoverable from the token's own `$deprecated` message; read source `$deprecated` as the durable record, `airtable-governance.json` as cross-check, no MCP. |
| 3 | Component scaffold | `/component-scaffold` | Read schema + template + Figma context; produce the four component files. |
| 4 | Layout generation | `/layout-generation` | Only fixed-set components and tokens; every structural choice cites a usage.json rule. Output reaches `main` only via a `layout/<kebab-name>` PR, reviewed in-session by default ([ADR-016](decisions/016-layout-output-review-path.md)). |
| 5 | Figma variable push (code → Figma) | `/figma-variable-push` | Write only clean-missing variables; never delete or overwrite Figma variables without explicit confirmation. |
| 6 | Add component (verified scaffold) | `/add-component` | The ad-hoc loop: sense → scaffold → gate → visual checkpoint → moment 7 if interactive, else in-session `/code-review`. Frozen snapshot is the only handoff. ADR-007, ADR-029. |
| 7 | Review component (adversarial review + fix + PR) | `/review-component` | One fresh adversarial subagent; branch `component/<kebab-name>`; writes `.review.json` + `.run.json` for moment 8. |
| 8 | Extract learnings (usage and spec self-improvement) | `/extract-learnings` | Route each finding to its durable home — the component's usage.json / spec.json first; token conventions → `/tokens-author`, contrast misses → the curated `PAIRS` list; scope stays component/layout/token contracts. `--all` proposes CLAUDE.md additions and `/layout-generation` pattern-section pruning (developer confirms both). |
| 9 | Docs sync (rewrite stale reference pages) | `/docs-sync` | Detection is CI (`npm run docs:check`); rewriting is this developer-triggered moment, never CI. Rewrite only the stale sections; never touch prop tables or anything Autodocs/docgen owns. Before the PR, one read-only `docs-scribe` subagent reviews the rewritten sections for first-read comprehension (ADR-018). Opens a PR (`docs-sync/<date>` branch). |
| 10 | Document component (docs-site page) | `/document-component` | Builds the component's docs-site page from the committed `usage.json` and `spec.json` under the page rules R1–R8 (ADR-030 amendment 2026-11-18); writes only page-side files and config, apart from a reword-only edit pass on `decisions[]` that never deletes or merges an entry. No subagent: the developer's review of the built page is the review stage. Opens a PR (`document/<kebab-name>` branch). |

Moment 9 (added 2026-07-08) closes the self-documenting gap for this very site: each `docs/NN-*.md` page declares its load-bearing source files in `sources:` frontmatter, `scripts/docs-check.js` fails (locally and via `docs-check.yml` on every PR) when any source has a commit newer than the doc, and `/docs-sync` is the judgment layer that rewrites the stale sections — the same detection-is-a-script / rewriting-is-a-moment split as everywhere else in the charter. Since ADR-018 the moment also has a scribe/critic stage: after the rewrite and before the PR, it spawns one read-only `docs-scribe` subagent (`.claude/agents/docs-scribe.md`) that reviews the rewritten sections for first-read comprehension by three stakeholder audiences — PM, product designer, engineer — against the glossary term canon. Its findings are a closed seven-type set (`undefined-term`, `undefined-prerequisite`, `glossary-gap`, `buried-lead`, `sentence-density`, `missing-example`, `audience-mismatch`) — it cannot invent an eighth kind of complaint, and a `glossary-gap` finding only ever proposes a new glossary entry, never adds one unconfirmed. Same "reports, never fixes" tool boundary as the `adversarial-reviewer`: the subagent returns findings; the main session applies the ones it accepts. See [ADR-018](decisions/018-docs-scribe-critic-stage.md) and [Self-improving loops](11-self-improving-loops.md).

Since 2026-07-08 half of that charter is *structurally enforced*, not just prose: every command file carries an `allowed-tools:` allowlist. A moment whose invariant says "no MCP" — `/token-deprecation-pass`, for example — now simply cannot reach the Airtable MCP; the CLAUDE.md MCP table stopped being a convention agents must remember and became a tool boundary. Static per-command `model:` pinning — distinct from the router-based cost tiering rejected above — is not yet as broad: only three of this repo's thirteen command files pin a `model:` key (`airtable-sync` → haiku, `token-deprecation-pass` and `tokens-author` → sonnet; the latter two aren't among the ten numbered moments — see Related, below). Of the ten numbered moments, only `token-deprecation-pass` is one of those three — the other nine inherit whatever model is driving the session.

Two supporting rules from `CLAUDE.md`'s MCP table: never put an MCP call inside a GitHub Action or a loop over many records; and if a task could be done with a committed file, a script, or the `gh` CLI, do it that way even when an MCP tool is available. Airtable governance state in particular is always read from the committed `airtable-governance.json`, never live.

## Frozen-memory snapshots

Moments read the system's status quo from **committed files, never live APIs** — this shields agents from rate limits and keeps each agent's context small. The read-not-call artifacts:

| File | Source | Captured by |
|---|---|---|
| `airtable-governance.json` | Airtable governance fields | `scripts/airtable-pull.js` |
| `token-usage.json` | Repo scan (`var(--ds-*)` + `{alias}` refs) | `scripts/token-usage.js` |
| `figma-variables.json` | Figma variables | `/figma-variable-audit` via figma-cli, Figma MCP as fallback (Plugin API — the REST pull is Enterprise-gated) |
| `.claude/component-signoff.json` | Airtable human `done`/`todo` | `scripts/airtable-pull.js` |
| `.claude/component-pipeline.json`, `.claude/STATUS_QUO.md` | Aggregate of the above | `scripts/sense.js` (`npm run sense`) |
| `.claude/component-patterns.json` | Cross-component pattern aggregate (deterministic AST + usage.json scan) | `scripts/generate-pattern-schema.js` (`npm run patterns:generate`) |
| `.claude/handoff/runs/<Name>.snapshot.json` | The above, narrowed to one component | `scripts/sense-component.js` (`npm run sense:component <Name>`) |

## The verified `/add-component` loop, concretely

The flagship moment (6) is a bounded loop with stages, per ADR-007 — **sequential, at most two agents, frozen-file handoffs only**:

- **Stage 0 — Sense** (script, no AI): `npm run sense:component <Name>` writes `.claude/handoff/runs/<Name>.snapshot.json` from the committed frozen-memory files. No live API call.
- **Stage 1 — Scaffold** (main session): reuses `/component-scaffold`, fed only the snapshot + the usage and [spec](08-glossary.md) schemas + a template component and its spec. Before any file is written it stops at an API proposal checkpoint: the developer approves the anatomy and a props table checked against the prop vocabulary ([ADR-026](decisions/026-component-prop-vocabulary.md)). The approved proposal is written to `<Name>.spec.json` before any code ([ADR-027](decisions/027-component-spec-file.md)); metadata carries no `states`, `tokens` or `accessibility`, so the hand-written token list that caused most first-attempt gate failures no longer exists.
- **Stage 2 — Gate** (script): `usage:validate && typecheck && build && spec:validate && a11y:coverage && a11y:test && patterns:generate` (`spec:validate` fails when the spec and the code disagree; the a11y steps were added by the ADR-007 amendment — see [Accessibility](03-accessibility.md); `patterns:generate` refreshes `.claude/component-patterns.json`, committed alongside the component — ADR-013). Fail-fast: a failure bounces back to Stage 1 with the error.
- **Stage 2b — Visual checkpoint** (human): go/no-go in Storybook, light and dark themes. The answer is recorded as a `visualReview` record (`status`, `comments`, `at`) in `.claude/component-review-state.json` — checklist item 2 of the [`in review` stage](02-component-lifecycle.md#two-axes-because-one-field-kept-lying).
- **Stage 3+ — Review + PR**: first runs `npm run component:risk -- <Name>`, which reuses the `a11y:coverage` interactivity derivation. A `display` component takes the `standard` path: in-session `/code-review` on the diff, the gate again, then a PR on `component/<kebab-name>`, with no subagent ([ADR-029](decisions/029-tiered-context-architecture.md), ADR-007 2026-10-09 amendment). `--review` and `--no-review` override the tier. An `interactive` component delegates to `/review-component`, which spawns the loop's *one* subagent — a fresh adversarial reviewer with independent context. The reviewer is **read-only by construction**: it is a committed agent definition (`.claude/agents/adversarial-reviewer.md`) whose tool set is Read/Grep/Glob/Bash only — no Edit, no Write — so "reviewer reports, never fixes" is enforced by the tool boundary, not just the prompt. It returns structured findings, and the *main session* persists them to `.claude/handoff/runs/<Name>.review.json`, applies fixes, re-runs the gate, and opens a PR on a `component/<kebab-name>` branch. No agent-written code reaches `main` unreviewed — this is also one of the three exceptions to the repo's no-new-branches workflow (the others are moment 9's `docs-sync/<date>` branch and moment 4's `layout/<kebab-name>` branch per [ADR-016](decisions/016-layout-output-review-path.md), for the same reason: agent-generated content goes through a PR).
- **Afterwards — `/extract-learnings`** (separate trigger) closes the loop: it routes each `.review.json` finding to its durable home. Component contracts go to the right section (in the spec: ARIA attributes → `accessibility.ariaAttributes`, keyboard → `accessibility.keyboardInteractions`, focus → `accessibility.notes`, prop combinations → `constraints`, how it's built → `decisions`, a suggestion the developer rejected (`.run.json` `rejected[]`) → `ruledOut`; in `usage.json`: wrong picks → `notFor`, child/parent constraints → `composition.accepts`/`containedBy`, countable rules → `composition.limits`). Since 2026-07-08 the routing also covers three learning kinds that previously had no target:
  - Layout/composition mistakes tied to one component → that component's `composition.patterns` or `composition.donts`. Only genuinely cross-component grammar may enter `/layout-generation`'s pattern section, and only with confirmation.
  - Token-convention violations → `/tokens-author`'s Conventions section.
  - Contrast misses → a new pair in the curated `PAIRS` list in `scripts/token-contrast-check.js` (never a waiver).

  The reviewer reads `ruledOut[]` too: it doesn't raise a ruled-out option again unless it has evidence the recorded reason no longer holds, and then marks the finding `reproposes`.

  The command gates on `usage:validate` (plus `spec:validate` when a spec was amended, and `tokens:contrast-check` when `PAIRS` changed) and writes `.learnings.json`. That file is the "processed" marker: on the `full` review path, `sense.js` reads it to check off item 4 of the [`in review` checklist](02-component-lifecycle.md#two-axes-because-one-field-kept-lying); the component stays `in review` until human sign-off in Airtable. (`standard`-path reviews — the `/code-review` route, marked `"path": "standard"` in `.review.json` — have no learnings step, so the checklist renders item 4 as an explicit `n/a — not required on standard path`.) In `--all` mode it may *propose* (never auto-apply) a `CLAUDE.md` addition when a pattern repeats across components, and runs a consolidation pass over `/layout-generation`'s hand-accreted "Recurring patterns" section — flagging entries now duplicated by the usage files or `component-patterns.json` with a prune/move/keep disposition, again applied only on developer confirmation. Scope is deliberately bounded to component, layout, and token contracts; process and tooling mistakes are skipped, not routed. Fixes that land only in code rot; landing them in the system's contracts is what makes it self-improving.

**Eval mode.** `/add-component <Name> --eval` runs the same stages unattended, as Arm 2 of the harness-ablation eval. It refuses to run unless `.ablation-workspace` exists at the repo root, so it only runs in a workspace built by `scripts/harness-ablation/prepare.js`, never on the real repo. It reads a `reference.png` instead of Figma, auto-approves the API proposal (saved as `api-proposal.md`), skips the visual checkpoint (`visualReview: skipped-eval`), caps the gate at 5 runs, and has `/review-component --eval` keep the single reviewer and fix pass but skip the branch, commit and PR. Eval runs never enter `run-ledger.json`. See the [CLI reference](07-cli-reference.md) for `ablation:run`.

The usage file isn't just another thing the gate checks — it's a **loop-carried input and output** around the LLM stage, distinct from the plain CI checks that only ever look at code:

- **Read, before code exists**: Stage 0 (Sense) freezes committed state (`component-pipeline.json`, `component-patterns.json`) into the snapshot; Stage 1 (Scaffold) is fed that snapshot and writes the spec, the code *and* a first-draft `usage.json` from it.
- **Checked and refreshed, inside the gate**: `usage:validate` and `patterns:generate` are usage-specific steps in the Stage 2 `&&` chain — validating the draft `usage.json` against schema and regenerating the cross-component `component-patterns.json` aggregate — sitting alongside, but doing a different job than, the plain CI checks (`typecheck`, `build`, `a11y:coverage`, `a11y:test`) that only verify the code.
- **Written back, after review**: `/extract-learnings` is the only stage that amends the durable usage and spec sections (ARIA, keyboard, constraints, composition rules, token conventions, `PAIRS`) from what the adversarial reviewer found — closing the loop for the *next* component's Sense step.

```mermaid
flowchart LR
    TRIGGER(["/add-component"]):::command --> SENSE["Sense<br/>token usage · pipeline · component status"]
    SENSE --> SCAFFOLD["Scaffold"]
    SCAFFOLD --> CI["usage:validate · typecheck · build<br/>a11y:coverage · a11y:test · patterns:generate"]
    CI --> HUMAN["Visual review<br/>Checkpoint"]
    HUMAN --> ADV["Adversarial review"]
    ADV --> BUGS["Bugs / Fix / PR"]
    BUGS -.-> EL(["/extract-learnings"]):::command
    EL -.->|update| META["component + layout<br/>usage and spec files"]
    META -.-> SENSE

    classDef command fill:#fff,stroke:#333,stroke-width:1px
```

A full worked example of this loop running on a real component is documented in **[The Add-Component Loop — Accordion Case Study](add-component-loop-case-study.html)**, a standalone HTML artifact. It records, among other things, a real ARIA dead-reference bug (`aria-controls` pointing at a non-existent id) that the adversarial reviewer caught and the deterministic gate could not have. Note: this write-up predates the visual checkpoint and the `/review-component` split, so it may be stale relative to the loop's current shape — the stages above (per ADR-007 and its amendment) are authoritative where they differ.

## Related

- ADRs: [007 — Verified component loop](decisions/007-verified-component-loop.md) (+ amendment)
- All thirteen command files in `.claude/commands/`: the ten moments above plus `/tokens-author` (token authoring — see [Token pipeline](01-token-pipeline.md)), `/airtable-sync` (sync wrapper — see [Governance](05-governance.md)) and `/figma-cli` (local Figma canvas automation, also the transport for moments 1 and 5 — ADR-002, 2026-10-01 amendment); the read-only reviewer agent definition in `.claude/agents/adversarial-reviewer.md`
- `CLAUDE.md` sections: "Agentic moments", "MCP tools — when to use vs when to avoid", "Frozen-memory snapshots"
- Scripts: `npm run sense`, `npm run sense:component` — see the [CLI reference](07-cli-reference.md)
