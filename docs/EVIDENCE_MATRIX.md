# Evidence matrix — Practice work #13

Trace: **Issue → branch → commit → pull request → reviewer → test result**
Rows marked ⏳ / ❌ have **not** been completed. No result is claimed for them.

| Issue | Branch | Commit(s) | Pull request | Reviewer | Test result |
| ----- | ------ | --------- | ------------ | -------- | ----------- |
| — (baseline) | `main` | `a218774` import from bolt.new + README + .gitignore | — | — | 18/18 passed (`evidence/01`) |
| #1 0-minute / 121-minute feedback (AC2, AC6) | `feature/issue-1-duration-feedback` | `0f3c78e` issues · `42e22dc` fix · `8583b80` screenshots | [PR #3](https://github.com/SultanbekulyYelnur/smart-campus/pull/3) (open) | ⏳ Madiyar (review requested) | Before: 2 failed / 28 passed (`evidence/03`) → After: **30/30 passed** (`evidence/04`) |
| #2 regression tests 0/120/121, overlap, blocked, adjacency, unchanged bookings | same branch | `ce11121` tests | [PR #3](https://github.com/SultanbekulyYelnur/smart-campus/pull/3) (`Refs #2`) | ⏳ | included in 30/30 |

## Task status
| Task | Status | Evidence |
| ---- | ------ | -------- |
| 01 Create repository | ✅ | `README.md`, `.gitignore` (`.env` and `node_modules` verified as ignored), baseline commit `a218774` |
| 02/03 Issues, branch, fix | ✅ [#1](https://github.com/SultanbekulyYelnur/smart-campus/issues/1), [#2](https://github.com/SultanbekulyYelnur/smart-campus/issues/2), branch pushed | `docs/issues/`, branch `feature/issue-1-duration-feedback`, `42e22dc` |
| 04 Add and run tests | ✅ | `evidence/01`–`06`; command `npm test` (vitest run) |
| 05 Open PR | ✅ [PR #3](https://github.com/SultanbekulyYelnur/smart-campus/pull/3), links #1/#2, screenshots render | `docs/PR_DESCRIPTION.md`, `evidence/screenshots/` |
| 06 Human review | ❌ waiting for Madiyar | `docs/HUMAN_REVIEW.md` (blank form) |
| 07 AI-agent review | ✅ | `docs/AI_REVIEW.md` (findings verified independently) |
| 08 Background-agent task | ✅ design only (not executed) | `docs/AGENT_TASK.md` |
| 09 Resolve and merge | ❌ **NO MERGE**, blocked on human approval | `docs/MERGE_DECISION.md` |

## Screenshots to capture for submission
- [x] Before/after validation message: `evidence/screenshots/{before,after}-{0min,121min}.jpg`
- [ ] GitHub Issues list with #1 and #2 (created; take the screenshot)
- [ ] PR conversation showing the reviewer's comments and approval
- [ ] Final `git log --oneline --graph --all` and the merge status

## Final merge status
**Not merged.** PR #3 is open. Update this line with the PR number, merge commit ID and date after Task 09.
