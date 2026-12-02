---
title: "Taming non-determinism"
sources:
  - packages/components/component.usage.schema.json
  - scripts/validate-usage.js
  - docs/decisions/001-component-metadata-schema.md
  - docs/decisions/007-verified-component-loop.md
  - docs/decisions/008-behavioral-a11y-tier.md
  - docs/decisions/011-layout-landmark-grammar.md
  - scripts/validate-spec.js
  - docs/decisions/027-component-spec-file.md
# clock reset 2026-12-02: ADR-007 amendment text moved the run ledger to .claude/run-ledger.json (ADR-015 amendment); this page cites no ledger path, still accurate
# clock reset 2026-10-01: /code-review fixes in validate-metadata.js (component list = directories only; a children= prop counts as a slot child); behaviour this page describes unchanged, still accurate
# clock reset 2026-10-07: validate-metadata.js reads the component set from the package exports, shared with validate-layout.js (#98); the set is still fixed and canonical in CLAUDE.md, page still accurate
# clock reset 2026-10-09: ADR-007 amendment (ADR-029) makes the reviewer risk-triggered, not yet implemented; the schema and validator constraints this page describes are unchanged, still accurate
# clock reset 2026-10-11: component.schema.json adds a figmaNodeId pattern (node id or "none", ADR-026 Tier 3 amendment); the constraints this page describes are unchanged, still accurate
# 2026-10-09: reviewer sentence notes it is now risk-triggered (interactive only, ADR-029)
# 2026-10-09: tokens.* derived by script; validator errors name the fix (ADR-029 Step 5)
# clock reset 2026-10-10: validate-metadata.js also checks every <Name>.spec.json parses; this page describes the gate's role, not its check list, still accurate
# rewritten 2026-10-12: token checking moved from metadata tokens.* to spec styles via spec:validate (ADR-001/027 amendments 2026-10-11)
# sources 2026-10-12: declares scripts/validate-spec.js and ADR-027, since the token check this page describes moved to spec:validate
# clock reset 2026-11-10: validate-spec.js checks anatomyExamples and decision ADR refs (ADR-027 amendment); this page describes the token and prop checks, which are unchanged, still accurate
# 2026-11-10: gate list gains anatomy:test; validate-spec.js checks builtOnPart (ADR-027/030 amendments)
# clock reset 2026-11-10: spec:validate also blocks prop-vocabulary violations (ADR-026 amendment 2026-11-10); the gate list on this page is unchanged, still accurate
# rewritten 2026-11-10: citations and parts name usage.json fields; gate command uses usage:validate (ADR-001 amendment 2026-11-10)
# rewritten 2026-11-10: second relabel (ADR-001 second amendment): composition.rules → donts, patterns → composition.patterns {name, useWhen} with stories
# clock reset 2026-11-10: pattern tree dropped and pattern-story export check added to usage:validate; this page's account of the deterministic gates still holds
# clock reset 2026-11-10: ADR-001 third amendment (variants optional, prose lint as warnings in usage:validate); the gate and checks this page describes are unchanged, still accurate
# clock reset 2026-11-10: validate-usage.js prose lint now fails the gate (PROSE_FAILS = true); this page describes the gate commands, not the lint rules, still accurate
# clock reset 2026-11-10: usage:validate now checks component-level composition.accepts/containedBy names (#149); this page says nothing about checking containment, still accurate
# clock reset 2026-11-10: spec:validate checks each prop name against its spec concept (ADR-026 amendment, #150); this page does not describe concepts, still accurate
# clock reset 2026-11-11: usage:validate checks one Figma example frame per pattern against the frozen packages/components/figma-pattern-frames.json (ADR-023 amendment 2026-11-11); this page describes the gate's role, not its check list, still accurate
# clock reset 2026-11-11: validate-spec.js checks anatomyExamples mark/focus (ADR-027 amendment); this page describes the token and prop checks, which are unchanged, still accurate
# clock reset 2026-11-11: validate-spec.js checks builtOnProps mappings (ADR-027 amendment); this page describes the token and prop checks, which are unchanged, still accurate
# clock reset 2026-11-18: validate-spec.js reports long or internal decision reasons as backlog (ADR-027 amendment); this page describes the token and prop checks, which are unchanged, still accurate
# clock reset 2026-11-18: validate-spec.js caps featured decisions at 8 (ADR-027 amendment); this page describes the token and prop checks, which are unchanged, still accurate
# clock reset 2026-11-18: validate-spec.js fails long or internal decision reasons (ADR-027 amendment); this page describes the token and prop checks, which are unchanged, still accurate
# clock reset 2026-11-18: validate-spec.js checks ruledOut reasons and divergence decisions too (ADR-027 amendment); this page describes the token and prop checks, which are unchanged, still accurate
---
# Taming non-determinism

## What it is

The same prompt run twice against the same model does not produce the same output — the wording drifts, and so can the decisions ([Deterministic vs. Probabilistic](08-glossary.md)). That is fine for drafting prose and fatal for a design system, where an agent that scaffolds a component or generates a page needs to land on a result a human can trust without re-checking every line. This system's answer is not to make the model deterministic — it can't — but to wrap the probabilistic core in deterministic structure at three points: **before** it generates (stabilize the input), **during** (constrain the decision space), and **after** (verify the output mechanically). What's left over — a thin band of genuinely ambiguous judgment — is the only place variance is allowed to reach a human, and even that band is measured rather than trusted.

The underlying principle, stated plainly in the [glossary](08-glossary.md), is that the deterministic gate "exists specifically to keep the parts that can be deterministic out of an agent's hands." Everything below is that principle applied at each of the three points.

| Move | Where it acts | What it removes | Owned by |
|---|---|---|---|
| Stabilize the input | Before generation | Run-to-run variance in *what the agent reads* | Frozen snapshots — [CLAUDE.md](../CLAUDE.md), `scripts/sense.js` |
| Constrain the generation | During generation | Freedom to invent structure, values, or components | [Metadata contract](10-machine-readable-metadata.md), [layout grammar](04-layout-grammar.md), fixed component set |
| Verify the output | After generation | Variance that slipped through, before it reaches `main` | [Deterministic gate](02-component-lifecycle.md) + [one adversarial reviewer](06-agentic-moments.md) |

## Why it's built this way

The naïve fix for "the agent gave a different answer this time" is to give it more context — more of the design system in the prompt, more examples, more rules. This system's standing principle is the opposite, and it is backed by a measured result rather than a preference: [ADR-013](decisions/013-cross-component-pattern-schema.md)'s pre-registered harness found that adding the cross-component pattern file to every generation task *helped* layout work but *worsened* component scaffolds — the larger aggregate crowded out the model's attention on the narrower rules a scaffold has to hit ([Self-improving loops](11-self-improving-loops.md)). Stability comes from **narrowing** what the model has to attend to, not widening it, and the amount of narrowing is calibrated by measurement per task, not maximized on faith.

The three moves also map onto a distinction Anthropic frames directly, quoted in [The numbers](case-study-source/08-measured-impact.md): tooling is "a contract between deterministic systems and non-deterministic agents." The script layer, the frozen snapshots, and the gate are the deterministic side of that contract; the agent is the non-deterministic side; the metadata and layout grammars are the interface between them. Naming the three moves as one strategy matters because each is documented elsewhere as a local fix — frozen snapshots as a cost saving, the metadata schema as a reuse contract, the gate as a quality bar — and the through-line that they are all the *same* move against the *same* problem is invisible until stated.

## How it works, concretely

### Move 1 — Stabilize the input

Every agentic moment reads the system's status quo from **committed files, never live APIs** ([CLAUDE.md](../CLAUDE.md)'s frozen-memory table; [Context engineering](09-context-engineering.md)). Governance state, token usage, Figma variables, component pipeline and review state, pattern aggregate, and pipeline status are each captured into a committed JSON artifact by a script (`scripts/sense.js`, `scripts/airtable-pull.js`, and siblings), and the agent reads the artifact. A committed read returns the identical bytes every time — within a session and across sessions — until the next `npm run sense` or governance pull deliberately refreshes it. A live Figma or Airtable call has none of those guarantees: it can return different data on a second call, fail on a rate limit, or hit an Enterprise-gated endpoint that isn't available on this plan at all (the Figma Variables REST API, [ADR-012](decisions/012-brand-layer-multi-brand.md); [Token pipeline](01-token-pipeline.md)). CLAUDE.md states the intent directly: the snapshots "shield agents from rate limits and keep each agent's context small."

The stabilizer even guards against manufacturing false variance in its *own* output: `sense.js`'s `writeIfChanged` blanks wall-clock-only fields before writing, so re-running with no real change produces zero diff rather than a new timestamp every day ([Self-improving loops](11-self-improving-loops.md)).

### Move 2 — Constrain the generation

The generation moments cannot invent freely; each is boxed by a machine-checkable contract.

- **Values are referenced, not authored.** Components consume built token output, never raw values, and the tokens a component's [spec](08-glossary.md) `styles` reference are *checked against the build and the code* by `spec:validate`. Each token must be defined in the built token CSS, so a token that was renamed or never existed fails the same PR that would ship it. The set must also equal what the component's CSS Module and `index.tsx` read, so the spec can't claim tokens the component doesn't read or leave out ones it does. There is no separate hand-written token list to drift ([Machine-readable metadata](10-machine-readable-metadata.md)). The model cannot reach for a value outside the system.
- **Structure is locked before selection.** `/layout-generation`'s mandatory first pass is the [landmark grammar](04-layout-grammar.md) — a fixed Page → Header → Section → Container → Column → Component → Footer mapping, settled "before any component selection or spacing happens" ([ADR-011](decisions/011-layout-landmark-grammar.md)) and enforced by `npm run layout:validate`. Every structural choice must then *cite* a `composition.accepts`/`containedBy`, `composition.limits`/`donts` or `composition.patterns` field in a usage file — a graph the agent walks, not prose it interprets ([Machine-readable metadata](10-machine-readable-metadata.md)).
- **The component set is fixed, and expansion is gated.** New components come only from a canonical list ([CLAUDE.md](../CLAUDE.md)); [ADR-009](decisions/009-extend-vs-new-vs-internal.md)'s three-question test decides prop-vs-new-component-vs-internal-element, so "I'll just make a new one" is not a move the model gets to make unprompted. The same holds one level down: a component's subcomponents (`CardVertical.Body`, `CardVertical.Action`) are declared in its usage file's `composition.parts`, each with the children it accepts and the parent it must sit in, so `usage:validate` and `layout:validate` can reject a composed card that invents a part or nests one in the wrong place ([ADR-023](decisions/023-subcomponents-compound-components.md)).
- **The model is asked for its least creative behavior.** Every agentic moment wants low-temperature output — "writing a component or migrating a token usage should be as repeatable as possible, not creative" ([Temperature](08-glossary.md)).

### Move 3 — Verify the output

Whatever variance survives moves 1 and 2 is caught before it reaches human review. The [deterministic gate](08-glossary.md) — `npm run usage:validate && npm run typecheck && npm run build && npm run spec:validate && npm run a11y:coverage && npm run a11y:test && npm run anatomy:test`, plus `patterns:generate` staleness — is built entirely from *deterministic assertions*: exact, mechanical pass/fail checks with no judgment involved, run identically in the loop and in `components-check.yml` on every PR ([Component lifecycle](02-component-lifecycle.md)). If it fails, the loop bounces back to the scaffold stage rather than pushing the output forward ([ADR-007](decisions/007-verified-component-loop.md)). `layout:validate` plays the same role for layout files, and screenshot baselines ([ADR-019](decisions/019-screenshot-baseline-visual-regression.md)) add a perceptual diff so an unintended pixel shift is caught mechanically too.

## Where determinism ends — and why that's the point

Not everything can be reduced to a rule, and the system is explicit about the seam. The deterministic gate absorbs "the boring 90%" — validation, typecheck, build, three tiers of accessibility checking, contrast math — leaving the maintainer's judgment for "the sliver that's genuinely ambiguous: does this component's ARIA contract actually match its keyboard behavior, does this layout choice cite a real metadata relationship" ([Benefits by audience](case-study-source/02-benefits-by-audience.md)). That sliver is where the one fresh [adversarial reviewer](06-agentic-moments.md) works — a *probabilistic* check on the part no deterministic assertion can reach. Since [ADR-029](decisions/029-tiered-context-architecture.md) that subagent runs only for interactive components, where its catches concentrated. Display components get the same judgment in-session through `/code-review`.

The honest move is that this last, irreducibly non-deterministic stage is itself measured rather than assumed worthwhile. `run-ledger.json`'s `reviewerFindingsBeyondGateCount` records exactly how many findings the reviewer caught that the gate could not, so "is the probabilistic stage worth its cost" is answered from receipts, not intuition ([Self-improving loops](11-self-improving-loops.md); [ADR-007](decisions/007-verified-component-loop.md)). And the receipts are read honestly: the ledger records post-pass runs only, so "12 of 12 runs passed the gate" is evidence that no failure survived to the record — not proof that gates never fail mid-loop ([The numbers](case-study-source/08-measured-impact.md)). The goal was never zero non-determinism. It was to push the probabilistic surface down to the smallest band that genuinely needs judgment, wrap the rest in structure that behaves the same way every time, and measure whether that last band earns its keep.

## Diagram

```mermaid
flowchart LR
    subgraph M1["1 · Stabilize input"]
      FS["Frozen snapshots<br/>(committed JSON, not live APIs)"]
    end
    subgraph M2["2 · Constrain generation"]
      MD["Metadata contract<br/>+ layout grammar<br/>+ fixed component set"]
    end
    CORE(("Probabilistic<br/>core<br/>(the agent)"))
    subgraph M3["3 · Verify output"]
      GATE["Deterministic gate<br/>(pass/fail, no judgment)"]
      REV["One adversarial reviewer<br/>(the irreducible sliver)"]
    end
    FS --> CORE
    MD --> CORE
    CORE --> GATE
    GATE -->|fail| MD
    GATE -->|pass| REV
    REV --> PR["Human PR"]
    REV -.->|findings| LED["run-ledger.json<br/>(measures the sliver's ROI)"]
```

## Related

- Docs: [Context engineering](09-context-engineering.md), [Machine-readable metadata](10-machine-readable-metadata.md), [Layout grammar](04-layout-grammar.md), [Component lifecycle](02-component-lifecycle.md), [Self-improving loops](11-self-improving-loops.md), [Agentic moments](06-agentic-moments.md), [Glossary](08-glossary.md)
- ADRs: [001 — Component metadata schema](decisions/001-component-metadata-schema.md), [007 — Verified component loop](decisions/007-verified-component-loop.md), [008 — Behavioral a11y tier](decisions/008-behavioral-a11y-tier.md), [009 — Extend vs new vs internal](decisions/009-extend-vs-new-vs-internal.md), [011 — Layout landmark grammar](decisions/011-layout-landmark-grammar.md), [013 — Cross-component pattern schema](decisions/013-cross-component-pattern-schema.md), [023 — Subcomponents](decisions/023-subcomponents-compound-components.md)
- Scripts: `npm run sense`, `npm run usage:validate`, `npm run layout:validate` — see the [CLI reference](07-cli-reference.md)
- Case study: [Automation vs. agents](case-study-source/03-automation-vs-agents.md), [The metadata contract](case-study-source/06-machine-readable-contract.md), [The numbers](case-study-source/08-measured-impact.md)
