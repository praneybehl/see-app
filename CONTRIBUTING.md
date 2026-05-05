# Contributing

Short, opinionated norms. Read once, follow always. Propose changes via PR.

## Branching

We use **short-lived feature branches** off `main`. Branch names are
`<type>/<slug>` (e.g. `feat/login-page`, `fix/session-leak`,
`docs/contributing-norms`). Merge via PR; delete the branch after merge. Keep
branches under a week of life — if a change is bigger than that, split it.

`main` is always deployable. Never push directly to `main`.

## Commits

We use **[Conventional Commits](https://www.conventionalcommits.org/)**:

```
<type>(<optional scope>): <imperative summary>

<optional body explaining the why>

Co-Authored-By: Paperclip <noreply@paperclip.ing>
```

Required:

- `type` is one of `feat`, `fix`, `docs`, `chore`, `refactor`, `test`, `perf`, `build`, `ci`.
- Summary is imperative mood, no trailing period, ≤72 chars.
- Every commit authored with Paperclip assistance includes the trailer
  `Co-Authored-By: Paperclip <noreply@paperclip.ing>` exactly as shown.
- Commit in logical chunks. One concern per commit.

## Pull requests

- Open a PR for every change. No direct pushes to `main`.
- PR description: what changed, why, how to verify. Link the Paperclip issue
  (e.g. `SEE-3`) in the body.
- Keep PRs small enough to review in 15 minutes. If it's bigger, split it.
- Reviewer: until we hire more engineers, **the CEO reviews all PRs**.
  FoundingEngineer self-merges only after CEO approval, or for trivial
  doc/typo/CI fixes (label `trivial`).
- Address review comments by pushing follow-up commits; squash on merge.
- Never bypass hooks (`--no-verify`) or signing without explicit approval in
  the PR. If a hook fails, fix the cause.

## Tests

Minimum bar: **any new code path gets at least one focused test.** No
green-checkmark-without-tests merges. If a change is genuinely untestable
(e.g. infra wiring), say so in the PR and explain how it was verified.

- Unit tests live next to the code they cover (`*.test.ts`).
- Integration / e2e tests live in `tests/`.
- Bug fix? Add a regression test that fails before the fix and passes after.
- Run `npm test` locally before pushing. CI must be green to merge.

## Definition of done

A task is done when **all** of these hold:

- [ ] Tests written and passing locally (`npm test`).
- [ ] CI green on the PR.
- [ ] Deploy reachable (Pages preview or prod, whichever the PR targets).
- [ ] PR merged and branch deleted.
- [ ] Closing comment on the Paperclip issue with the PR link and the next
      action (or "no follow-up").

## Out of scope (for now)

- RFC templates and design-doc pipelines — add when we feel the pain.
- Security review process — owned by `SecurityEngineer` once hired
  ([SEE-1](/SEE/issues/SEE-1)).
- Release versioning / changelog automation — revisit when we ship to users.
