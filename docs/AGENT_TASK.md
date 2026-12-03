# Task 08 — Background-agent task for Issue #2 (hypothetical)

> This is a design only. No background agent was run.

## Prompt given to the agent
Draft a bounded change for **Issue #2: add a 121-minute validation regression test**
(plus 0/120 boundaries) to the Smart Campus Room Availability Checker. Use an isolated
feature branch and fictional test data only. Inspect the repository, make focused edits,
and run tests locally. Return a diff, the test output and a reviewable PR description.
Do not merge and do not deploy. A human approves before merge.

## Scope and boundaries
| Item | Allowed | Forbidden |
| ---- | ------- | --------- |
| **Branch** | Create `agent/issue-2-duration-tests` from the latest `main` and commit only there. | Committing or pushing to `main`, force-push, rewriting history, merging any PR. |
| **Files – write** | `src/regression.test.ts` (new or edit). | All other files, especially `src/logic.ts`, `src/data.ts`, `src/App.tsx`, `package.json`, lockfile and CI config. If a production bug is found, report it; do not fix it. |
| **Files – read** | Whole repo, including `AGENTS.md` (follow its rules). | `.env*` and any credential files. |
| **Commands** | `git status/diff/log/switch -c/add/commit`, `npm ci`, `npm test`, `npm run typecheck`, `npm run lint`. | `npm install <new pkg>`, `npm publish`, `git push --force`, deploy or hosting CLIs, `curl`/`wget` to external hosts, any shell outside the repo. |
| **Data** | Fictional fixtures already in `src/data.ts`, or inline fictional values. | Real names, emails or any personal data. |
| **Secrets / prod** | None needed. | Reading or creating secrets/tokens, production DB or Supabase access, environment variables with credentials. |
| **Network** | npm registry for `npm ci` only. | Every other outbound host. |
| **Runtime** | Max **20 min** wall-clock, max **3** test runs, sandboxed container with the repo mounted, no host access. | Running longer, retry loops past the limit. |

## Required outputs (the agent stops after producing these)
1. Branch name and commit ID(s).
2. `git diff main...HEAD` (expected: one test file).
3. Full test log from `npm test`, plus typecheck/lint exit codes.
4. A PR description: problem, changed files, test evidence, risks, `Refs #2`.
5. A list of anything it could not do or verify. It must not claim results for steps it did not run.

## Human approval gate
1. A human opens the PR from the agent branch. The agent cannot open or merge it.
2. A teammate reviews the diff against AC2/AC5. They check that only the test file changed
   and that the 121-minute test fails if the `> MAX_DURATION` check is changed to `>=`.
3. CI or a local re-run must show all tests passing. The reviewer re-runs `npm test` themselves.
4. Approve → a human merges with "Squash and merge". Otherwise request changes, or close with a reason.

## Rollback
- **Before merge:** close the PR and delete `agent/issue-2-duration-tests`. `main` is untouched.
- **After merge:** `git revert <merge-commit>` on a new branch, open a revert PR, review it, and merge.
  The change is test-only, so production behaviour is unaffected and there is nothing to deploy.
- Record the revert and the reason on Issue #2.
