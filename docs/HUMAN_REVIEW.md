# Task 06 — Human code review (filled in by the teammate, not the author)

> **Status: NOT DONE YET.** A teammate must fill this in. The author and AI must not fill it in.
> Leave the comments on the GitHub PR itself, then copy them here or screenshot the PR conversation.

**PR:** [#3](https://github.com/SultanbekulyYelnur/smart-campus/pull/3) · **Reviewer:** Madiyar · **Date:** ______
**Read:** PR diff `main...feature/issue-1-duration-feedback`, Issue #1, Issue #2, AC1–AC6 (README).

## Checklist
- [ ] **Behaviour:** 0 → unavailable with a clear message; 120 → available; 121 → unavailable and states the length.
      Re-run it yourself: `npm ci && npm test`.
- [ ] **Security:** no secrets or local paths in the diff; no new dependencies; user text rendered safely.
- [ ] **Readability:** the new check and the messages are clear; comments match the code.
- [ ] **Regression coverage:** tests for overlap, blocked room, adjacency and unchanged bookings.

## Comments / questions (at least 2 substantive)
Ideas the reviewer may use or replace:
1. `src/logic.ts:26`: the 0-minute check now runs before the past-time and blocked-room checks.
   Is it OK that 07:00–07:00 in the past reports "duration" instead of "start in the past"?
   Should there be a test for message precedence?
2. `src/regression.test.ts`: the 121-minute test matches `/121 minutes/`. Would it still
   fail if `>` were changed to `>=`? (Hint: the 120-minute test covers that. Confirm it.)
3. Is a follow-up issue needed so the UI can accept `24:00` as an end time (AI review T3)?

| # | File:line | Comment | Author response | Resolved? |
| - | --------- | ------- | --------------- | --------- |
| 1 | | | | |
| 2 | | | | |

## Decision (pick one, with justification)
- [ ] Approve: ______
- [ ] Request changes: ______
- [ ] Reject: ______
