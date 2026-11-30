---
title: "ADR-015 — Handoff artifact lifecycle convention"
---
# ADR-015 — Handoff artifact lifecycle convention

**Date:** 2026-07-08
**Amended:** 2026-11-30
**Status:** `accepted`

## Context

`.claude/handoff/` had accumulated three artifact kinds with no lifecycle signal:
per-run component-loop JSON (`<Name>.{snapshot,review,run,learnings}.json`) for five
components whose loops were long complete but whose files lingered; nine ad-hoc
markdown handoffs mixing done and active work, indistinguishable without opening
each one; and a design spec sitting alongside them. Separately, `.gitignore` ignored
`.claude/handoff/*` wholesale, contradicting the project's own convention (prior
session feedback, see `feedback-handoff-file-location` memory) that durable handoffs
belong in a committed repo path, not local-only state — the active multi-brand
refactor handoff existed on only one machine. `.claude/qa/` had also accumulated 1.4MB
of untracked screenshots and an ad-hoc Playwright driver with no declared status,
overlapping `.claude/skills/run-storybook/driver.mjs`'s job.

Rejected alternatives: filename-only status encoding (ungreppable as the count
grows); a status file per artifact (over-fragmentation for a solo-maintained repo);
extending `.claude/component-pipeline.json` (that file tracks component
implementation stage, a different axis from handoff-doc lifecycle).

## Decision

- Markdown handoffs carry 3-line YAML frontmatter: `status: active | done |
  superseded`, `created:`, `completed:`. New handoffs are named
  `YYYY-MM-DD-slug.handoff.md`.
- `scripts/handoff-tidy.js` (`npm run handoff:tidy`) is the only thing that moves
  files: it archives `done`/`superseded` handoffs into `handoff/archive/` and
  regenerates `handoff/index.json` — the single file future sessions read instead
  of globbing the directory. It fails loudly on any `.md` handoff/spec file missing
  frontmatter; that failure is the methodology enforcement, not a bug to work around.
- Active and archived markdown handoffs (and specs sitting alongside them) are
  **committed** — they are durable, cross-session, and case-study material for this
  project. Per-run component-loop JSON moves to `.claude/handoff/runs/` and stays
  **gitignored** (regenerable via `npm run sense:component <Name>`, consumed by
  `/review-component` and `/extract-learnings`). `.claude/qa/` stays **gitignored**
  as declared ephemeral scratch.
- `.claude/qa/qa-driver.mjs`'s one capability the `run-storybook` skill's driver
  lacked — screenshotting an arbitrary app route (not a Storybook story) — was
  folded into `driver.mjs` as a `route` subcommand; the qa scratch directory was
  then deleted rather than kept as a second, overlapping driver.
- Run-file *deletion* on PR-open (considered during this pass, to make "run files
  exist" mean "loop in flight") was rejected: `scripts/sense.js`'s
  `deriveImplementation()` reads `.review.json` + `.learnings.json` presence to
  derive a component's `"in review"` pipeline status (documented in CLAUDE.md's
  "Frozen-memory snapshots"), and deleting those files after the PR opens would
  silently break that derivation. Run files persist indefinitely under `runs/`.

Applying this pass also caught one stale status: the reorg handoff's own T1 triage
table called `multi-brand-refactor.md` `active`/"Phase 2 WIP", but `git log`/
`ROADMAP.md` showed all three phases already merged to `main` by 2026-07-06.
Corrected to `done` before archiving — commit history is authoritative over a
handoff's own prose when the two disagree.

## Consequences

- A handoff without frontmatter is now a hard failure at tidy time, not a silent
  gap — this is deliberate friction to keep the convention from eroding the way the
  pre-ADR state did.
- Archives are permanent: nothing is ever deleted by the tidy script, only moved.
  Human judgment (not a script) decides if an archived handoff is ever pruned.
- Future writers of per-run component-loop artifacts (`sense-component.js`,
  `/add-component`, `/review-component`, `/extract-learnings`) must target
  `.claude/handoff/runs/`, not the flat `.claude/handoff/` directory.

## Amendment — 2026-07-10: committed review-state baseline

Keeping the per-run JSON gitignored while deriving the *committed*
`component-pipeline.json` from it broke the moment sense ran outside the
maintainer's machine: the post-merge snapshot workflow (`sync.yml`, added
2026-07-09) reran `scripts/sense.js` on a fresh CI checkout where
`.claude/handoff/runs/` doesn't exist, and commit `942239a` regressed all 27
components to `"established"` (the pre-#64 label for today's `in progress` /
`unreviewed` — ADR-010 amendment 2026-07-12) / `reviewedAt: null`. The committed
`run-ledger.json` couldn't backstop it — sense never read it, and it only
records full-loop runs (the `full` path), not `standard`-path reviews
(path names per ADR-010 amendments 2026-07-12 and 2026-07-13).

Decision: review completion is promoted into a **committed** file,
`.claude/component-review-state.json` (per component: `reviewedAt`, `path`,
`learningsBackfilled`). `scripts/sense.js` owns it — on every run it merges any
local `runs/` review/learnings artifacts over the committed baseline (a local
review wins; `learningsBackfilled` latches true, entries are never removed) and
derives the pipeline from the merged state. In CI, with no local artifacts, the
file passes through unchanged, so a snapshot refresh can never regress a
review-derived stage. `sync.yml` includes the file in its auto-commit.

Promotion lives in sense (not `handoff-tidy.js`) so the pipeline and the state
it derives from are written in the same pass and cannot skew. Known edge: a
lone `.run.json` with no review still derives `"in progress"` only where that
local file exists — acceptable, since that state is transient mid-loop.
Rejected: committing the per-run JSON wholesale (repo churn the ledger was
designed to summarize); extending `run-ledger.json` (append-only run telemetry,
a different axis from current-review state).

## Amendment — 2026-11-30: handoffs are local-only

The maintainer decided not to publish handoffs, including as case-study material:
they are working notes, and the repo is public. This reverses the Context's
"durable handoffs belong in a committed repo path". The whole `.claude/handoff/`
directory is now gitignored, both in this repo's `.gitignore` and in the
maintainer's global git ignore (`**/.claude/handoff/`), and its tracked files were
removed from the index (`git rm -r --cached`). The files stay on disk, and the
frontmatter, archive and `index.json` conventions above still apply, locally.

The run ledger is the one committed artifact that lived in the folder. A `!`
negation can't re-include a file inside an ignored directory, so the ledger moved
to `.claude/run-ledger.json`; `scripts/handoff-tidy.js` (`LEDGER_PATH`) and the
`sync.yml` path trigger follow it. Everything else is unchanged: the ledger is
still committed and append-only, and `.claude/component-review-state.json` (the
amendment above) was already outside the folder.

Consequences:

- The cross-machine durability the original decision wanted is given up. A handoff
  exists only on the machine that wrote it.
- Untracking hides nothing already pushed: earlier versions of every handoff stay
  in git history. Rewriting history was rejected (a force-push to a public repo,
  for notes that are not secrets).
- Tracked files that link to a handoff now point at a path the public repo no
  longer has. They are left as they are, as historical references, rather than
  rewritten: `.claude/commands/add-component.md`, `ROADMAP.md`, `apps/showcase/scripts/copy-pipeline-data.js`, `apps/showcase/src/pages/Dashboard.tsx`, `apps/showcase/src/pages/Pipeline.tsx`, `docs/13-writing-contract-files.md`, `docs/case-study-source/08-measured-impact.md`, `docs/case-study-source/09-maintainer-observability.md`, `docs/case-study-source/11-governance-decision-eval.md`, `docs/case-study-source/12-harness-ablation-learnings.md`, `docs/case-study-source/13-spec-architecture.md`, `docs/case-study-source/14-code-to-figma-mirror.md`, `docs/decisions/016-layout-output-review-path.md`, `docs/decisions/026-component-prop-vocabulary.md`, `docs/decisions/027-component-spec-file.md`, `docs/decisions/029-tiered-context-architecture.md`, `docs/decisions/030-spec-renderers.md`, `scripts/harness-ablation/prepare.js`, `scripts/harness-ablation/report.js`, `scripts/harness-ablation/results.md`, `scripts/harness-ablation/run.js`, `scripts/harness-ablation/score.js`, `scripts/pattern-accuracy-harness/decision.js`, `scripts/validate-layout.js`.
