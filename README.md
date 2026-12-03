# Smart Campus Room Availability Checker

Demo web app (React + TypeScript + Vite + Tailwind) that checks whether a campus
room is free for a requested time slot. Originally built in bolt.new and imported
into this repository for **Practice work #13 – Team Workflow and Collaboration**.
All data is fictional (`src/data.ts`); there is no backend, login or booking creation.

## Setup

Requirements: Node.js 18+ and npm.

```bash
npm install
npm run dev        # http://localhost:5173
```

## Tests and checks

```bash
npm test           # vitest run – unit tests in src/*.test.ts
npm run typecheck  # tsc --noEmit
npm run lint       # eslint
npm run build      # production build
```

## Acceptance criteria (shared, from the course slide)

| ID  | Rule |
| --- | ---- |
| AC1 | Start time is in the future. |
| AC2 | Duration is > 0 and ≤ 120 minutes. |
| AC3 | Overlapping bookings are unavailable (touching endpoints are allowed). |
| AC4 | A blocked room is unavailable. |
| AC5 | Result is clear; existing bookings remain unchanged. |
| AC6 | Invalid inputs show understandable feedback. |

`AGENTS.md` keeps the project's original rule numbering and the constraints for
AI agents working in this repo.

## Workflow

Issue → feature branch → commits → pull request → human review → tests → merge.
See `docs/` for the issues, PR description, reviews and evidence matrix.
