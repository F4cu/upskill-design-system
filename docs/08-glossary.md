---
title: "Glossary"
sources:
  - .claude/commands/*.md
  - packages/*/AGENTS.md
  - .claude/agents/adversarial-reviewer.md
# clock reset 2026-12-02: add-component.md's Phase 9 pointer now names phase-history.md instead of ROADMAP; this page defines no phase terms, still accurate
  - scripts/sense.js
  - packages/components/component.usage.schema.json
  - docs/decisions/007-verified-component-loop.md
  - docs/decisions/020-layout-prop-attribute-selectors.md
# clock reset 2026-07-08: /extract-learnings routing widened; glossary only lists the moment, still accurate
# clock reset 2026-07-10: sense.js lighter-path review recognition; glossary defines no stage-derivation rules, still accurate
# clock reset 2026-07-10: four commands gain deterministic-gate steps (PR #58); glossary defines no per-command procedures, still accurate
# clock reset 2026-07-13: sense.js change was STATUS_QUO rendering only (checklist table, compact maturity lists); stage derivation and checklist semantics unchanged, still accurate
# clock reset 2026-07-21: layout-generation.md's inline-style column-fill wording changed (grow/minWidth/maxWidth props); glossary defines no per-command prop syntax, still accurate
# clock reset 2026-07-21: added Enum entry alongside ADR-020 (layout props → data-attributes); no prior entry went stale
# clock reset 2026-07-23: ADR-007 promoted proposed→accepted (exit condition met: Accordion 2026-07-09, 12 ledger runs) — status flip + amendment only, loop mechanics unchanged, page still accurate
# rewritten 2026-07-23: Review checklist entry trimmed to a definition + pointer — 02-component-lifecycle is the single prose owner of checklist mechanics (dedup, ADR audit)
# clock reset 2026-10-01: adds /figma-cli (a command, not a moment) and switches moments 1 and 5 to figma-cli transport; glossary's moment list and definitions unchanged, still accurate
# rewritten 2026-10-01: added Subcomponent (part), Slot, Open part entries for ADR-023 (composition.parts schema + components.md rule block)
# clock reset 2026-10-02: components.md gains a one-prop-per-datum rule line (ADR-023 amendment 2026-10-02); no new glossary term, still accurate
# clock reset 2026-10-02: tokens-author Conventions gains a bullet (component dimension without a token → size primitive + named device alias, never raw px); this page doesn't list the convention bullets, still accurate
# clock reset 2026-10-06: figma-variable-push.md example path swapped (button.ghost → button.danger.default); no term changed, still accurate
# rewritten 2026-10-06: Slot and Open part entries say how each maps to Figma (ADR-023 amendment 2026-10-06: code slot = instance swap, open part = native slot on Parent.Root)
# clock reset 2026-10-07: /component-scaffold gains an API proposal step and /add-component Stage 1 names it (ADR-026); Scaffold entry stays accurate at its level of detail, no new term
# clock reset 2026-10-07: components.md vocabulary adds pressed-for-filter-chips and the default-value rule; no glossary term changed, still accurate
# clock reset 2026-10-07: components.md Figma line lists two more recorded mappings (Text, Status); no glossary term changed, still accurate
# clock reset 2026-10-07: /figma-cli gains a Plugin API pitfalls list; no glossary term changed, still accurate
# clock reset 2026-10-07: parent-variant rule for nested state (TextField Has error) added to ADR-026, components.md Figma line and /figma-cli pitfalls; no glossary term changed, still accurate
# clock reset 2026-10-07: /figma-cli pitfalls gain the variant drag-out note; TextField set id updated in ADR-026; no glossary term changed, still accurate
# clock reset 2026-10-07: .claude/rules/components.md gains the focus-ring line (ADR-028); the State entry still says interaction focus is CSS-only, still accurate
# clock reset 2026-10-07: validate-metadata.js and lib.js share the package-export component set (#98); this page doesn't describe how validators define a component, still accurate
# rewritten 2026-10-08: /add-component, /component-scaffold and /review-component gain an --eval mode; the Evaluation Harness entry said the repo had none and now names the pattern-accuracy harness and the harness-ablation eval
# clock reset 2026-10-09: ADR-007 amendment (ADR-029) records a risk-triggered reviewer, not yet implemented in the commands; no glossary term changed, still accurate
# 2026-10-09: Review path entry names the risk-tier choice /add-component now makes (ADR-029)
# clock reset 2026-10-09: /component-scaffold and /add-component Stage 1 fill tokens.* via metadata:derive-tokens (ADR-029 Step 5); no new term, Scaffold and gate entries still accurate
# rewritten 2026-10-10: Props and variants and Open part say how Figma names them (ADR-026 amendment 2026-10-10: Style → Variant, default native slot → Children)
# clock reset 2026-10-10: /figma-cli pitfalls gain the truncated-snapshot note; no glossary term changed, still accurate
# rewritten 2026-10-10: State entry adds active (momentary :active) and contrasts it with pressed (aria-pressed toggle), per the packages/components/AGENTS.md State model line (ADR-025 amendment 2026-10-10)
# clock reset 2026-10-10: vocabulary gains a current (aria-current) row and /layout-generation's navItems use current (ADR-026 Tier 1); no glossary term changed, still accurate
# clock reset 2026-10-10: packages/components/AGENTS.md active line names the TextField/Select exemption (ADR-025 Tier 2); the State entry already covers active, still accurate
# clock reset 2026-10-11: contract migration Tier 3 (ADR-025/026 amendments: Figma sets aligned, figmaNodeId pattern = node id or "none"; /figma-cli pitfalls for clone placement and auto-layout defaults); this page describes no Figma property detail or figmaNodeId format, still accurate
# rewritten 2026-10-12: ADR-027 spec rollout — new Component spec entry; Component metadata, States, Scaffold and Deterministic gate entries updated
# clock reset 2026-10-12: packages/components/AGENTS.md gate line adds spec:validate and its a11y-coverage parenthesis is fixed; the Deterministic gate entry already lists spec:validate, still accurate
# clock reset 2026-10-12: ADR-023/026 amendments + packages/components AGENTS.md (an optional part maps to a Figma Has <x> boolean; ADR-023 example completion -> Value) and /component-scaffold spec-template wording (every component has a spec since the ADR-027 backfill); no new term, Scaffold and Component spec entries still accurate
# 2026-11-10: Component spec entry mentions the optional decisions and ruledOut sections (ADR-027 amendment); packages/components AGENTS.md ruledOut line + contrast aside shortened
# 2026-11-10: gate list gains anatomy:test (data-part markers, ADR-030 amendment); packages/components AGENTS.md part-marker rule
# clock reset 2026-11-10: CLAUDE.md moment table becomes a one-line index; packages/components/AGENTS.md stories/metadata/a11y sections condensed to rules (ADR-029 amendment 2026-11-10); no glossary entry describes those sections, still accurate
# clock reset 2026-11-10: spec:validate gains the blocking prop-vocabulary check (ADR-026 amendment 2026-11-10); the Spec and Deterministic gate entries don't enumerate its checks, still accurate
# rewritten 2026-11-10: Component metadata entry renamed Component usage file; spec entry notes layout generation reads constraints (ADR-001 amendment 2026-11-10)
# rewritten 2026-11-10: pattern aggregate entry no longer cites the composedOf drift check (removed with the usage.json rename); usage schema dropped patterns[].tree, other entries still accurate
# rewritten 2026-11-10: Props and variants: only real props get an axis (ADR-001 third amendment)
# clock reset 2026-11-10: usage:validate now checks component-level composition.accepts/containedBy names (#149); this page says nothing about checking containment, still accurate
# clock reset 2026-11-10: spec:validate checks each prop name against its spec concept (ADR-026 amendment, #150); this page does not describe concepts, still accurate
# rewritten 2026-11-11: Frozen snapshot entry lists figma-pattern-frames.json (ADR-023 amendment 2026-11-11)
# clock reset 2026-11-11: /layout-generation's final step names the limits-driven composition check and the grammar table points at the fixed set instead of a count; nothing here described either, still accurate
# clock reset 2026-11-12 (#163): .carousel-outer now owns the carousel clip, mobile native scroll fixed; this page never describes the clip container, still accurate
# clock reset 2026-11-18: /extract-learnings drafts spec decisions with a topic in the reader-facing form; no glossary term describes decision drafting, still accurate
# clock reset 2026-11-19: /review-component, the adversarial reviewer and /extract-learnings handle ruledOut[] (reproposes, .run.json rejected[] → spec ruledOut); this page defines the ledger by reviewerFindingsBeyondGateCount and has no ruledOut term, still accurate
---
# Glossary

Terms that come up in design system and developer conversations, explained for a non-developer collaborator. Terms are grouped by topic; each group maps loosely to one of this site's pages — [component architecture](02-component-lifecycle.md), [design tokens](01-token-pipeline.md), [governance](05-governance.md), and [agentic loops](06-agentic-moments.md).

---

## Design System Fundamentals

**Atom**
The smallest, most self-contained component in the system — one that doesn't depend on other components to function. `Button`, `Text`, `Icon`, and `Chip` are atoms. They can be used anywhere and composed into larger things. Contrast with molecule.

**Children**
The content you place *inside* a component when using it. In JSX, children are whatever sits between the opening and closing tags: `<Card>this is the children</Card>`. Some components (like `Box` or `Stack`) exist entirely to wrap and arrange their children. Others (like `Button`) accept children as the label text. A component that doesn't accept children is self-closing: `<Icon name="arrow" />`.

**Composition**
Building a complex UI by combining simple, focused components rather than creating one large component that does everything. In this repo, a course card row is not a `CourseCarousel` component — it is `ScrollArea` wrapping `Inline` wrapping several `CardVertical` components. Each piece stays simple and reusable; complexity lives in how they are arranged.

**Coupled**
Two things are coupled when one depends on the other — changing or using one affects the other. For example, if `useSlider` needed to read the scroll position from a `ScrollArea`, they would be coupled. Coupling is not always bad, but it makes things harder to change independently. The opposite of orthogonal.

**Enum**
Short for "enumeration" — a value restricted to one of a small, fixed, named set of options, as opposed to a free-form string or number. `Stack`'s `gap` prop is an enum: it only ever accepts `xs | sm | md | lg | xl | xxl`, never an arbitrary string like `"17px"`. TypeScript writes this as a union type (`'xs' | 'sm' | 'md' | ...`), which is what makes passing an unlisted value a compile error rather than a silent bug. Enum-shaped props are the ones ADR-020 renders as `data-*` attributes with a matching CSS attribute selector per option (`[data-gap="lg"]`) — the fixed set of options maps cleanly to a fixed set of CSS rules. Contrast with a continuous-value prop like `minWidth`, which accepts any string/number and so is set as a raw inline style instead (ADR-011). See also Props and variants.

**Hook (Claude Code)**
A shell command that runs automatically when Claude does something — for example, "run the linter after every file edit." Configured in `.claude/settings.json`. Unrelated to React hooks despite sharing the name.

**Implementation stage**
Where a component sits in the build-review-sign-off pipeline — one axis of the two-axis lifecycle (the other is maturity: `beta`/`ready`/`deprecated`). Exactly four broad stages exist, and only these four ever reach Airtable's `Implementation` column: `todo` (human-set — planned, no code yet), `in progress` (derived — code exists but the review pipeline hasn't begun), `in review` (derived — generation is complete and renderable; the review checklist is open, and the component stays here as committable work-in-progress until sign-off), and `done` (human-set sign-off). `sense.js` derives the two middle stages from handoff artifacts; the human values always win and are never overwritten. See also Sub-state (pipeline), Review checklist.

**Layout component**
A component whose only job is to control how its children are arranged in space — it has no visual style of its own. `Box`, `Stack`, and `Inline` are layout components. They set spacing, direction, and alignment via tokens but render no color, border, or background. Contrast with content component.

**Content component**
A component that carries visual meaning or user interaction: `Button`, `Text`, `Heading`, `Card`, `TextField`. Content components may use layout components internally, but from the outside they present a styled, meaningful piece of UI. Contrast with layout component.

**Molecule**
A component built from two or more atoms combined into a small, reusable unit. `Card` is a molecule — it composes `Text`, `Heading`, and layout primitives into a single thing with its own purpose. Molecules are still general enough to be reused across the product. Contrast with atom.

**Open part**
A subcomponent that accepts several children from a fixed list and lays them out with a layout component whose spacing is set by the part, not by the consumer. `CardVertical.Body` is an open part: it renders a `Stack` with small gaps and accepts `Title`, `Meta`, `Text`, `Badge` and a few others. You can't pass it a `gap`; for different spacing you nest your own `Stack` or `Inline` inside. In Figma, an open part is a native slot on the separate `CardVertical.Root` component, with the same fixed gap; the preset component set keeps it as a fixed layer so its text properties stay on the top layer. A native slot is named after its code prop: `Children` when it is the part's one default slot (`CardVertical.Meta`), otherwise the part's name (`Body` on `CardVertical.Root`). See also Subcomponent (part), Slot.

**Orthogonal**
Two things are orthogonal when they are fully independent — using or changing one has no effect on the other. In this repo, `ScrollArea` (native browser scroll), `useCarousel` (JS-animated carousel), and `useSlider` (fade-in step-through) are orthogonal: they solve different problems and share no state or implementation. The opposite of coupled.

**Props and variants**
Props are the inputs you pass to a component to control its appearance or behavior — similar to settings or options. For example, `<Button size="lg" disabled>Save</Button>` passes a `size` prop and a `disabled` prop. A **variant** is a specific type of prop that switches between named visual styles: `<Button variant="accent">` vs `<Button variant="neutral">`. Figma uses the same name, cased `Variant`. In this repo's usage files, variants are modelled as named axes — each axis (like `variant` or `size`) lists its options, its default, and when to use each option. Only real props get an axis, so a component with no visual prop has no variants. This is how the scaffold and layout tools know what combinations a component supports.

**Review checklist**
The four items a component clears while in the `in review` stage: automated gate, visual review, code review, learnings back-fill. Derivation rules, per-path behavior, and the `n/a — reason` convention live in [Component lifecycle](02-component-lifecycle.md#two-axes-because-one-field-kept-lying) — the single prose owner of the checklist mechanics. See also Review path, Visual review.

**Review path**
Which review route a component or layout took, recorded as `reviewPath` in the review artifacts. Two values: `full` (`/review-component` — one fresh, read-only adversarial subagent reviews with independent context, followed by the `/extract-learnings` loop) and `standard` (`/code-review` run on the diff inside the working session — no subagent, no separate learnings step, so checklist item 4 is `n/a`). `/add-component` picks the path by risk tier: `full` for interactive components, `standard` for display ones (`npm run component:risk`, ADR-029). See also Adversarial Review, Subagent.

**Scaffold**
To generate the skeleton files for a new component — the `spec.json` (see Component spec; written first, from the API proposal: the anatomy and props table the developer approves before any file is written), `index.tsx`, CSS module, stories file, and `usage.json` — from a template, before any real logic is written. Scaffolding creates the structure; the developer (or agent) fills in the details afterward. In this repo the `/component-scaffold` command does this.

**Slot**
A place inside a component that takes exactly one child chosen from a short list. `CardVertical.Action` is a slot: it holds either one `Favorite` button or one `Menu`, never both. In Figma, this kind of slot is an instance-swap property, so the same name and the same choices exist on both sides. It is not a Figma native slot: those mirror open parts. See also Subcomponent (part), Open part.

**State (component)**
The different conditions a component can be in that change its appearance or behavior. Common states: `default`, `hover` (cursor is over it), `focused` (selected via keyboard), `disabled` (not interactive), `loading`, `error`. States are defined in each component's `spec.json` and are distinct from React state (the internal data a component holds) — though the two are related: a component uses React state to track which visual state it is currently in. The system groups states by who sets them ([ADR-025](decisions/025-component-state-model.md)):
- **Interactive** states (hover, focus, active) come from the user at runtime. CSS handles them and they are never a prop. **Active** is the brief feedback a control such as `Button` or `Chip` shows while a pointer or the Space key is held down (CSS `:active`).
- **Configured** states are set by the app through props: toggles such as `pressed` or `checked`, flags such as `disabled` or `loading`, a lifecycle derived from data (a course's progress percentage), and the fallback shown when an optional prop is left out (no image).
- **Derived** states are what the component computes for assistive technology, such as `aria-pressed` or `aria-busy`. They are never props.

In Figma, the property name `State` holds only interactive states. Every configured state is its own property, so `disabled` is a `Disabled` boolean rather than a `State` value, and combinations such as checked and disabled can be shown.

Don't confuse active with **pressed**. Pressed is an on/off toggle that stays set after the click, such as a filter `Chip` the user has switched on. It is a prop that the code using the Chip controls, and screen readers announce through `aria-pressed`. A toggle has both: a Chip shows active while you press it, whether it is pressed or not. See also Props and variants.

**Sub-state (pipeline)**
A finer-grained label under the `in progress` implementation stage, recorded only in `.claude/component-pipeline.json` and `STATUS_QUO.md` — never pushed to Airtable. Two values: `unreviewed` (code exists but no loop artifacts at all — this replaces the old `established` stage label) and `scaffold-underway` (a `.run.json` is open but the component hasn't reached its render checkpoint yet). See also Implementation stage.

**Subcomponent (part)**
A named piece of a component that you can use on its own to assemble that component differently, written with a dot: `CardVertical.Media`, `CardVertical.Title`. Parts are not new components. They have no folder, are not in the fixed component set, and are declared only in the parent's usage file (`composition.parts`). The plain `<CardVertical … />` still works as a ready-made "preset" built from the same parts; you reach for the parts only when the preset can't express what you need. Each part is `fixed` (content and state only), a slot, or an open part. ADR-023 records the convention. See also Slot, Open part, Composition.

**Visual review**
The human yes/no/other judgment on a freshly rendered component or layout, given in Storybook right after the render checkpoint. `/add-component` and `/layout-generation` record the answer as a `visualReview` record (`status: approved | changes-requested`, `comments`, `at`) in `.claude/component-review-state.json` — it is item 2 of the review checklist. See also Review checklist, Screenshot baseline.

**Screenshot baseline**
A committed PNG file capturing the expected visual output of a component's canonical story in one theme (light or dark). Unlike `visualReview` (a human judgment), a screenshot baseline is a reference image used for automated perceptual diff (ADR-019) — running `npm run screenshot:check` compares fresh screenshots against baselines to catch unintended pixel shifts. Stored in `packages/components/screenshots/`, named `<story-id>.light.png` / `<story-id>.dark.png`; re-baselined with `npm run screenshot:approve` after an approved visual change. Not to be confused with frozen-snapshot "baseline" (the `airtable-governance.json`, `token-usage.json` sense).

**Wrapper**
A component (or element) whose only purpose is to surround something else — to add styling, behavior, or structure without contributing visible content of its own. `ScrollArea` is a wrapper: it adds hidden-scrollbar overflow behavior to whatever is inside it. `Box` is a wrapper: it applies spacing and layout rules. Wrappers are often thin — just a `div` with a CSS class or a few props — and they rely on composition to do meaningful work.

---

## React concepts

**Component tree (React)**
The nested hierarchy of React components in an application. The root component sits at the top; it renders child components, each of which may render further children, forming a tree. Props and data flow downward from parent to child; events bubble upward. In this repo, a layout like `ScrollArea > Inline > CardVertical` is a fragment of a component tree, and the `/layout-generation` command produces a React component tree for a page — each structural choice annotated by the metadata rule that justified it.

**Hook (React)**
A function that packages reusable state or behavior so multiple components can share it. In React, hooks always start with `use` by convention (`useCarousel`, `useSlider`, `useState`). They are not components — they have no visual output. Instead, you plug them *into* a component to give it behavior. In this repo, `useCarousel` tracks which cards are in view, moves a focused card into view and words the range announcement; `useSlider` tracks which step is visible in a step-through UI.

**Ref / forwardRef**
A ref is a way for a parent component to get a direct handle on a child's underlying HTML element — for example, to call `scrollBy()` on a `ScrollArea` div, or to move focus to a `TextField` programmatically. `forwardRef` is the React pattern that allows a component to pass that handle through to its caller. You'll see `forwardRef` in component source code when the component needs to expose its DOM element. As a non-developer, the main thing to know is: if a component supports ref, it can be controlled programmatically by its parent, not just through props.

**Spread props (`...rest`)**
A pattern where a component forwards any props it doesn't explicitly handle down to the underlying HTML element. In code it looks like `{...rest}`. For example, `ScrollArea` accepts `orientation` as its own prop, but if you also pass `aria-label="Course list"` or `style={{ height: 300 }}`, those pass straight through to the `div` because of `...rest`. It keeps components flexible without having to list every possible HTML attribute explicitly.

---

## Browser fundamentals

**Accessibility tree**
A parallel representation of the page that the browser builds alongside the DOM and exposes to screen readers and other assistive technologies. It contains only semantically meaningful nodes — not bare layout divs — and labels each one with a role, a name, a state, and any relevant properties. ARIA attributes modify the accessibility tree without changing the visual DOM. In this repo, every interactive component (`Button`, `TextField`, `Select`, `DropdownMenu`, etc.) must have correct roles and states so that a screen reader gives the user an accurate picture of the UI — verified by the behavioral a11y tests (`*.a11y.test.tsx`).

**DOM tree**
The browser's internal representation of an HTML page as a hierarchy of nodes — document at the root, then `<html>`, then `<head>` and `<body>`, then every element nested inside. "Tree" refers to the branching parent-child structure: each element is a node contained inside exactly one parent. JavaScript and React both read and modify the DOM tree to update what is displayed on screen. React does this indirectly, via a virtual DOM it maintains in memory before syncing changes to the real one.

**Render tree**
The combined result of the DOM tree and the CSS rules, used by the browser to decide what actually appears on screen. Unlike the DOM, the render tree excludes invisible elements (`display: none`) and includes computed styles for every visible node. After building the render tree, the browser runs a **layout** step (calculating each element's size and position) and a **paint** step (drawing pixels). In a design system, the tokens that set sizes, spacing, and colors feed into this pipeline — changing a token propagates through the render tree and repaints every element that used it.

---

## Trees

A **tree** is a data structure where each item (called a node) has exactly one parent, except for the root at the top. Browsers, React, Git, and assistive technologies each maintain their own tree representation of a page or project. The browser's two — the DOM tree and the render tree — plus the accessibility tree assistive technology reads, are covered in Browser fundamentals; React's component tree is covered in React concepts; Git's working tree is covered in Git & Development Workflow. The same HTML can give rise to all of them simultaneously — this section exists as a pointer because that's a useful thing to know as one fact, even though each individual tree's full definition belongs to a different topic above.

---

## Design tokens — core concepts

**Alias**
When one token points to another token instead of holding a raw value. Written in curly-brace syntax: `{color.terracotta.9}`. Aliases are how semantic tokens reference primitives — changing the primitive updates every alias that points to it automatically.

**Primitive**
A raw, context-free token that holds a concrete value: `color.terracotta.9 = #D15D50`. It says what the value *is*, not where to use it. Primitives are the single source of truth; all other layers reference them via aliases.

**Scale**
A numbered sequence of values for a single property. In this repo, each color hue has a `1–12` lightness scale (light mode), a `dark-1` through `dark-12` scale (dark mode), and an `alpha-1` through `alpha-12` scale (transparent variants). Font weights follow a `100–800` scale. The numbers indicate where a value sits within the range — lower numbers are lighter/smaller, higher numbers are darker/larger.

**Semantic token**
A token that describes *intent* rather than a raw value. `color.action.primary` doesn't say "terracotta at step 9" — it says "the primary action color." It points to a primitive via an alias, and that alias can change per theme (light, dark) without the token name ever changing. Components reference semantic tokens so they adapt to themes automatically.

**Token**
A named design decision stored as data — a color, a spacing size, a font size, a border radius. Instead of writing `#D15D50` directly in CSS, you give it a name (`color.action.primary`) and reference the name everywhere. When the value needs to change, you update the token once and every component that uses it updates automatically.

---

## Design tokens — pipeline

**Build**
The step that turns source files into the artifacts a system actually runs on. In this repo, `npm run tokens:build` is a build: Style Dictionary reads the token JSON source and produces the CSS custom properties and JS constants components consume. See also Style Dictionary.

**CSS custom property**
The output format that the browser reads, produced by the Style Dictionary build. Looks like `--ds-color-action-primary`. Components reference these in their stylesheets via `var(--ds-color-action-primary)`. You never write these by hand — they are generated from the token JSON files.

**Style Dictionary**
The build tool that converts the token JSON source files into CSS custom properties and JS constants. Running `npm run tokens:build` triggers Style Dictionary. It applies transforms (such as px → rem) and produces the files that components actually consume.

**Transform**
A conversion step applied by Style Dictionary during the build. Examples in this repo: converting pixel values to `rem` units, converting font-weight strings like `"Bold"` to their numeric equivalent (`700`), and wrapping device tokens in `@media` blocks. Transforms are configured in `packages/tokens/build.js`.

---

## Design tokens — governance

**Deprecated**
A token that is scheduled for removal. It still works, but should not be used in new code. In this repo, deprecated tokens are flagged in Airtable with `status: deprecated` and point to a `successor` token that should be used instead. Since the 2026-07-13 ADR-002 amendment, that state is also mirrored into the committed source as the token's DTCG `$deprecated` property (`true`, or `"Replaced by {successor.path}."` when a successor exists) — the committed JSON, not Airtable, is the durable record; Airtable remains the human-facing governance UI. The `/token-deprecation-pass` command migrates existing usages automatically.

**Drift**
When Figma variables and code tokens have diverged and no longer match — a value was changed in one place but not the other. In this repo, code is the source of truth, so drift is always resolved by updating Figma to match the code, never the other way around. The `/figma-variable-audit` command detects drift.

**Successor**
The replacement token for a deprecated one. Stored as a dot-path in Airtable (e.g. `color.terracotta.9`). When a token is deprecated, its successor field tells the migration tooling exactly which token to substitute in every place the deprecated token was used.

---

## APIs & Integrations

**API (Application Programming Interface)**
A defined contract that lets two systems talk to each other. One system makes a request; the other responds with data or confirms an action. In this repo, Airtable, GitHub, and Figma all expose APIs — scripts call them to sync tokens, open pull requests, or read variable definitions without anyone opening a browser.

**API key / authentication**
A secret credential that proves to an external service that you are allowed to call it. In this repo, the Airtable API key is stored in a `.env` file locally and as a [CI](08-glossary.md) secret in GitHub Actions — never committed to the repo. Without it, the sync scripts are rejected by Airtable's servers.

**CI (Continuous Integration)**
Automation that runs checks on every change pushed to the repository, before the change is allowed to merge — so nobody has to remember to run them. A local npm script like `npm run docs:check` runs only when you invoke it; CI runs the same script automatically as a merge gate. In this repo, GitHub Actions workflows such as `docs-check.yml` and `components-check.yml` run on every pull request, so a stale doc or a stale component snapshot blocks the merge instead of slipping through.

**Endpoint**
A specific URL on an API that performs one action. For example, Airtable has separate endpoints for reading records, creating records, and updating records. `scripts/airtable-sync.js` calls the "upsert records" endpoint; `scripts/airtable-pull.js` calls the "list records" endpoint. An API is the whole contract; an endpoint is one door into it.

**Rate limit**
A cap on how many API calls you can make in a given time window. Exceed it and the service rejects your requests until the window resets. This is one reason CLAUDE.md forbids putting MCP calls inside loops — looping over many records while calling Figma or Airtable on each iteration would hit rate limits quickly. Scripts batch their calls; agents are used only for one-off, human-present tasks.

**REST API**
The style of API used by Airtable and GitHub in this repo. "REST" describes a set of conventions: each endpoint is a URL, requests use standard HTTP methods (`GET` to read, `POST` to create, `PATCH` to update, `DELETE` to remove), and responses come back as JSON. You don't need to know the conventions in detail — just that when CLAUDE.md says "direct REST calls," it means a script talking to one of these APIs without going through an intermediary tool.

**Upsert**
A portmanteau of "update" and "insert." An upsert tells an API or database: if a record with this identifier already exists, update it; if it doesn't exist, create it. You use it when syncing data where you don't know upfront whether a record is new or pre-existing — it handles both cases in one operation without needing a prior lookup. In this repo, `scripts/airtable-sync.js` calls Airtable's upsert endpoint when pushing tokens, so it doesn't need to first check whether a token row already exists. The alternatives are a plain **insert** (creates a new record, fails or errors if one already exists) or a plain **update** (modifies an existing record, does nothing if it doesn't exist). Some APIs also offer **replace** (delete then insert), which overwrites the whole record rather than merging changes.

---

## Git & Development Workflow

**Diff**
The set of line-level differences between two versions of a file — additions and removals shown together, so a reviewer can see exactly what changed without re-reading the whole file. `git diff` shows this for uncommitted changes; a GitHub pull request shows it as red/green line highlighting for review.

**Frontmatter**
A block of key-value metadata at the very top of a markdown file, delimited by triple dashes (`---`). The handoff files in `.claude/handoff/` carry a frontmatter block (`status`, `created`, `completed`) — it lets `npm run handoff:tidy` know whether a handoff is still active without parsing the prose below it. This page's `sources:` block is another example: it lists the files `docs:check` watches to decide whether this page has gone stale.

**Pull request**
A request to merge one branch's commits into another, opened so the change can be reviewed before it lands. In this repo, agent-generated work always goes through a PR rather than committing straight to `main` — `/review-component` opens one on a `component/<kebab-name>` branch, `/docs-sync` on a `docs-sync/<date>` branch — so a human reviews agent output before it becomes the default branch's history.

**Working tree (Git)**
The files on disk in your project folder that you can see and edit — distinct from Git's stored history. When you open a file and make changes, you are working in the working tree. `git status` compares your working tree against the last committed snapshot and reports what has changed. In Claude Code, the term appears when multiple simultaneous copies of a branch are needed: `git worktree` creates an additional working tree at a different folder path so two branches can be checked out at once without cloning the whole repo again.

---

## Tokens

The word "token" means something different in each field that uses it. In this repo alone it appears in three distinct senses: design tokens (named values for colors, spacing, etc.), auth tokens (credentials for calling APIs), and LLM tokens (chunks of text a model processes). The design token meanings are covered in depth in the "Design tokens" sections above; the entries below cover the other two.

**Auth token**
A dynamically generated credential that proves identity or grants permission for a specific action — typically short-lived and scoped, unlike a static API key. Auth tokens are issued as part of a login or authorization flow and expire automatically. In this repo, GitHub Actions generates a `GITHUB_TOKEN` at the start of each workflow run — CI scripts use it to call the GitHub API, and it is revoked automatically when the job finishes. Contrast with API key / authentication, which tends to be long-lived and broad.

**Bearer token**
The HTTP convention for sending a credential to an API: the request includes a header `Authorization: Bearer <value>`. Any request that "bears" (carries) this header is treated as authenticated. Both API keys and auth tokens are typically sent this way — "bearer" describes the transport pattern, not the kind of credential. When scripts in this repo call the GitHub or Airtable APIs, they attach the relevant key or token in exactly this form.

**LLM token**
The smallest chunk of text a language model processes as a single unit. A token is roughly a word fragment — "tokenization" might split into `["token", "ization"]`; short common words are usually one token each. Limits and costs for Claude are measured in tokens, not words or characters: the context window is a token budget, and Anthropic's pricing is per input and output token. This is why the design of agentic moments in this repo keeps the data fed to Claude small — fewer tokens means faster, cheaper runs.

---

## Agentic loops

**Agentic moment**
One of the ten defined scenarios in this repo where invoking Claude with external tool access is worth the cost. Each moment is developer-triggered, has a clear input and output, and maps to a slash command. The ten are: `/figma-variable-audit`, `/token-deprecation-pass`, `/component-scaffold`, `/layout-generation`, `/figma-variable-push`, `/add-component`, `/review-component`, `/extract-learnings`, `/docs-sync`, and `/document-component`. Everything outside these moments is a script or a GitHub Action — not an agent.

**AGENTS.md**
The tool-agnostic project instruction file at the repo root: an open convention read by most coding agents (Codex, Cursor, and Claude Code, which loads it natively). Here it holds the invariants any agent needs to write correct code (token layers, the fixed component set, the ADR-009 test, the layout grammar, code conventions) and pointers to everything else, never procedures. Capped at 8KB by `npm run claudemd:check` (ADR-029). See also CLAUDE.md.

**CLAUDE.md**
The project instruction file Claude Code loads into every session — the one document an agent is guaranteed to have read before doing anything. Because it competes for context-window space with the actual task, every line has a recurring cost, paid on every session forever. It imports `AGENTS.md` and keeps only what Claude sessions need on top: knowledge routing, MCP policy, git workflow, the agentic moments. This repo caps it at 200 lines / 20KB, and at 24KB together with `AGENTS.md`, enforced in CI by `npm run claudemd:check` (ADR-017, ADR-029) — anything package-specific lives in a nested package `AGENTS.md` instead. See also AGENTS.md, Context window, Nested AGENTS.md.

**Component usage file**
The machine-readable fact sheet each component ships alongside its code — a `<Name>.usage.json` file (called *component metadata* until 2026-11-10) saying when to use the component, what not to use it for and what to use instead, when to use each variant option, its named patterns, and how it composes: what it accepts as children, what can contain it, and the limits and rules for combining it. Its states, design tokens, accessibility contract and prop rules live in the sibling component spec. It's validated in CI against a schema, so it can't merge in a malformed or incomplete shape. Agents read this file instead of a component's implementation code when deciding how to use, scaffold, or generate around it — it's what makes their output checkable against a real contract rather than an inferred guess. See [Machine-readable metadata](10-machine-readable-metadata.md). See also Component spec, Deterministic gate, Frozen snapshot, Pattern aggregate.

**Component spec**
The builder's blueprint each component ships beside its usage file — a `<Name>.spec.json` file holding its anatomy (named parts), every prop with its type and default, its states, its accessibility contract, and the design tokens each part's styles use ([ADR-027](decisions/027-component-spec-file.md)). It can also record the component's own design decisions and the options considered and ruled out, so they aren't proposed again. The usage file says *when and how to combine* a component; the spec says *how it is built*. `npm run spec:validate` checks it against the code — props against the TypeScript types, tokens against what the CSS actually reads — so the spec can't quietly drift from the component. `/component-scaffold` writes it first, before any code. Layout generation reads only its `constraints` (the rules for setting props). See also Component usage file, Deterministic gate.

**Context window**
The amount of information an AI can hold and reason over at once — think of it as working memory. It has a hard limit. This is why this repo uses frozen snapshots: instead of streaming raw Figma or Airtable data into an agent mid-task, the relevant information is pre-written to a small file (`STATUS_QUO.md`, `.claude/handoff/runs/<Name>.snapshot.json`) that the agent reads. Less data in context means more room for reasoning, and cheaper, faster runs.

**Deterministic gate**
A fixed set of automated checks that must pass before agent-written code is allowed to proceed to human review. In this repo the gate is: `npm run usage:validate` + `npm run typecheck` + `npm run build` + `npm run spec:validate` + `npm run a11y:coverage` + `npm run a11y:test` + `npm run anatomy:test` + `npm run patterns:generate`. "Deterministic" means the result is always the same for the same input — no judgment involved, just pass or fail. If the gate fails, the loop bounces back to the scaffold stage rather than pushing broken code forward.

**Frozen snapshot**
A committed file that captures the state of an external system at a point in time, so agents can read it without making a live API call. In this repo: `airtable-governance.json` (Airtable state), `token-usage.json` (repo scan), `figma-variables.json` (Figma variables), `figma-pattern-frames.json` (Figma pattern example frames, captured by hand through figma-cli), `.claude/component-signoff.json` (human sign-off pulled from Airtable), `.claude/component-pipeline.json` (per-component pipeline stage), `.claude/component-patterns.json` (cross-component pattern aggregate), and `.claude/STATUS_QUO.md` (aggregate of the above). Regenerated manually before a loop run with `npm run sense`. Frozen snapshots keep agents fast, cheap, and immune to rate limits during a task.

**Glob pattern**
A file's location is written as a **path** — the chain of folder names leading to it, like `packages/tokens/src/primitives.json`. A glob pattern is a way of writing a location that matches many files at once instead of one exact file, using special characters — most commonly `*` — to stand in for "anything here"; also called a **wildcard** pattern. `packages/tokens/**` means "every file under `packages/tokens/`, at any depth," rather than one specific file. In this repo, glob patterns decide which changes trigger a GitHub Actions workflow (its `paths:` list) and which source files a docs page tracks (its `sources:` frontmatter). See also Frontmatter.

**Handoff**
A file that formally transfers context and state from one stage of a loop — or one session — to the next, so work can resume without re-deriving what already happened. In this repo, markdown handoffs live in `.claude/handoff/`, local-only and gitignored, with a 3-line frontmatter block (`status`, `created`, `completed`) per ADR-015; per-run component-loop JSON handoffs live under the gitignored `.claude/handoff/runs/`, regenerable via `npm run sense:component <Name>`. See also Frontmatter.

**MCP (Model Context Protocol)**
A protocol that connects Claude to external tools — Figma, Airtable, GitHub, Notion — so it can read and write to them during a conversation. MCP tools appear as capabilities Claude can call, like `get_design_context` (Figma) or `list_records` (Airtable). In this repo, MCP is reserved for one-off, developer-present tasks — never for recurring scripts or CI, because MCP calls are interactive and not scriptable.

**Orchestrator**
The main Claude session that coordinates a multi-stage agentic loop. In `/add-component`, the orchestrator runs Stages 0–2b (sense, scaffold, gate, visual checkpoint), then delegates to `/review-component` which spawns the one adversarial subagent. It decides when to move forward, when to bounce back, and when to open the PR. Having one orchestrator keeps the loop sequential and predictable.

**Pattern aggregate**
`.claude/component-patterns.json` — a generated file that scans every component's metadata and JSX and groups them by shared interaction pattern (disclosure, navigation, form field, and seven others), so the system has one place that shows which components work alike instead of only how each one works on its own. It also carries a `drift` list flagging where a component's actual code disagrees with what its own metadata claims — such as a prop named differently than expected. Regenerated by `npm run patterns:generate` and read only by `/layout-generation`, never by component scaffolding — a measured comparison found it helped one and hurt the other. See [Machine-readable metadata](10-machine-readable-metadata.md). See also Component metadata, Frozen snapshot.

**Progressive disclosure**
Giving an agent only the instructions relevant to the task at hand, and loading everything else on demand instead of all up front. This repo's instruction surfaces form a ladder: `CLAUDE.md` (always loaded — cross-cutting invariants only) → nested package `AGENTS.md` files (loaded when a file under the package is read) → slash commands and skills (loaded when invoked) → frozen snapshots (read when a moment needs external state). Each rung defers cost until the knowledge is actually needed, which keeps every session's context small and its instructions followable. See also Context window, Context Rot, Nested AGENTS.md.

**Prompt**
The instruction given to an AI to tell it what to do. The slash commands in `.claude/commands/` are prompts — they describe the inputs, the steps, the constraints, and the expected output for each agentic moment. Prompt wording matters: a vague prompt produces vague output; a prompt that names specific files and rules produces consistent, verifiable results.

**Nested AGENTS.md**
A package-level `AGENTS.md` (`packages/components/AGENTS.md`, `packages/tokens/AGENTS.md`) holding the conventions that only matter inside that package — ADR-029's Tier 1. Codex and Cursor read nested `AGENTS.md` files natively; Claude Code doesn't, so each has a sibling `CLAUDE.md` containing only `@AGENTS.md`, which Claude Code loads the first time a session reads a file under that directory. Component implementation rules therefore cost nothing in a token-authoring session, and vice versa. These replaced the Claude-only `.claude/rules/*.md` files (path-scoped by `paths:` [glob](08-glossary.md) frontmatter) on 2026-10-09; `npm run claudemd:check` fails if a nested `AGENTS.md` lacks its importing `CLAUDE.md` or if `.claude/rules/` comes back. See also CLAUDE.md, Progressive disclosure.

**Slash command / skill**
A prompt file invoked by typing `/name` in a Claude Code session, loaded into context only at that moment. In this repo, `.claude/commands/` holds prompt-only commands (all ten agentic moments live there) and `.claude/skills/` holds commands that ship companion code (only `/run-storybook`, which ships `driver.mjs`). Claude Code's naming is the inverse of plain-English intuition — "skills" are the ones with code, "commands" are the prompts. On-demand loading is what lets each moment carry its full procedure without every session paying for it. See also Prompt, Agentic moment, Progressive disclosure.

**Subagent**
A fresh Claude session spawned by the orchestrator for one specific stage that benefits from having no prior context. In `/review-component` (called by `/add-component` or standalone), exactly one subagent runs the adversarial code review — it has never seen the scaffold, so it can spot issues the orchestrator might have rationalized away. It is also read-only by construction (its agent definition grants no file-editing tools): it reports findings, and the orchestrator writes them to `.review.json` and applies any fixes. After it finishes, control returns to the orchestrator. This repo's rule is at most two agents per loop (orchestrator + one subagent) to avoid draining the usage window. See also Adversarial Review.

**Tool call**
When an AI invokes a specific capability during a task — reading a file, running a shell command, calling a Figma MCP function, writing to disk. Each tool call is discrete and visible in the session transcript. In this repo's agentic moments, tool calls to external services (Figma MCP, Airtable MCP) are kept to a minimum and always happen with the developer present.

---

## AI Evaluation & Reliability

**Adversarial Review**
A review process — human or AI — that deliberately adopts a skeptical, fault-finding stance instead of a collaborative one, on the theory that someone trying to break something finds different problems than someone trying to help it succeed. In this repo, `/review-component` spawns exactly one fresh subagent for this purpose. See also Subagent.

**Assertions**
The explicit pass/fail checks a test or evaluation makes against an output. A **deterministic assertion** checks something exact and mechanical — a file exists, a class name equals `btn-large`, `npm run typecheck` exits 0. An **LLM-assisted assertion** instead asks a model to judge something fuzzier, like whether generated copy matches a tone-of-voice guideline. This repo's deterministic gate is built entirely from deterministic assertions — see Deterministic gate.

**Clock reset**
A frontmatter comment on a `docs/NN-*.md` page that tells `docs:check` "I looked at what changed in a listed source, and this page is still accurate" — without rewriting any prose. Every doc page declares its load-bearing `sources:` in frontmatter, and `npm run docs:check` fails when a source has a newer commit than the page, flagging it stale. Sometimes the source really did change but nothing the page says became wrong; appending a line like `# clock reset 2026-07-23: adds docs-scribe rubric summary...; see docs/11-self-improving-loops.md` and committing it resets the staleness clock honestly, because that comment's own commit becomes the page's new "last touched" time. Contrast this with a real `/docs-sync` rewrite, where the prose itself changes because the page actually went stale — a clock reset is for the narrower case where a source moved but the description of it didn't need to.

**Context Rot**
The gradual loss of focus and accuracy an AI model shows over a long, single conversation, as earlier turns — including stale errors or abandoned approaches — crowd out the instructions that actually matter. It's part of why this repo keeps agentic moments short and bounded rather than running one long open-ended session, and why frozen snapshots feed an agent only the current state rather than the history that produced it.

**Deterministic vs. Probabilistic**
A distinction between operations that always produce the same output for the same input (deterministic) and ones that vary run to run (probabilistic). `npm run typecheck` is deterministic — same code, same result, always. Asking Claude to draft a component summary is probabilistic — the wording will differ slightly each time even from an identical prompt. This repo's deterministic gate exists specifically to keep the parts that can be deterministic out of an agent's hands.

**Evaluation Harness**
An automated framework for measuring how well a model, prompt, or pipeline performs against a fixed set of test cases, rather than judging quality by spot-checking a few examples. This repo has two, both started by the developer and never run in CI. The **pattern-accuracy harness** (`scripts/pattern-accuracy-harness/`) measures *context*: one prompt with no tools, with and without injected metadata, patterns or specs, scored against pre-registered traps. The **harness-ablation eval** (`scripts/harness-ablation/`) measures the *harness itself*. It deletes a shipped component and asks for it back in a fresh workspace with no context, context only, or the full `/add-component --eval` loop, then compares clean rate and cost per clean component. The deterministic gate and the adversarial reviewer, by contrast, check one component's code, not how well the system performs overall.

**Few-Shot Prompting**
Showing a model a small number of worked examples of the exact input/output shape you want, instead of only describing the rule in prose. In this repo, `/component-scaffold` points at an existing component as a template — effectively a one-shot example the agent pattern-matches against when generating the next one.

**Golden Dataset**
A small, deliberately curated set of the hardest or most representative test cases a system must handle correctly before a change ships — the benchmark, not just a sample. This repo doesn't maintain one currently; a plausible future one would be a fixed set of tricky layout briefs that `/layout-generation` must keep producing correctly.

**Ground Truth**
The verified-correct reference an output is checked against. A hand-checked `usage.json` file that `npm run usage:validate` runs against functions as ground truth for "is this schema-valid" — though correctness of the content itself still needs human review.

**Hallucination**
When a model states something confidently and fluently that is factually wrong or unsupported by the context it was given — inventing a file path, a prop name, or a token that doesn't exist. It's a specific risk this repo's frozen snapshots and adversarial review both guard against: giving an agent the real committed state to read, then having a second, skeptical pass check the output against that same state. See also Adversarial Review.

**Invariant**
A condition that must remain true no matter what else changes. The "Invariant that must survive" column in CLAUDE.md's agentic-moments table names one per moment — for example, `/figma-variable-audit` must never overwrite primitives without diffing against usage first. An invariant is a promise the system makes about itself, not a one-time check.

**Ledger**
An append-only record of events, kept specifically so nothing already recorded is ever edited or deleted — only added to. `.claude/run-ledger.json` is a ledger: every `/review-component` run's gate result and reviewer findings get appended to it, deduped by component and timestamp, so the history of runs survives even though the per-run JSON files themselves are gitignored. Its most load-bearing field is `reviewerFindingsBeyondGateCount` — how many findings the adversarial reviewer caught that the deterministic gate could not — kept specifically so the question "is the adversarial-review stage worth its usage-window cost" can be answered empirically from accumulated runs instead of argued from intuition. See [Self-improving loops](11-self-improving-loops.md).

**Linting**
Automated static analysis that flags structural or stylistic problems in source code without running it — a missing `alt` attribute, a raw hex color where a token should be used. `npm run lint` runs `jsx-a11y` lint in this repo (Tier 1 of the three-tier accessibility check); it catches a category of mistake before any test or build step does.

**Overfitting**
When a system becomes so tuned to the exact cases it was tested or trained against that it stops generalizing to new, slightly different inputs. A prompt tuned until it nails one layout brief perfectly but breaks on any brief phrased differently is overfit to that one example.

**RAG (Retrieval-Augmented Generation)**
Supplying a model with relevant, up-to-date material from an external source at the moment it answers, rather than relying only on what it learned during training. Every agentic moment in this repo is a form of RAG: `/component-scaffold` reads the component schema and an existing component before generating a new one, so it works from the repo's actual current rules instead of a guess.

**Regression Testing**
Re-running an existing test suite after a change to confirm the change didn't break something that used to work. This repo's `components-check.yml` does this on every PR touching components — the a11y, typecheck, and build steps all rerun regardless of which file changed, to catch a side effect the diff didn't obviously touch.

**Story axe sweep**
An automated check that renders every Storybook story and runs axe (the standard automated accessibility rule checker) against the result, so accessibility coverage grows with each new story at no extra maintenance cost. `npm run a11y:stories` does this in this repo via "portable stories" — Storybook's mechanism for reusing story definitions inside a test runner — underneath the three accessibility tiers; it checks each story's initial render only, so the behavioral Tier-2 tests (keyboard, focus, state) remain necessary. See [Accessibility](03-accessibility.md).

**Synthetic Data Generation**
Programmatically generating artificial data that mimics real data's shape, for testing without needing real records. This repo doesn't currently generate synthetic data; the closest need would be fabricating sample Airtable rows to test `scripts/airtable-pull.js` without touching the real base.

**Temperature**
A model setting that trades determinism for variety — low temperature produces the most likely, most consistent output; high temperature allows more varied, less predictable phrasing. Every agentic moment in this repo wants low-temperature behavior: writing a component or migrating a token usage should be as repeatable as possible, not creative.

**Waiver**
An explicit, tracked exemption that lets something bypass a rule temporarily instead of either fixing it immediately or silently ignoring it. This repo keeps two: `scripts/a11y-backlog.json` waives pre-existing interactive components that lack a behavioral a11y test, and `scripts/token-contrast-waivers.json` waives known, tracked contrast failures. Both are meant to shrink over time, never to grow.
