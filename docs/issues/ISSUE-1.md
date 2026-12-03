# Issue #1 — 0-minute booking gets an unclear "Invalid time interval" message

**Labels:** bug, validation, AC2, AC6 · **Owner:** Yelnur (author) · **Reviewer:** _teammate_ · **Status:** In progress

## Problem
When start and end are the same (duration = 0 min), the checker answers
"Invalid time interval. Start must be before end and within 00:00–24:00."
That is the same message used for a reversed interval, so the user is not told
that the **duration must be greater than 0** (AC2). The 121-minute message also
does not say how long the requested slot was. AC6 requires understandable feedback.

## Steps to reproduce (baseline `main` @ a218774)
1. `npm install && npm run dev`, open the app.
2. Room 101, Start `10:00`, End `10:00` (any future time) → **Check Availability**.
3. Actual: "Invalid time interval. Start must be before end and within 00:00–24:00."
4. Start `13:00`, End `15:01` → "Booking exceeds the 120-minute maximum duration."
   (no actual duration shown)

Evidence: `evidence/02-before-validation-messages.txt`

## Expected
- 0 min → unavailable, message says the duration must be greater than 0 minutes.
- Reversed interval → unavailable, message says end must be after start.
- 121 min → unavailable, message states the requested length and the 120-min limit.
- 120 min still available; behaviour of AC1, AC3, AC4 unchanged.

## Acceptance criteria
- AC2: duration > 0 and ≤ 120 minutes.
- AC6: invalid inputs show understandable feedback.
- AC5: existing bookings remain unchanged.
