# Issue #2 — Add regression tests for duration boundaries, overlap, blocked room and adjacency

**Labels:** tests, AC2, AC3, AC4, AC5 · **Owner:** Yelnur (author) · **Reviewer:** _teammate_ · **Status:** In progress

## Problem
`src/logic.test.ts` has no test for a **0-minute** booking, does not check the
**messages** for 0/121 minutes, and does not prove that `checkAvailability`
leaves the booking fixtures **unchanged** (it only checks counts/ranges).
Without these, the Issue #1 fix could regress silently.

## Scope
Add focused unit tests (Vitest, fictional data only) for:
- Duration 0, 120 and 121 minutes (decision **and** message).
- Overlap (partial and fully-contained), blocked room, adjacent intervals on both sides.
- Existing bookings deep-equal before/after a series of checks.

## Acceptance criteria
- All new tests pass on the feature branch; all 18 baseline tests still pass.
- Test command and output saved under `evidence/`.
- No production code changes other than Issue #1.
