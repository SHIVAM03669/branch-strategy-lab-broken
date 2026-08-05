# broken-branch-strategy-lab

This repo simulates unstable Git collaboration practices for educational recovery exercises.

It has now been **recovered**. `main` is deployable and every change reaches it through a
reviewed feature branch and a merge commit.

## Workflow

See [BRANCHING.md](./BRANCHING.md) for the branch naming convention and integration rules.

Short version: cut `prefix/description` from `main`, commit there, merge back with
`--no-ff`, delete the branch.

## Recovery summary

| Was | Now |
| --- | --- |
| Direct commits on `main` (`asdf`, `wip`, `test`) | All work isolated on named branches |
| Conflict markers committed to `main` — file would not parse | `checkout.js` runs clean |
| `tax.js` returned a **negative** tax rate | Fixed to `0.05`, with input validation |
| `branch2`, `new`, `test-branch`, `john-work` | Deleted; names now describe the work |
| Fast-forward / accidental merges | `--no-ff` merge commits with real messages |
| Stale merged branches left behind | Deleted after integration |

## Run it

```bash
node checkout.js
```
