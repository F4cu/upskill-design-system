---
title: "Component lifecycle"
sources:
  - packages/components/component.usage.schema.json
  - scripts/validate-usage.js
  - scripts/sense.js
  - scripts/lib.js
  - docs/decisions/001-component-metadata-schema.md
  - docs/decisions/006-carousel-hook-not-component.md
  - docs/decisions/009-extend-vs-new-vs-internal.md
  - docs/decisions/010-component-lifecycle-two-axes.md
  - docs/decisions/023-subcomponents-compound-components.md
  - docs/decisions/027-component-spec-file.md
# clock reset 2026-07-13: sense.js change was STATUS_QUO rendering only (checklist table, compact maturity lists); stage derivation and checklist semantics unchanged, still accurate
# clock reset 2026-10-09: validate-metadata.js token/tree helpers moved to lib.js and error messages now name the fix (ADR-029 Step 5); the gate this page describes is unchanged, still accurate
# clock reset 2026-12-02: ADR-010 amendment makes the Airtable push/pull on demand instead of automatic (API quota); the axes, ownership and derivation this page describes are unchanged, still accurate
# clock reset 2026-10-01: /code-review fixes in validate-metadata.js (component list = directories only; a children= prop counts as a slot child); behaviour this page describes unchanged, still accurate
# clock reset 2026-10-01: CardVertical metadata learnings + ADR-023 amendment (Figma mirrors the preset; code slot → Figma instance swap, open parts not Figma slots); this page describes no Figma property mapping, still accurate
# clock reset 2026-10-02: ADR-023 amendment (CardHorizontal author: one prop per datum, stays flat props under question 1); the ADR-009/023 test described here is unchanged, still accurate
# clock reset 2026-10-06: ADR-023 amendment (Figma Parent.Root with native slots; example frame per pattern); the ADR-009/023 test described here is unchanged, still accurate
# clock reset 2026-10-07: validate-metadata.js checks tokens.* against the CSS Module (ADR-001 amendment, #117); this page describes no tokens-list semantics, still accurate
# clock reset 2026-10-07: lib.js gains publicComponents(), and validate-metadata.js checks part accepts against the package exports (#98); parts still never enter the set, page still accurate
# clock reset 2026-10-09: /add-component picks full vs standard by risk tier (component:risk); the reviewPath values and checklist mechanics this page owns are unchanged, still accurate
# clock reset 2026-10-11: contract migration Tier 3 (ADR-025/026 amendments: Figma sets aligned, figmaNodeId pattern = node id or "none"; /figma-cli pitfalls for clone placement and auto-layout defaults); this page describes no Figma property detail or figmaNodeId format, still accurate
# clock reset 2026-10-10: validate-metadata.js also checks every <Name>.spec.json parses; the gate command this page describes is unchanged, still accurate
# rewritten 2026-10-12: ADR-027 spec rollout — metadata requires four sections; states/tokens/accessibility live in the spec
# sources 2026-10-12: declares ADR-027, which the spec-rollout rewrite of the schema section now describes
# clock reset 2026-10-12: ADR-023/026 amendments + packages/components AGENTS.md (an optional part maps to a Figma Has <x> boolean; ADR-023 example completion -> Value); this page describes lifecycle stages, not Figma property mappings, still accurate
# clock reset 2026-11-10: ADR-027 amendment adds optional spec sections (anatomyExamples, decisions, ruledOut); this page describes the metadata schema and the gate, not spec sections, still accurate
# 2026-11-10: gate list gains anatomy:test (ADR-030 amendment); ADR-027 amendment adds anatomy builtOnPart/notRendered, which this page doesn't describe
# rewritten 2026-11-10: metadata.json renamed usage.json and relabelled (ADR-001 amendment 2026-11-10); schema paragraph, variants example and gate command updated
# rewritten 2026-11-10: second relabel (ADR-001 second amendment): composition.rules → donts, patterns → composition.patterns {name, useWhen} with stories
# rewritten 2026-11-10: carousel reference is now the CardVertical card-carousel pattern story (ADR-006 amendment); usage:validate also checks pattern names against <Name>.patterns.stories.tsx exports
# rewritten 2026-11-10: ADR-001 third amendment: variants optional (placeholder axes removed), prose lint in usage:validate
# clock reset 2026-11-10: validate-usage.js prose lint now fails the gate (PROSE_FAILS = true); this page describes the gate commands, not the lint rules, still accurate
# clock reset 2026-11-10: usage:validate now checks component-level composition.accepts/containedBy names (#149); this page says nothing about checking containment, still accurate
# rewritten 2026-11-11: usage:validate checks one Figma example frame per pattern against the frozen packages/components/figma-pattern-frames.json (ADR-023 amendment 2026-11-11)
# clock reset 2026-11-11: ADR-027 amendment adds optional anatomyExamples mark/focus; this page describes the metadata schema and the gate, not spec sections, still accurate
# clock reset 2026-11-11: ADR-027 amendment lets builtOnProps follow a parent prop; this page doesn't describe builtOnProps, still accurate
# clock reset 2026-11-12: ADR-023 amendment (parts written in reading order, Root owns visual order; CardVertical #159); this page explains when a component gains parts, not their order, still accurate
# clock reset 2026-11-12 (#165): ADR-023 amendment adds that CardVertical's article is unnamed (heading read first); this page doesn't describe card accessible names, still accurate
# clock reset 2026-11-13: ADR-023 one-line wording fix (Favorite/Menu are tab stops besides the title link); parts and ADR-009 test unchanged, still accurate
# clock reset 2026-11-13 (#174): ADR-023 wording fix (CardVertical's Root is a native <article>, not role="article"); this page doesn't describe card markup, still accurate
# clock reset 2026-11-18: ADR-027 amendment (decisions gain topic and unrendered notes); this page describes the usage schema and the gate, not spec sections, still accurate
# clock reset 2026-11-18: ADR-027 amendment adds featured decisions; this page describes the usage schema and the gate, not spec sections, still accurate
# clock reset 2026-11-18: ADR-027 amendment (decision reason check becomes an error); this page describes the usage schema and the gate, not spec sections, still accurate
# clock reset 2026-11-18: ADR-027 amendment extends the reader-text check to ruledOut and divergences; this page describes the usage schema and the gate, not spec sections, still accurate
# clock reset 2026-11-19: ADR-023 amendment (a part is named by its role; Accordion Subtitle → Meta, Chevron → Indicator); this page doesn't describe part naming, still accurate
---
# Component lifecycle

## What it is

Every component in `packages/components/src/` ships four co-located files — `index.tsx`, a CSS Module (a stylesheet scoped to just that component), a stories file (its Storybook examples), `ComponentName.usage.json` and `ComponentName.spec.json` — and moves through a lifecycle tracked on **two independent axes**: maturity (is it production-ready?) and implementation (where is it in the build-review-learn pipeline?). The usage and spec files are the machine-readable contract that the agentic tooling reads; the two-axis lifecycle is how code-derived state and human sign-off coexist without overwriting each other.

## Why it's built this way

### Metadata as JSON, validated against a schema

[ADR-001](decisions/001-component-metadata-schema.md) records the format decision. Agentic moments like `/component-scaffold` and `/layout-generation` need structured per-component context — purpose, constraints, anti-patterns, relationships — and without a shared schema "each component would accumulate ad-hoc documentation in inconsistent shapes." JSON won over Markdown on evidence: research by Indeed (Diana Wolosin, Into Design Systems 2025) benchmarked 8 MCP configurations across 1,056 prompts and found JSON reduced token cost by ~80% with equal or better accuracy — "JSON is unambiguous: explicit keys, explicit values, no parsing required."

The schema was synthesized from three sources (giorris.dev's `usage`/`variants`/`antiPatterns` base, hvpandya.com's `tokens` list, the LLM Component Schema Standard's `generativeRules`) and deliberately *excludes* some of what those sources include: `anatomy` lives in Storybook instead; `aiHints`/`generativeRules` were distributed into `usage.keywords`, `usage.when`, and composition/layout fields rather than kept as a monolithic block.

The 2026-06-17 amendment tightened it after a foundation review found 7 of 11 metadata files (as they were then called) failed the schema: `variants` became a map of **named axes** (each axis holding `{ options, default, purpose }`), one taxonomy was enforced (`component.category` ∈ `atom|molecule|organism|layout`, `component.type` ∈ `interactive|display|container|input`), and validation moved into CI (now `scripts/validate-usage.js`, ajv — the JSON-schema validator library — draft 2020-12, run in `components-check.yml`).

### Two axes, because one field kept lying

[ADR-010](decisions/010-component-lifecycle-two-axes.md) starts from a concrete symptom: the Airtable Components table had a single `Status` field mixing production-readiness (`beta`/`ready`/`deprecated`) with pipeline progress (`todo`/`in progress`/`in review`). A component that had completed a full adversarial review still showed only `ready`; `Accordion` was `beta` in maturity yet its implementation was finished — one field cannot express both facts. The decision: two axes, each owned by the right process and flowing in the right direction.

| Value | Axis | Owner | Set where |
|---|---|---|---|
| `beta` / `ready` / `deprecated` | Maturity | Code | `component.status` in usage.json → pushed to Airtable's `Maturity` column |
| `in progress` / `in review` | Implementation | Code (derived) | `sense.js` derives from handoff artifacts → pushed to `Implementation` |
| `done` / `todo` | Implementation | **Human** | Set directly in Airtable, pulled into `.claude/component-signoff.json`, never overwritten |

The Implementation axis holds exactly four broad stages (the only values that ever reach Airtable — issue #64, [ADR-010](decisions/010-component-lifecycle-two-axes.md) amendment), and the derivation rules are machine-checkable. `in progress` = code exists but the review pipeline hasn't begun; a `substate` field in `.claude/component-pipeline.json` distinguishes `unreviewed` (no loop artifacts at all — a lone `.snapshot.json` is just a context cache; this replaces the old `established` label) from `scaffold-underway` (a `.run.json` open with no render checkpoint yet). `in review` = generation is complete and renderable, so the **review checklist** has begun — the component stays here, as committable work-in-progress, until human sign-off.

The checklist has four items, rendered per component in `STATUS_QUO.md` and derived at render time by `sense.js` (no stored checklist state): (1) the automated gate — lint, typecheck, build, usage, a11y scripts as one pass/fail item; (2) visual review — a human y/n/other(comments) answer recorded as `visualReview: { status, comments, at }` in `.claude/component-review-state.json` by `/add-component` or `/layout-generation` right after the render checkpoint; (3) code review — labelled "Code and behavioural a11y review — adversarial subagent" for Tier-2 interactive components ([ADR-008](decisions/008-behavioral-a11y-tier.md)), plain "Code review" otherwise; (4) learnings back-fill via `/extract-learnings`. Items a path doesn't require render as explicit `n/a — reason` lines, never silently omitted.

Which review route a component took is recorded in a `reviewPath` field: `full` (`/review-component` — a fresh adversarial reviewer [subagent](08-glossary.md) plus the learnings loop) or `standard` (`/code-review` run inside the working session, no subagent and no separate learnings step, so item 4 is `n/a`). Human `done`/`todo` values win over the derived stage, and the push **never overwrites them** — the "don't downgrade done" guard, covered in [Governance](05-governance.md). Because the two axes never share a column, a pushed value and a human value can never collide: `Accordion` reads `Maturity: beta` + `Implementation: done` simultaneously.

### The three-question test before any new component

[ADR-009](decisions/009-extend-vs-new-vs-internal.md) is the anti-proliferation rule, applied in order:

1. **Same semantic role** (same role, interaction model, visual family; differs only in a containable presentational detail) → **extend** the existing component with a prop or variant. *Example: `trailingIcon` on Button — the low-weight link-styled variant (`ghost`, now `transparent` — ADR-024) already carried the action semantics; icon placement is presentational.*
2. **Different semantic role despite similar shape** (different chrome at rest, different icon axis, different state model, different ARIA role or keyboard contract) → **new component**. *Example: `ButtonArrow` (navigation — bordered, `disabled` state, left/right) vs the Accordion disclosure trigger (borderless at rest, `open/collapsed`, up/down). Per the ADR: "they share a circular shape but nothing else load-bearing."*
3. **Single parent, no other consumer in the fixed set** → **molecule-internal styled element** in the parent's CSS Module, not extracted to `src/components/`. *Example: the Accordion expand trigger — internal to Accordion "the same way `<summary>` is internal to `<details>`."* The signal: you cannot name a second consumer without inventing a hypothetical.

Visual similarity alone is never a reason to create a new component or to merge two that differ in role.

### Parts are not new components

[ADR-023](decisions/023-subcomponents-compound-components.md) adds one more outcome to the test above. Sometimes a requirement passes question 1 (same role, so extend the existing component), yet covering it with props would need several props that are only valid in certain combinations. `CardVertical` was the trigger: a favorite toggle and an overflow menu that must never appear together, plus consumer-specific content such as an instructor row. In that case the component gains **parts** instead of more props: named subcomponents reachable as `CardVertical.Media`, `CardVertical.Body` and so on.

The existing prop API stays as a **preset**, rebuilt from the parts, so nothing breaks. Parts never enter the fixed component set and have no folder of their own. They are declared only in the parent's usage file (`composition.parts`), and the gate checks them like any other usage field. "Make the common configurable, make the uncommon composable": the preset covers the common case, and the parts cover the rest.

### The carousel precedent: sometimes the answer is a hook

[ADR-006](decisions/006-carousel-hook-not-component.md) is the same don't-over-build spirit applied a level up. The Homepage needed a horizontal card carousel; the options were a full `Carousel` component, a hook + documented pattern, or nothing. Prior art split cleanly: Polaris, Atlassian, Radix, and Chakra ship *no* carousel component (primitives + pattern); Carbon, Ant, and Bootstrap ship one but are full product frameworks that accept the maintenance cost; shadcn/ui wraps Embla. The decision: `useCarousel(itemCount, visibleCount)` encapsulates only the error-prone shared logic (offset tracking, `canPrev`/`canNext`, `prev`/`next`/`reset`); layout and markup stay in consuming code, with the CardVertical `card-carousel` pattern story (`CardVertical.patterns.stories.tsx`) as the canonical reference. "Nothing" was rejected because developers would diverge on disabled-state logic and produce off-by-one bugs. The revisit trigger is explicit: 3+ distinct layouts or raised a11y requirements. The a11y trigger fired in November 2026 (#160): the hook gained a focus handler that moves a clipped card into view, and the pattern now carries list semantics, named arrows, and a polite range announcement. It stayed a hook because the additions were state and one handler, not layout (ADR-006 amendment 2026-11-12).

## How it works, concretely

On 2026-11-10 the file was renamed `<Name>.usage.json` and relabelled around composition (ADR-001 amendment of that date). The usage schema (`packages/components/component.usage.schema.json`) requires three top-level properties: `component`, `useWhen`, `composition`, with optional `variants` (one axis per visual prop in the spec; omitted when there is none) and `notFor` (wrong picks, each naming the component to use instead). `composition` holds `accepts`, `containedBy`, `width`, `nests`, the component's named `patterns` (`{ name, useWhen }`, with the code in a same-named story in `<Name>.patterns.stories.tsx` and a same-named Figma example frame, checked against the frozen `figma-pattern-frames.json`), and the rules for combining the component: `limits` (counts that `validate-layout` checks) and `donts` (prose, each with what to do `instead`). `states`, `tokens`, `accessibility` and rules about prop combinations live in each component's `<Name>.spec.json`, its [component spec](08-glossary.md) (ADR-001 amendments, [ADR-027](decisions/027-component-spec-file.md)); a usage file that carries them fails the schema. The token list is whatever the spec's `styles` reference. Scripts that need usage and spec combined in one object read it through `readComponentUsage` in `scripts/lib.js`. What each section holds, why, and who consumes it is the subject of [10 — Machine-readable metadata](10-machine-readable-metadata.md); this page keeps only the lifecycle-relevant shape. `composition` may also carry an optional `parts` list for components with subcomponents (ADR-023); `scripts/validate-usage.js` cross-checks each part's references against real components and sibling parts. A `variants` block modelled as named axes looks like:

```json
"variants": {
  "variant": { "options": ["accent", "neutral"], "default": "neutral",
               "useWhen": { "accent": "The one action a decision region exists for. Brand fill.",
                            "neutral": "Everyday and supporting actions. Bordered." } },
  "size":    { "options": ["sm", "md", "lg"], "default": "md",
               "useWhen": { "sm": "Dense UI: table rows, toolbars.", "md": "Most page contexts.", "lg": "Hero sections." } }
}
```

The fixed component scope grows only by explicit phase decision (see `AGENTS.md` "Components"): the Phase 4–5 core (`Box`, `Stack`, `Inline`, `Text`, `Heading`, `Icon`, `Button`, `TextField`, `Select`, `Checkbox`, `Card`), then 5b (`Avatar`, `AppHeader`, `Breadcrumb`, `Divider`, `ProgressBar`, `CardHorizontal`), 5c (`CardVertical`, `Chip`, `VideoFrame`, `ButtonArrow`, `ScrollArea`), and 5d (`Accordion`, `Badge`, the Button `ghost` variant — renamed `transparent` in ADR-024 — the `useSlider` hook). New components enter through the verified `/add-component` loop or the `/component-scaffold` moment — see [Agentic moments](06-agentic-moments.md).

After any scaffold or edit, the deterministic gate must pass with no manual fixes: `npm run usage:validate && npm run typecheck && npm run build && npm run spec:validate && npm run a11y:coverage && npm run a11y:test && npm run anatomy:test`, plus a render check in both themes in Storybook. `components-check.yml` runs the same gate on every PR.

## Diagram

```mermaid
flowchart TB
    subgraph M[Maturity axis — code-owned]
        direction LR
        beta --> ready --> deprecated
    end
    subgraph I[Implementation axis]
        direction LR
        subgraph derived[derived by sense.js]
            inprogress["in progress<br/>(unreviewed / scaffold-underway)"]
            inreview["in review<br/>(checklist: gate → visual → code review → learnings)"]
            inprogress --> inreview
        end
        subgraph human[human-set in Airtable]
            todo
            done
        end
    end
    meta[component.status<br/>in usage.json] --> M
    artifacts[.review.json / .run.json / visualReview<br/>handoff artifacts + review state] --> derived
    M -->|pushed| A[(Airtable<br/>Maturity column)]
    derived -->|pushed, skips cell<br/>if human value present| B[(Airtable<br/>Implementation column)]
    human -->|pulled, wins over derived| B
```

## Related

- ADRs: [001 — Metadata schema](decisions/001-component-metadata-schema.md) (+ amendment), [006 — Carousel as hook](decisions/006-carousel-hook-not-component.md), [009 — Extend vs new vs internal](decisions/009-extend-vs-new-vs-internal.md), [010 — Two-axis lifecycle](decisions/010-component-lifecycle-two-axes.md), [023 — Subcomponents](decisions/023-subcomponents-compound-components.md)
- Commands: `/component-scaffold`, `/add-component` (in `.claude/commands/`)
- Scripts: `npm run usage:validate`, `npm run sense`, `npm run typecheck`, `npm run build` — see the [CLI reference](07-cli-reference.md)
