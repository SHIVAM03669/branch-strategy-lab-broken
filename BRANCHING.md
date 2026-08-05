# Branching Strategy

This repository follows **GitHub Flow**. `main` is the only long-lived branch and it
must be deployable at every commit.

## Rules

1. **No direct commits to `main`.** All work happens on a short-lived branch cut from `main`.
2. **One branch = one concern.** If you cannot describe the branch in a four-word name,
   it is doing too much.
3. **Integrate with `--no-ff`.** Every feature enters `main` through a merge commit, so the
   history records *which commits belonged to which piece of work*.
4. **Never commit conflict markers.** A conflict is resolved before the merge commit exists,
   not after.
5. **Delete the branch once merged.** A merged branch left behind is noise, not history.

## Branch naming

`prefix/short-description` — lowercase, hyphen-separated.

| Prefix | Use for | Example |
| --- | --- | --- |
| `feature/` | New user-facing behaviour | `feature/checkout-cleanup` |
| `fix/` | Correcting broken behaviour | `fix/tax-rate-correction` |
| `docs/` | Documentation only | `docs/branching-strategy` |
| `chore/` | Tooling, deps, housekeeping | `chore/update-eslint` |

The prefix answers *what kind of change*, the description answers *what it touches*.
A new developer should be able to read `git branch -a` and know what is in flight
without asking anyone.

## What was wrong before

This repository was recovered from a broken state. The original history had:

- direct commits on `main` with messages like `asdf`, `wip`, `test`, `fix`
- **unresolved conflict markers committed to `main`** (`checkout.js`), which made the
  default branch fail to parse — `main` was not deployable
- branches named `branch2`, `new`, `test-branch`, `john-work` that described the author
  or the sequence, never the work
- merges labelled `another messy merge` and `MERGE CONFLICTS ON MAIN - FIX LATER`
- stale branches that were fully merged but never deleted

The recovery rebuilt that work on `feature/checkout-cleanup` and `fix/tax-rate-correction`,
resolved the overlap between them in a real merge commit, and deleted every stale branch.
