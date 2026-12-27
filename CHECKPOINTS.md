# MBOOT Landing Page — Git Checkpoints & Palette Switching Guide

This project uses Git commits, annotated tags, and isolated experiment branches so you can safely switch between approved colour palettes and test new ones without losing work.

---

## Saved Checkpoints & Branches

| Name | Git Ref | Commit Hash | Description |
|---|---|---|---|
| **Cerulean & Tropical Teal Palette** | Tag: `mboot-palette-cerulean-tropical-teal` (on `main`) | `08bb857` | Approved baseline — Cerulean `#0081A7`, Tropical Teal `#00AFB9`, Light Yellow `#FDFCDC`, Soft Apricot `#FED9B7`, Vibrant Coral `#F07167` |
| **Frozen Coffee Bean & Celadon Baseline** | Commit `3df128b` (on `main`) | `3df128b` | Approved pre-exploration baseline — Coffee Bean `#261C15`, Porcelain `#F7F7F2`, Celadon `#BCD8C1`, Vanilla Custard `#D6DBB2`, Atomic Tangerine `#E57A44` |
| **Pre-Hybrid Palette Checkpoint** | Commit `2c28bb6` | `2c28bb6` | Midnight Violet & Celadon palette checkpoint |
| **Pre-Palette Redesign Checkpoint** | Commit `6b8d778` | `6b8d778` | Earlier Dusk-inspired design before palette experiments |
| **Palette Experiment 02 (Active)** | Branch: `experiment/palette-purple-tangerine` | *(uncommitted experiment)* | Deep Purple `#330072`, Electric Violet `#8C0DCE`, Vibrant Tangerine `#EC5F0A`, Golden Amber `#F3B33E` |

To list all tags and branches at any time:

```bash
git tag -n
git branch -a
git log --oneline -n 10
```

---

## Before Switching Checkpoints: Check for Uncommitted Changes

Always check `git status` before switching branches or tags:

```bash
git status
```

If you have uncommitted palette changes you want to keep temporarily:

```bash
git stash push -m "wip: current palette tweaks"
```

Later, restore them with:

```bash
git stash list
git stash pop
```

---

## Method 1 — Preview Any Checkpoint Without Changing Branches (Detached HEAD)

Use this to view a checkpoint live on `http://localhost:5173/` without altering `main` or your experiment branches.

**Preview the Cerulean & Tropical Teal palette:**
```bash
git switch --detach mboot-palette-cerulean-tropical-teal
```

**Preview the Coffee Bean & Celadon frozen baseline (`3df128b`):**
```bash
git switch --detach 3df128b
```

**Return to `main` (Cerulean & Tropical Teal) or your experiment branch afterwards:**
```bash
git switch main
# or
git switch experiment/palette-purple-tangerine
```

---

## Method 2 — Switch Between Named Branches

```bash
# Switch to approved main (Cerulean & Tropical Teal)
git switch main

# Switch to Palette Experiment 02 (Purple & Tangerine)
git switch experiment/palette-purple-tangerine
```

---

## Method 3 — Start a New Palette Experiment From Any Checkpoint

Always branch off a tagged/known checkpoint so previous baselines remain untouched:

```bash
git switch -c experiment/palette-your-name mboot-palette-cerulean-tropical-teal
```

---

## Method 4 — Promote an Approved Experiment to a Permanent Named Checkpoint

Once you approve an experiment branch:

```bash
# 1. Stage only the intended palette files (verify with git status first)
git add index.html src/styles/base.css src/styles/global.css src/styles/tokens.css

# 2. Commit the approved palette
git commit -m "checkpoint: MBOOT <Palette Name> palette"

# 3. Create a permanent annotated tag
git tag -a mboot-palette-<slug> -m "MBOOT — <Palette Name> Palette"
```

---

## Method 5 — Safely Restore a Checkpoint onto `main` (Non-Destructive)

Never run `git reset --hard` without a backup branch. To restore a checkpoint onto `main` while preserving full history:

```bash
# 1. Create a safety backup branch of your current state
git branch backup-before-restore

# 2. Ensure you are on main
git switch main

# 3. Restore only the palette/theme files from the target checkpoint
git restore --source=mboot-palette-cerulean-tropical-teal --staged --worktree -- index.html src/styles/
# (Replace tag name with 3df128b or another tag to restore a different checkpoint)

# 4. Commit the restored state cleanly
git commit -m "restore: MBOOT Cerulean & Tropical Teal palette"
```

Alternatively, create a fresh working branch directly from a checkpoint without touching `main`:

```bash
git switch -c restore-cerulean-teal mboot-palette-cerulean-tropical-teal
```

---

## Quick Verification After Switching

After moving to any checkpoint, Vite HMR refreshes automatically if the dev server is running. You can also verify the production build:

```bash
npm run build
```
