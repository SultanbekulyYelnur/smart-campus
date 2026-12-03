# PR: Clear feedback for 0-minute and over-120-minute bookings + regression tests

**From:** `feature/issue-1-duration-feedback` → **into:** `main`
**Closes:** #1 · **Refs:** #2 (tests; close #2 after merge if the reviewer agrees coverage is sufficient)
**Reviewer requested:** Madiyar (teammate). The author (Yelnur) does **not** self-approve.

## Problem
A 0-minute request (start = end, e.g. 20:00–20:00) returned the generic
"Invalid time interval. Start must be before end and within 00:00–24:00.", the same
text as a reversed interval. The user was not told that the duration must be > 0
(AC2, AC6). The 121-minute message also did not say how long the request was.

## Changes
| File | Change |
| ---- | ------ |
| `src/logic.ts` | +1 early check `start === end` → "Duration must be greater than 0 minutes (start and end are the same)."; the >120 message now includes the requested length. No other rule changed. |
| `src/regression.test.ts` (new) | 12 tests: duration 0/120/121 (decision + message), reversed interval, partial/contained/covering overlap, blocked room, adjacency both sides, slot between two bookings, fixtures deep-equal before/after (AC5). |
| `docs/`, `evidence/` | Issues, reviews, test logs, screenshots. No runtime impact. |

No UI layout changes, no new dependencies, no fixture changes (per `AGENTS.md`).

## Test evidence
| Run | Command | Result | File |
| --- | ------- | ------ | ---- |
| Baseline (`main` a218774) | `npm test` | 18/18 passed | `evidence/01-baseline-tests.txt` |
| Before-fix messages | `node evidence/probe.mts` | 0 min → generic interval message | `evidence/02-before-validation-messages.txt` |
| New tests before fix (ce11121) | `npm test` | 2 failed / 28 passed (expected) | `evidence/03-tests-before-fix.txt` |
| After fix (42e22dc) | `npm test` | **30/30 passed** | `evidence/04-tests-after-fix.txt` |
| After-fix messages | `node evidence/probe.mts` | specific messages; bookings unchanged = true | `evidence/05-after-validation-messages.txt` |
| Static checks | `npm run typecheck && npm run lint && npm run build` | all exit 0 | `evidence/06-typecheck-lint-build.txt` |

## Screenshots (validation message)
| Case | Before | After |
| ---- | ------ | ----- |
| 20:00–20:00 (0 min) | ![before](../evidence/screenshots/before-0min.jpg) | ![after](../evidence/screenshots/after-0min.jpg) |
| 20:00–22:01 (121 min) | ![before](../evidence/screenshots/before-121min.jpg) | ![after](../evidence/screenshots/after-121min.jpg) |

## Risks
- **Check order:** the 0-minute check now runs before the "start in the past" and
  "blocked room" checks, so 07:00–07:00 at 08:00 (or a 0-minute slot on a blocked
  room) reports the duration problem first. Both inputs are still rejected; only the
  message differs. Verified manually (see `docs/AI_REVIEW.md`, T1).
- **Message wording changed:** anything matching the old 121-minute text exactly
  would break. Only tests match it, and they use `/120/`, which still passes.
- **Not covered:** no automated UI test; the UI was checked by hand (screenshots).
