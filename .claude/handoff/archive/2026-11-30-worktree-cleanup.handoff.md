---
status: done
created: 2026-11-30
completed: 2026-11-30
---
# Clean up stale agent worktrees

## Goal
Remove leftover subagent worktrees and their branches once their work is confirmed in `main`.

## Constraints
- Worktrees: `.claude/worktrees/agent-a6db98877dd5e1e42` (`lifecycle/stage-model-docs`, 4 commits
  not on main) and `.claude/worktrees/agent-a85e7e0855ed37a16` (`lifecycle/stage-model-commands`,
  3 commits not on main). Last commit ~5 months ago; likely squash-merged (see archived
  `2026-07-12-lifecycle-stage-model.handoff.md`) — unverified.
- For each branch, verify its changes are in `main` (e.g. `git diff main...<branch>`, or
  `git cherry`/patch-id). Git history wins over handoff prose.
- If fully in main: `git worktree remove` then `git branch -D`. If anything is not in main,
  stop and ask me — don't delete.
- Check for uncommitted changes in each worktree before removing.
- Check whether `.claude/worktrees/` is gitignored; report, don't change.

## Done when
- `git worktree list` shows only the main checkout, or remaining ones are explained to me.
- This handoff is set to `done`, and `npm run handoff:tidy` has run.
