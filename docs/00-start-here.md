---
title: "Start here"
sources:
  - docs/decisions/*.md
  - .claude/commands/*.md
  - ROADMAP.md
# clock reset 2026-12-02: ROADMAP.md reshaped to Now/Next/Ideas/Done, phase history moved to docs/case-study-source/phase-history.md; add-component.md's Phase 9 pointer follows it; this page lists no phase status, still accurate
# clock reset 2026-12-02: ROADMAP.md Next item spells out Phase 5e; this page lists no phase status, still accurate
# clock reset 2026-12-02: ADR-010 amendment makes Airtable sync opt-in; this page describes no sync trigger, still accurate
# clock reset 2026-07-09: ADR-018 amendment adds undefined-prerequisite rubric detail; this page doesn't describe the scribe rubric, still accurate
# clock reset 2026-07-10: four commands gain deterministic-gate steps; this page describes no per-command steps, still accurate
# clock reset 2026-07-10: /extract-learnings gains a handoff:tidy close-out step; this page doesn't describe per-moment steps, still accurate
# clock reset 2026-11-16: ADR-031 amendment and ROADMAP 5e row record Dialog shipped without its showcase migration; this page lists no per-component status, still accurate
# clock reset 2026-07-12: #64 docs sweep landed (ADR-007/015 gain renamed-path/stage parentheticals); this page carried no stage or review-path vocabulary, still accurate
# clock reset 2026-07-13: #70 mirrors Airtable deprecation state into DTCG $deprecated on committed token source (ADR-002 amendment); this page describes no token-format detail, still accurate
# verified 2026-07-13 (issue #74): checked against ADR-010/ADR-015 amendments, CLAUDE.md, and the four lifecycle command files incl. the full/standard rename (e948407); this page carries no stage or review-path vocabulary, ADR and moment counts still correct
# clock reset 2026-07-21: ROADMAP.md Homepage checkbox marked done and reassigns the horizon-brand demo to the Pipeline Health Dashboard; this page describes no per-page brand assignment, still accurate
# clock reset 2026-07-21: ADR-020 replaces --_gap/--_align/--_box-px style vars with data-attribute selectors; this page carries no CSS-variable detail, still accurate. ROADMAP.md Phase 11 remaining items (Settings page, cross-page nav, responsive QA, root build chain) all marked done; this page already lists Homepage/CourseOverview/UserSettings/Dashboard/Pipeline as existing showcase pages, still accurate
# clock reset 2026-07-23: ADR-007 promoted proposed→accepted (exit condition met: Accordion 2026-07-09, 12 ledger runs) — status flip + amendment only; this page's ADR list and moment descriptions are unaffected, still accurate
# clock reset 2026-09-23: ADR-022 sidebar wording corrected (ADR list derived from filenames, not autogenerate); this page does not describe sidebar mechanics, still accurate
# clock reset 2026-09-23: ADR-022 amendment moves this page to /start-here/ behind a splash root; the published site URL on this page is unchanged, still accurate
# clock reset 2026-10-01: adds /figma-cli command + ADR-002 amendment (figma-cli as the Plugin API transport for the Figma moments); this page lists no per-command transport detail, still accurate
# clock reset 2026-10-01: adds ADR-023 (subcomponents) + ADR-009 cross-reference; this page lists no individual ADRs or component APIs, still accurate
# clock reset 2026-10-01: CardVertical metadata learnings + ADR-023 amendment (Figma mirrors the preset; code slot → Figma instance swap, open parts not Figma slots); this page describes no Figma property mapping, still accurate
# clock reset 2026-10-02: ADR-023 amendment (one prop per datum; component-drawn separators) + size.050/size.separator tokens; this page lists no component APIs or token steps, still accurate
# clock reset 2026-10-02: tokens-author Conventions gains a bullet (component dimension without a token → size primitive + named device alias, never raw px); this page doesn't list the convention bullets, still accurate
# clock reset 2026-10-02: CLAUDE.md renames Button's ghost variant to transparent (ADR-024); this page doesn't list variants, still accurate
# clock reset 2026-10-02: governance pull deprecates button.ghost/elevated/inverted (ADR-024 cleanup); deprecation mechanism this page describes unchanged, still accurate
# clock reset 2026-10-02: ADR-024 consequence wording corrected (bare <Button> call sites migrated to explicit accent); page doesn't describe Button variants, still accurate
# clock reset 2026-10-06: ADR-024 amendment (transparent becomes a ghost button; per-variant hover tokens); page doesn't describe Button variants, still accurate
# clock reset 2026-10-06: ADR-024 follow-up marked done (button.accent.* rename, background.disabled); page doesn't describe Button tokens, still accurate
# clock reset 2026-10-06: figma-variable-push.md example path swapped from the deleted button.ghost to button.danger.default; page still accurate
# clock reset 2026-10-06: ADR-023 amendment (Figma Parent.Root with native slots; example frame per pattern) + components.md Figma-mirror rule line; this page lists no individual ADRs or component APIs, still accurate
# clock reset 2026-10-06: ADR-024 issue reference corrected (#22 → #24); page doesn't cite it, still accurate
# clock reset 2026-10-07: adds ADR-026 (prop vocabulary + scaffold API proposal step); this page lists no individual ADRs or component APIs, still accurate
# clock reset 2026-10-07: ADR-026 drift table marks the TextField/AppHeader/DropdownMenu migrations done; this page lists no component APIs, still accurate
# clock reset 2026-10-07: ADR-026 records the Chip pressed/selected and default-value decisions; this page lists no component APIs, still accurate
# clock reset 2026-10-07: ADR-026 amendment records the Figma alignment pass (mappings, Figma-only properties, set renames); this page describes no Figma property names, still accurate
# clock reset 2026-10-07: ADR-026 amendment adds the Checkbox Figma alignment; this page describes no Figma property names, still accurate
# clock reset 2026-10-07: ADR-026 amendment adds Checkbox disabled variants and the restored box component; this page describes no Figma property names, still accurate
# clock reset 2026-10-07: ADR-026 amendment adds the TextField Figma alignment; this page describes no Figma property names, still accurate
# clock reset 2026-10-07: /figma-cli gains a Plugin API pitfalls list; this page describes no per-command steps, still accurate
# clock reset 2026-10-07: parent-variant rule for nested state (TextField Has error) added to ADR-026, components.md Figma line and /figma-cli pitfalls; this page describes no Figma property detail, still accurate
# clock reset 2026-10-07: ADR-026 amendment adds the Select Figma set and the DropdownMenu/Item rename; this page describes no Figma property names, still accurate
# clock reset 2026-10-07: /figma-cli pitfalls gain the variant drag-out note; TextField set id updated in ADR-026; this page describes no Figma detail, still accurate
# 2026-10-07: adds ADR-027 (proposed: component spec file, Button pilot); ADR count corrected to twenty-seven (was already one behind after ADR-026); page lists no individual ADRs or per-component files
# clock reset 2026-10-07: ADR-027 amendment records the CardVertical pilot spec; this page lists no individual ADRs or per-component files, still accurate
# clock reset 2026-10-07: ADR-027 links its harness-arm handoff; this page lists no handoffs or individual ADRs, still accurate
# clock reset 2026-10-08: ADR-027 accepted (harness arm result amendment); the ADR count is unchanged and this page lists no individual ADR statuses, still accurate
# clock reset 2026-10-07: ADR-001 amendment (tokens lists what the component itself reads, enforced); this page lists no metadata fields, still accurate
# 2026-10-07: adds ADR-028 (focus indicator); ADR count updated to twenty-eight; page lists no individual ADRs
# clock reset 2026-10-07: ADR-013 amendment corrects harness totals (ROADMAP follows); layout-generation reads the component set from the package exports (#98); page cites neither the totals nor the set's source, still accurate
# clock reset 2026-10-08: /add-component, /component-scaffold and /review-component gain an --eval mode for the harness-ablation eval; this page lists the moments, not their modes, still accurate
# clock reset 2026-10-08: ADR-026 amendment records Badge `label` → `children` as open drift (harness-ablation pilot); this page lists no individual ADR contents, still accurate
# 2026-10-09: adds ADR-029 (tiered context architecture, risk-triggered reviewer) + ADR-007/017 amendments; ADR count updated to twenty-nine; page lists no individual ADRs
# clock reset 2026-10-09: /add-component and /review-component gain the risk-triggered reviewer (ADR-029); this page lists the moments, not their stages, still accurate
# clock reset 2026-10-09: /component-scaffold and /add-component Stage 1 fill tokens.* via metadata:derive-tokens (ADR-029 Step 5); this page's level of detail is unaffected, still accurate
# clock reset 2026-10-09: ADR-029 gains the Step 6 readout amendment (Arm 1b ties Arm 1); this page lists no ADR contents, still accurate
# clock reset 2026-10-10: ADR-029 gains the Step 6.5 Accordion readout amendment; this page lists no ADR contents, still accurate
# clock reset 2026-10-10: ADR-026 amendment drops the variant ↔ Style mapping (Figma Variant) and names default native slots Children; this page describes no Figma property names, still accurate
# clock reset 2026-10-10: ADR-026 amendment marks the Badge label → children migration done (code, showcase, Figma); this page lists no component APIs, still accurate
# clock reset 2026-10-10: ADR-026 amendment closes the Button trailingIcon/shape Figma gaps; /figma-cli gains a truncated-snapshot pitfall; this page describes no Figma property names or per-command steps, still accurate
# clock reset 2026-10-10: ADR-026 amendment adds the Button icon Disabled state and default fix; this page describes no Figma property names, still accurate
# clock reset 2026-10-10: ADR-026 amendment records the Button Neutral Disabled color fix; this page describes no Figma variant colors, still accurate
# clock reset 2026-10-10: ADR-025 amendment splits active (momentary :active) from pressed (aria toggle); this page lists no individual ADRs or component states, still accurate
# clock reset 2026-10-10: ADR-026 gains the Tier 1 amendment (NavItem.current, Accordion open/closed, recorded new terms) and /layout-generation's navItems use current; this page links the ADR without per-prop detail, still accurate
# clock reset 2026-10-10: ADR-025 gains the active applied-to amendment (contract Tier 2); this page links the ADR without per-component detail, still accurate
# clock reset 2026-10-11: ADR-025 amendment regroups states by who sets them; ADR-026 amendment moves Disabled out of Figma State; this page lists no individual ADRs or Figma property names, still accurate
# clock reset 2026-10-11: contract migration Tier 3 (ADR-025/026 amendments: Figma sets aligned, figmaNodeId pattern = node id or "none"; /figma-cli pitfalls for clone placement and auto-layout defaults); this page describes no Figma property detail or figmaNodeId format, still accurate
# clock reset 2026-10-11: contract migration Tier 4 (ADR-025 Checkbox checked-hover amendment, ADR-026 close-out amendment); this page describes no component states or Figma cells, still accurate
# clock reset 2026-10-12: ADR-001/027 amendments and command updates for the spec rollout; this page's map-level description of metadata and moments is unaffected, still accurate
# clock reset 2026-10-12: ADR-027/029 amendments freeze the eval harnesses; this page doesn't describe them, still accurate
# rewritten 2026-10-12: reading order lists 11 and 12, which it had omitted
# rewritten 2026-10-12: reading-order blurbs for 09 (rung 2 is nested package AGENTS.md since ADR-029, not rules) and 10 (the contract is metadata plus its spec, ADR-027 rollout)
# clock reset 2026-10-12: ADR-023/026 amendments + packages/components AGENTS.md (an optional part maps to a Figma Has <x> boolean; ADR-023 example completion -> Value) and /component-scaffold spec-template wording (every component has a spec since the ADR-027 backfill); this page lists no individual ADRs, mappings or template rules, still accurate
# clock reset 2026-10-12: ADR-029 amendment records Figma fidelity study B as a separate pre-registered eval; this page lists no ADRs or evals, still accurate
# 2026-11-10: ADR count 29 -> 30 (ADR-030 spec renderers); ADR-027 amendment adds optional spec sections, this page lists no schema detail
# clock reset 2026-11-10: ADR-030 amendment (backfill without TODO placeholders); this page lists no ADR detail, still accurate
# clock reset 2026-11-10: ADR-027/030 amendments (data-part markers); ADR count unchanged, this page lists no ADR detail, still accurate
# clock reset 2026-11-10: ADR-030 Phase A1 amendment (component pages for Button and CardVertical); this page gets its Components link in A3, still accurate
# clock reset 2026-11-10: ADR-030 Phase A2 spike amendment (anatomy overlay); this page doesn't describe component pages yet, still accurate
# clock reset 2026-11-10: moment invariants move from CLAUDE.md into each command file, Common tasks trimmed (ADR-029 amendment 2026-11-10); this page lists the moments and files, not their contents, still accurate
# clock reset 2026-11-10: packages/components/AGENTS.md state-model and vocabulary prose shrinks once spec:validate enforces it (ADR-026 amendment 2026-11-10); this page doesn't describe either, still accurate
# rewritten 2026-11-10: reading-order blurbs for 02 and 10 name usage.json (ADR-001 amendment 2026-11-10: metadata.json renamed usage.json)
# clock reset 2026-11-10: pattern stories shipped (ADR-001 option D, tree dropped, /layout-generation recipes point at stories); this page's overview of usage files and commands is unchanged, still accurate
# clock reset 2026-11-10: ADR-001 third amendment (writing rules, placeholder axes removed); this page describes no usage field, still accurate
# clock reset 2026-11-10: spec:validate checks each prop name against its spec concept (ADR-026 amendment, #150); this page does not describe concepts, still accurate
# rewritten 2026-11-11: snapshot table lists figma-pattern-frames.json (ADR-023 amendment 2026-11-11)
# clock reset 2026-11-11: /layout-generation's final step names the limits-driven composition check and the grammar table points at the fixed set instead of a count; this page describes neither, still accurate
# clock reset 2026-11-11: ADR-027/030 Phase A3 amendments (anatomy mark/focus, simplified Spec page); ADR count unchanged, this page lists no ADR detail, still accurate
# clock reset 2026-11-12: ADR-027/030 amendments change component-page rendering (anatomy callouts, Usage variant sections); this page describes no page layout, still accurate
# clock reset 2026-11-12: ADR-023 amendment (parts written in reading order, Root owns visual order; CardVertical #159) and ADR-030 docs-tab prototypes; this page lists no individual ADRs or part rules, still accurate
# clock reset 2026-11-12: ADR-006 amendment and layout-generation carousel a11y contract (#160); this page names neither the carousel nor its recipe, still accurate
# clock reset 2026-11-12 (#163): .carousel-outer now owns the carousel clip, mobile native scroll fixed; this page never describes the clip container, still accurate
# clock reset 2026-11-12 (#165): ADR-023 amendment adds that CardVertical's article is unnamed (heading read first); this page doesn't describe card accessible names, still accurate
# clock reset 2026-11-12: ADR-030 renames the Accessibility tab's Labeling section to Reading order; this page doesn't name the tab's sections, still accurate
# 2026-11-13: ADR count 30 -> 31 (ADR-031 fixed-set expansion, Phase 5e); ROADMAP reopens Phase 5 for the 5e batch, this page lists no phase status or component count
# clock reset 2026-11-13: ADR-023 wording fix (tab stops) and ADR-028 amendment (relocated ring on linked cards); ADR count unchanged, this page lists no ADR detail, still accurate
# clock reset 2026-11-13 (#174): ADR-023 wording fix (CardVertical's Root is a native <article>, not role="article"); this page doesn't describe card markup, still accurate
# clock reset 2026-11-18: ADR-030 amendments (overlays staged 2026-11-16; four tabs and page rules 2026-11-18); this page doesn't name the component page tabs or sections, still accurate
# clock reset 2026-11-18: ADR-027/030 amendments add featured decisions (max 8 shown per page); this page doesn't describe spec fields or page tabs, still accurate
# clock reset 2026-11-18: ADR-027 amendment (decision reason check becomes an error); this page lists no spec checks, still accurate
# clock reset 2026-11-18: ADR-030 amendment refined (Ruled out leaves the Decisions tab, topic pills, OMIT_SECTIONS); this page doesn't name the component page tabs or sections, still accurate
# clock reset 2026-11-18: ADR-030 amendment hides Design–code parity on every page (OMIT_EVERYWHERE); this page doesn't name the component page sections, still accurate
# clock reset 2026-11-18: ADR-030 amendment reorders the Spec tab (States before Props); this page doesn't name the component page sections, still accurate
# clock reset 2026-11-18: ADR-027 amendment extends the reader-text check to ruledOut and divergences; this page lists no spec checks, still accurate
# clock reset 2026-11-18: /extract-learnings drafts spec decisions with a topic in the reader-facing form; this page lists the moments, not their steps, still accurate
# clock reset 2026-11-19: ADR-023 amendment (a part is named by its role; Accordion Subtitle → Meta, Chevron → Indicator); this page doesn't describe part naming, still accurate
# clock reset 2026-11-19: /review-component, the adversarial reviewer and /extract-learnings handle ruledOut[] (reproposes, .run.json rejected[] → spec ruledOut); this page lists the moments, not their steps, still accurate; ADR-030 amendment closes the spec-renderers handoff, no ADR contents listed here
# clock reset 2026-11-20: ADR-025 amendment (Accordion trigger drops its fills; hover/active move to the text interaction ramp); this page describes no component states, still accurate
---
# Start here

UpSkill is a learning-first, **lite agentic** design system for a small SaaS product. "Lite" is a deliberate constraint, not an apology: a fixed, small component set (layout primitives, typography, `Button`, form inputs, `Card`, and the page-specific additions listed per phase), and economic maintenance — recurring automation is plain scripts and GitHub Actions calling REST APIs directly, [MCP](08-glossary.md) tools are reserved for one-off interactive tasks, and agent involvement is limited to [ten defined moments](06-agentic-moments.md). The premise stated in `AGENTS.md` is that **one person must be able to maintain the whole system**, and every architectural choice documented on this site traces back to that.

The pipeline in one sentence: [design tokens](08-glossary.md) are authored as committed DTCG JSON, built by [Style Dictionary](08-glossary.md) into [CSS custom properties](08-glossary.md) and JS/TS constants, consumed by coded React components, governed through Airtable, automated through GitHub Actions — with Figma as a downstream mirror rather than the source of truth. In plain terms: design decisions live as data in this repo, a build step turns them into the values components use, Airtable tracks their status, and Figma reflects them without defining them.

## Documentation map

"Where does what live" spans five surfaces, each for a different audience and question. Knowing which one you're reading (or should be reading) saves confusion:

| Surface | Audience / question | Open it |
|---|---|---|
| Storybook (`packages/components`) | Anyone asking "how does this component behave, in every variant and theme?" — Storybook is the documentation layer for coded components. | `/run-storybook`, or `npm run storybook` inside `packages/components`. |
| Airtable | Design/product asking "what's the governance status of this token or component" (owner, successor, sign-off). | Open the base directly; the repo's read-side mirror is `airtable-governance.json` / `.claude/component-signoff.json` (see the observability map below — never a live call from a session). |
| This site (Starlight, `docs/`) | Someone evaluating or maintaining the system who wants "how this actually works, page by page," with every claim linked to its source file/script/ADR. | `npm run docs:serve` locally; published at https://f4cu.github.io/upskill-design-system/docs/. |
| `AGENTS.md` + `CLAUDE.md` + `packages/*/AGENTS.md` | An agent asking "what must I know to generate or reuse correctly in this repo?" | Read directly — `AGENTS.md` for tool-agnostic invariants, `CLAUDE.md` for Claude-specific workflow, the nested package `AGENTS.md` files for component/token specifics. |
| The live showcase (`apps/showcase`) | Anyone who wants to see the system *running*, not explained — a Vite/React app deploying to GitHub Pages (replacing the earlier Vercel plan), with built pages, a system-health dashboard, and a pipeline diagram. | `npm run dev -w @upskill/showcase`, or the deployed site. |

Where a page on this site describes something the showcase demonstrates live, it links out — for example, the pages produced by the layout grammar and the fixed component set:

- [Homepage.tsx](https://github.com/F4cu/upskill-design-system/blob/main/apps/showcase/src/pages/Homepage.tsx) — the carousel pattern (ADR-006) and Phase 5c components in situ
- [CourseOverview.tsx](https://github.com/F4cu/upskill-design-system/blob/main/apps/showcase/src/pages/CourseOverview.tsx) — the page whose Figma frame (node 96:5854) drove the landmark grammar in ADR-011
- [UserSettings.tsx](https://github.com/F4cu/upskill-design-system/blob/main/apps/showcase/src/pages/UserSettings.tsx) — Phase 5b components
- [Dashboard.tsx](https://github.com/F4cu/upskill-design-system/blob/main/apps/showcase/src/pages/Dashboard.tsx) — the system-health dashboard
- [Pipeline.tsx](https://github.com/F4cu/upskill-design-system/blob/main/apps/showcase/src/pages/Pipeline.tsx) — the interactive pipeline diagram

## Observability map

"Where do I look to know system state" — the frozen-memory files, terminal views, dashboard, and telemetry ledger that answer it, without live API calls:

| Surface | Answers | Open it |
|---|---|---|
| Frozen snapshots (`airtable-governance.json`, `token-usage.json`, `figma-variables.json`, `figma-pattern-frames.json`, `.claude/component-signoff.json`, `.claude/component-review-state.json`, `.claude/component-pipeline.json`, `.claude/component-patterns.json`, `.claude/STATUS_QUO.md`, `.claude/pipeline-status.json`) | "What's the last-captured state of governance, usage, review, and CI/issues — without hitting a live API?" (CLAUDE.md's "Frozen-memory snapshots" table has the full source/capture mapping.) | Read the file directly, or regenerate with `npm run sense` (most files) / `npm run pipeline:status` (`.claude/pipeline-status.json`: CI workflow conclusions + open issues, via `gh`). |
| `npm run status` | "Component and token totals, governance summary, and the latest five token changes — what does the system look like right now?" | Terminal, no args. |
| `npm run status:board` | "Every component's stage and review checklist (visual/code/learnings) in one table." | Terminal, no args. |
| `npm run status:component <Name>` | "Where does this one component stand, and what's the next step?" | `npm run status:component -- <Name>`. |
| The pipeline dashboard | "The same state, visually, as a maintainer-facing dashboard" — component lifecycle (both axes), token governance backlog, Figma drift, open issues, and a DAG of the pipeline itself. | `npm run pipeline-dashboard`, or the showcase's `/dashboard` and `/pipeline` pages. |
| `.claude/run-ledger.json` | "How has the adversarial-review stage actually performed, run over run?" — the committed, append-only per-run review telemetry ledger. | Read the file directly; entries are promoted into it by `npm run handoff:tidy`. |

## How to read this site

Pages 01–06, 09, and 10 each follow the same template:

1. **What it is** — plain description
2. **Why it's built this way** — the real constraint or trade-off, cited from the ADR that records it
3. **How it works, concretely** — real code, config shapes, and file paths from this repo
4. **Diagram** — only where the relationship is genuinely spatial or sequential
5. **Related** — the specific ADRs, commands, and scripts the page draws on

The suggested reading order is the page order — tokens first, because everything downstream consumes them:

- [01 — Token pipeline](01-token-pipeline.md) — the four-layer model, the Style Dictionary build, and why code (not Figma) is the source of truth
- [02 — Component lifecycle](02-component-lifecycle.md) — the usage and spec files, the two-axis lifecycle, and the tests for when a new component is justified
- [03 — Accessibility](03-accessibility.md) — the three-tier a11y contract (plus the automatic story axe sweep) and the jsdom trade-off
- [04 — Layout grammar](04-layout-grammar.md) — the fixed Figma-level → HTML-landmark mapping
- [05 — Governance](05-governance.md) — the Airtable two-way sync and the "don't downgrade done" guard
- [06 — Agentic moments](06-agentic-moments.md) — the lite-agentic charter, the ten moments, and the verified `/add-component` loop
- [07 — CLI reference](07-cli-reference.md) — every command, grouped by purpose
- [08 — Glossary](08-glossary.md) — terms explained for a non-developer collaborator
- [09 — Context engineering](09-context-engineering.md) — the instruction ladder (`AGENTS.md` + `CLAUDE.md` → [nested package `AGENTS.md`](08-glossary.md) → commands → snapshots → handoffs) and the CI gates that keep it honest
- [10 — Machine-readable metadata](10-machine-readable-metadata.md) — the per-component contract (`usage.json` plus its [spec](08-glossary.md)), its validators, the cross-component pattern aggregate, and the write-back loop (reads naturally right after 02)
- [11 — Self-improving loops](11-self-improving-loops.md) — the mechanisms that change their own behavior from evidence: learning loops, measurement ledgers, and the line between a loop that learns and a gate that only checks
- [12 — Taming non-determinism](12-taming-non-determinism.md) — how deterministic structure wraps the model before, during and after generation, so only genuinely ambiguous judgment reaches a human

The thirty-one architectural decision records live in [`docs/decisions/`](decisions/001-component-metadata-schema.md) and are linked from whichever page cites them — they hold the *why* in full; the pages here summarize and point.
