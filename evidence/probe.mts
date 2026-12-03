import { checkAvailability } from '../src/logic.ts';
import { bookings, rooms } from '../src/data.ts';
const r1 = bookings.filter(b => b.roomId === 'r1');
const snap = JSON.stringify(bookings);
const now = 8 * 60; // 08:00 fictional clock
const cases: [string, number, number, boolean][] = [
  ['0 min   (10:00-10:00, Room 101)', 600, 600, false],
  ['120 min (13:00-15:00, Room 101)', 780, 900, false],
  ['121 min (13:00-15:01, Room 101)', 780, 901, false],
  ['overlap (09:30-10:30, Room 101)', 570, 630, false],
  ['adjacent after b1 (10:00-11:00)', 600, 660, false],
  ['adjacent before b2 (11:00-12:00)', 660, 720, false],
  ['blocked room Lab A (10:00-11:00)', 600, 660, rooms.find(r=>r.id==='r3')!.blocked],
  ['past start (07:00-08:00)', 420, 480, false],
  ['reversed (11:00-10:00)', 660, 600, false],
];
for (const [label, s, e, blocked] of cases) {
  const r = checkAvailability(s, e, blocked, now, r1);
  console.log(`${label.padEnd(36)} -> ${r.decision.padEnd(11)} | ${r.reason}`);
}
console.log('bookings unchanged after all checks:', JSON.stringify(bookings) === snap);
