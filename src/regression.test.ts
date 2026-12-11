// Regression tests for Issue #1 / Issue #2 (Practice work #13).
// Fictional data only. Clock is fixed at 08:00 (480) so results are deterministic.
import { describe, it, expect } from 'vitest';
import { checkAvailability } from './logic';
import { rooms, bookings } from './data';

const NOW = 480; // 08:00
const r1 = () => bookings.filter((b) => b.roomId === 'r1'); // 09:00–10:00, 12:00–13:00
const blockedRoom = rooms.find((r) => r.id === 'r3')!;

describe('Issue #1 / AC2 + AC6 — duration boundaries 0, 120, 121', () => {
  it('0 minutes is unavailable and says the duration must be greater than 0', () => {
    const res = checkAvailability(600, 600, false, NOW, r1());
    expect(res.decision).toBe('unavailable');
    expect(res.reason).toMatch(/greater than 0 minutes/i);
  });

  it('120 minutes (13:00–15:00) is available', () => {
    const res = checkAvailability(780, 900, false, NOW, r1());
    expect(res.decision).toBe('available');
  });

  it('121 minutes (13:00–15:01) is unavailable and states the requested length', () => {
    const res = checkAvailability(780, 901, false, NOW, r1());
    expect(res.decision).toBe('unavailable');
    expect(res.reason).toMatch(/121 minutes/);
    expect(res.reason).toMatch(/120-minute maximum/);
  });

  it('a reversed interval keeps its own message (not the 0-minute one)', () => {
    const res = checkAvailability(660, 600, false, NOW, r1());
    expect(res.decision).toBe('unavailable');
    expect(res.reason).toMatch(/invalid time interval/i);
    expect(res.reason).not.toMatch(/greater than 0/i);
  });
});

describe('Issue #2 — retest overlap, blocked room and adjacent intervals', () => {
  it('partial overlap (09:30–10:30) is unavailable', () => {
    const res = checkAvailability(570, 630, false, NOW, r1());
    expect(res.decision).toBe('unavailable');
    expect(res.reason).toMatch(/overlaps existing booking \(09:00–10:00/i);
  });

  it('fully contained slot (09:15–09:45) is unavailable', () => {
    expect(checkAvailability(555, 585, false, NOW, r1()).decision).toBe('unavailable');
  });

  it('slot covering an existing booking (08:30–10:30) is unavailable', () => {
    expect(checkAvailability(510, 630, false, NOW, r1()).decision).toBe('unavailable');
  });

  it('blocked room (Lab A) is unavailable even for a free, valid slot', () => {
    const res = checkAvailability(600, 660, blockedRoom.blocked, NOW, []);
    expect(res.decision).toBe('unavailable');
    expect(res.reason).toMatch(/blocked/i);
  });

  it('adjacent after a booking (10:00–11:00 after 09:00–10:00) is available', () => {
    expect(checkAvailability(600, 660, false, NOW, r1()).decision).toBe('available');
  });

  it('adjacent before a booking (11:00–12:00 before 12:00–13:00) is available', () => {
    expect(checkAvailability(660, 720, false, NOW, r1()).decision).toBe('available');
  });

  it('a slot exactly between two bookings (10:00–12:00) is available', () => {
    expect(checkAvailability(600, 720, false, NOW, r1()).decision).toBe('available');
  });
});

describe('AC5 — existing bookings remain unchanged', () => {
  it('bookings and rooms are deep-equal before and after many checks', () => {
    const bookingsBefore = structuredClone(bookings);
    const roomsBefore = structuredClone(rooms);
    for (const [s, e] of [[600, 600], [780, 900], [780, 901], [570, 630], [600, 660], [660, 600]]) {
      for (const room of rooms) {
        checkAvailability(s, e, room.blocked, NOW, bookings.filter((b) => b.roomId === room.id));
      }
    }
    expect(bookings).toEqual(bookingsBefore);
    expect(rooms).toEqual(roomsBefore);
  });
});
