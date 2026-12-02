# UpSkill Design System — Roadmap

Updated: 2026-12-02

Where the repo stands. Phases 1–14: `docs/case-study-source/phase-history.md` (frozen 2026-12-02). Rationale: the ADRs in `docs/decisions/`. Everything else: `git log`. Bugs and smaller follow-ups stay in [GitHub issues](https://github.com/F4cu/upskill-design-system/issues).

## Now

Paused.

## Next

1. Decide: finish the Phase 5e components (`Table`, `Alert`, `Pagination`; ADR-031), close the Phase 7/11 leftovers (see Ideas), or pivot.
2. Figma follow-ups in the active local handoffs: `2026-10-13-figma-fidelity-follow-ups`, `2026-11-19-figma-parity-plugin`.

## Ideas

- `llms.txt` at the showcase site root, from component metadata and semantic token names.
- `horizon` brand demo on the dashboard: the CSS is imported in `global.css`, but no page sets `data-brand`.
- Figma variable push (code → Figma) on a full cycle, once #29 is fixed.
- Token deprecation pass on a real set, once a token is marked deprecated.
- Changelog generated from token diffs.
- Component version sync (Airtable `version` column, unwired).
- Cross-linking between the docs site and the showcase.
- `storybook-design-token`: was blocked on Storybook 8 vs 10; every package now declares ^10, so probably unblocked (untested).
- Audit `docs/case-study-source/` against the current system (the portfolio is more current).

## Done

- 2026-12-02: Airtable push in sync CI is opt-in; the snapshot refresh stays (ADR-010 amendment).
- 2026-11-30: handoffs are local-only; the run ledger moved to `.claude/run-ledger.json` (ADR-015 amendment).
- 2026-11-27: docs site nav: Select, DropdownMenu and TextField hidden; Reference collapsed.
- 2026-11-19: Accordion rebuilt to the code anatomy: role-named parts, find-in-page (#179), Figma item rebuilt.
- 2026-11-18: `/document-component` (agentic moment 10), run on Button, Card and Accordion.
- 2026-11-18: component docs pages with four tabs and reader-facing Decisions.
- 2026-11-16: Dialog shipped (Phase 5e, #171, #176), mirrored in Figma.
- 2026-11-13: ADR-031 reopens the fixed set for the 5e batch.
- 2026-11-13: optional `href` on CardVertical and CardHorizontal.
- 2026-09-23: docs reference site migrated to Starlight (ADR-022), now live.
