# Task 07 — Simulated AI-agent review (read-only)

**Reviewer:** AI assistant (Claude), read-only on the PR diff `main...feature/issue-1-duration-feedback`
(commits 0f3c78e, ce11121, 42e22dc, 8583b80). The reviewer made no edits during the review.
**Perspectives:** Security · Performance · Tests.
**Rule:** no finding is accepted without independent verification. Each one is backed by
a command, a test or a code line someone else can re-run.

Severity: High / Medium / Low / Info. Classification:
**Confirmed** = reproduced/verified · **Unverified** = plausible, not proven · **Unsupported** = checked and found false.

## Security
| ID | Finding | Evidence (file:line / check) | Severity | Class |
| -- | ------- | ---------------------------- | -------- | ----- |
| S1 | No secrets, tokens or local paths in the diff. | `git diff main...HEAD \| grep -iE "api[_-]?key\|secret\|token\|password\|C:/Users"` → none (local paths were stripped from logs in 8583b80). | Info | Confirmed |
| S2 | Claim: "`bookedBy` interpolated into `reason` enables XSS." | `src/logic.ts:56` builds a plain string. `src/App.tsx:178` renders it as a React text child (auto-escaped). `grep dangerouslySetInnerHTML\|innerHTML\|eval( src` → none. | — | **Unsupported** |
| S3 | `@supabase/supabase-js` is a dependency but is never imported (unused attack surface). Pre-existing, not part of this PR. | `package.json:16`, `grep -rn supabase src` → no matches. | Low | Confirmed (follow-up, out of scope) |

## Performance
| ID | Finding | Evidence | Severity | Class |
| -- | ------- | -------- | -------- | ----- |
| P1 | The new check is O(1) and returns before the O(n) overlap loop, so there is no regression. | `src/logic.ts:26-28`; loop unchanged at `src/logic.ts:52-59`. | Info | Confirmed |
| P2 | `currentTime` is captured at render (`src/App.tsx:21`). If the page sits idle, a click can use a time that is a few minutes stale. Pre-existing. | Code reading only. Any keystroke re-renders, so the real staleness is small. Not reproduced. | Low | Unverified |

## Tests
| ID | Finding | Evidence | Severity | Class |
| -- | ------- | -------- | -------- | ----- |
| T1 | The 0-minute check runs before the past-time and blocked checks, so 07:00–07:00 at 08:00 and a 0-minute slot on a blocked room both report the duration message. Still rejected. Message precedence is not tested. | Re-ran: `checkAvailability(420,420,false,480,[])` and `(600,600,true,480,[])` → "Duration must be greater than 0 minutes…". | Low | Confirmed (accepted, documented in PR risks) |
| T2 | No automated UI test proves the message reaches the screen. Only manual screenshots exist. | `src/*.test.ts` covers `logic.ts` only. `evidence/screenshots/*`. | Low | Confirmed |
| T3 | Booking up to midnight is impossible in the UI: `parseTime('24:00')` returns `null`, but the rules allow `end ≤ 1440`. Pre-existing. | `src/logic.ts:75`; existing test `src/logic.test.ts:160` asserts it. Re-ran → `null`. | Low | Confirmed (follow-up issue, out of scope) |
| T4 | Claim: "Adjacent intervals are treated as overlapping (off-by-one)." | `src/regression.test.ts` adjacency tests pass (10:00–11:00 and 11:00–12:00 available). Probe output in `evidence/05-…`. | — | **Unsupported** |
| T5 | The existing test name "allows touching endpoints — slot starting where a booking ends" also asserts an AC1 rejection, which is confusing. Pre-existing. | `src/logic.test.ts:87-94`. | Info | Confirmed (nit) |

## Summary
No High or Medium findings. The diff is focused and AC2/AC6 are now met. 2 claims unsupported, 1 unverified.
Recommended action: approve after a human reviewer agrees that T1's message precedence is acceptable.
Open follow-ups for S3 and T3. **This AI review does not replace human approval.**
