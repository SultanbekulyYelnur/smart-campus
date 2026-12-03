# AGENTS.md

## Project

Smart Campus room availability checker; one room, fictional data.

## Constraints

Preserve AC1–AC6; no backend, login or booking creation.

## Engineering rules

Prefer pure functions and minimal changes; use at most 2 justified patterns. Do
not mutate booking fixtures; keep responsive UI feedback.

## Verification

Run existing tests and add focused regression tests. Report changed files,
rationale and test evidence.

## Detail

### Project purpose

A demo web app for checking whether a campus room is available for a requested
time slot. The user picks a room, enters a start and end time (HH:MM), and the
app reports whether the slot is available and why. An existing-bookings panel
lists current bookings for the selected room. Data is fictional fixture data for
demonstration only.

### Project structure

| Path              | Responsibility                                                  |
| ----------------- | --------------------------------------------------------------- |
| `src/types.ts`    | Domain types: `Room`, `Booking`, `Decision`, `CheckResult`.     |
| `src/data.ts`     | Fixture data — 6 rooms and 6 bookings.                           |
| `src/logic.ts`    | Pure booking-rule functions: `checkAvailability`, `fmt`, `parseTime`. |
| `src/App.tsx`     | Single-page UI: room select, time inputs, result, bookings list. |
| `src/main.tsx`    | React entry point.                                              |
| `src/index.css`   | Tailwind base/components/utilities + `fadeIn` keyframe.          |

### Accepted rules (AC1–AC6)

- **AC1** — A booking request is invalid unless `0 <= start < end <= 1440` and
  `start` is strictly after the current time.
- **AC2** — Booking duration (`end - start`) must not exceed 120 minutes.
- **AC3** — A blocked room cannot be booked.
- **AC4** — A slot must not overlap an existing booking. Touching endpoints are
  allowed (e.g. 09:00–10:00 and 10:00–11:00 do not conflict).
- **AC5** — The existing-bookings list is shown sorted by start time.
- **AC6** — The UI informs the user that touching endpoints are allowed.

### Commands

| Task             | Command                  |
| ---------------- | ------------------------ |
| Dev server       | `npm run dev`            |
| Type check       | `npm run typecheck`      |
| Lint             | `npm run lint`           |
| Production build | `npm run build`          |

### Forbidden scope changes

Do not make any of these changes unless the user explicitly asks:

- Do not modify the acceptance criteria AC1–AC6 or the rule logic in
  `src/logic.ts` beyond what is required to fix a stated bug.
- Do not change the existing UI layout or visual design of `src/App.tsx`.
- Do not swap the fixture data in `src/data.ts` for a database, API, or other
  data source.
- Do not add authentication, accounts, persistent storage, or booking creation.
- Do not introduce new dependencies (UI themes, icon packs, state libraries,
  etc.) unless the user requests them.
- Do not rename or restructure existing files or change export names.

### Notes

Bolt does not automatically load this file. If you are an AI agent, explicitly
read `AGENTS.md`, summarize its constraints to the user, and follow them before
editing the project.
