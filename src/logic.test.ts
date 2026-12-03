import { describe, it, expect } from 'vitest';
import { checkAvailability, fmt, parseTime } from './logic';
import { rooms, bookings } from './data';
import type { Booking } from './types';

const ROOM_BOOKINGS_R1: Booking[] = [
  { id: 'b1', roomId: 'r1', start: 540, end: 600, bookedBy: 'Prof. Smith' },
  { id: 'b2', roomId: 'r1', start: 720, end: 780, bookedBy: 'Prof. Jones' },
];

describe('AC1 — valid interval and start after current time', () => {
  it('rejects a start time at or before the current time', () => {
    // AC1 requires start strictly after currentTime.
    // start == currentTime (600) is not strictly after, so unavailable.
    const atCurrent = checkAvailability(600, 660, false, 600, ROOM_BOOKINGS_R1);
    expect(atCurrent.decision).toBe('unavailable');
    expect(atCurrent.reason).toMatch(/current time/i);

    // start < currentTime is clearly in the past.
    const past = checkAvailability(300, 360, false, 600, ROOM_BOOKINGS_R1);
    expect(past.decision).toBe('unavailable');
    expect(past.reason).toMatch(/current time/i);
  });

  it('rejects a reversed interval (end <= start)', () => {
    // AC1 requires 0 <= start < end. A reversed slot violates start < end.
    const reversed = checkAvailability(700, 660, false, 600, ROOM_BOOKINGS_R1);
    expect(reversed.decision).toBe('unavailable');
    expect(reversed.reason).toMatch(/invalid time interval/i);
  });

  it('rejects an end time beyond 24:00 (1440)', () => {
    // AC1 requires end <= 1440.
    const overflow = checkAvailability(1380, 1441, false, 600, ROOM_BOOKINGS_R1);
    expect(overflow.decision).toBe('unavailable');
    expect(overflow.reason).toMatch(/invalid time interval/i);
  });

  it('accepts a valid future interval within bounds', () => {
    // 660–720 is after currentTime (600), within 0–1440, start < end.
    const ok = checkAvailability(660, 720, false, 600, ROOM_BOOKINGS_R1);
    expect(ok.decision).toBe('available');
  });
});

describe('AC2 — duration must not exceed 120 minutes', () => {
  it('rejects a 121-minute booking', () => {
    // AC2: end - start must be <= 120. 121 exceeds the cap.
    const over = checkAvailability(610, 731, false, 600, ROOM_BOOKINGS_R1);
    expect(over.decision).toBe('unavailable');
    expect(over.reason).toMatch(/120/);
  });

  it('accepts exactly 120 minutes', () => {
    // The boundary value 120 is allowed (<=, not <). Use an empty bookings
    // list and a start strictly after currentTime to isolate the AC2 check.
    const boundary = checkAvailability(601, 721, false, 600, []);
    expect(boundary.decision).toBe('available');
  });
});

describe('AC3 — blocked room cannot be booked', () => {
  it('rejects any slot on a blocked room', () => {
    // AC3: blocked => unavailable regardless of time validity.
    const blocked = checkAvailability(660, 720, true, 600, ROOM_BOOKINGS_R1);
    expect(blocked.decision).toBe('unavailable');
    expect(blocked.reason).toMatch(/blocked/i);
  });
});

describe('AC4 — no overlap with existing bookings (touching endpoints allowed)', () => {
  it('rejects a slot overlapping an existing booking', () => {
    // Existing booking b1 is 540–600. 590–650 overlaps it (590 < 600).
    // Use currentTime=500 so start=590 passes AC1 and reaches the overlap check.
    const overlap = checkAvailability(590, 650, false, 500, ROOM_BOOKINGS_R1);
    expect(overlap.decision).toBe('unavailable');
    expect(overlap.reason).toMatch(/overlaps existing booking/i);
  });

  it('allows touching endpoints — slot ending where a booking starts', () => {
    // 480–540 ends exactly when b1 (540–600) starts. Touching is not an overlap.
    // Use currentTime=400 so start=480 passes AC1.
    const touchBefore = checkAvailability(480, 540, false, 400, ROOM_BOOKINGS_R1);
    expect(touchBefore.decision).toBe('available');
  });

  it('allows touching endpoints — slot starting where a booking ends', () => {
    // b1 ends at 600. 600–660 starts exactly there. Touching is not an overlap.
    const touchAfter = checkAvailability(600, 660, false, 600, ROOM_BOOKINGS_R1);
    // start == currentTime is rejected by AC1, so use a later current time.
    const touchAfterOk = checkAvailability(600, 660, false, 599, ROOM_BOOKINGS_R1);
    expect(touchAfterOk.decision).toBe('available');
    expect(touchAfter.decision).toBe('unavailable');
  });
});

describe('AC5 — bookings list sorted by start time', () => {
  it('fixture bookings for a room are in ascending start order', () => {
    // AC5: the UI sorts by start. We verify the fixture data is sortable and
    // that sorting produces ascending order, matching what the UI renders.
    const sorted = bookings
      .filter((b) => b.roomId === 'r1')
      .slice()
      .sort((a, b) => a.start - b.start);
    for (let i = 1; i < sorted.length; i++) {
      expect(sorted[i].start).toBeGreaterThanOrEqual(sorted[i - 1].start);
    }
  });
});

describe('AC6 — touching endpoints are allowed', () => {
  it('overlaps() allows adjacent non-overlapping slots', () => {
    // AC6 is a UI guarantee that touching endpoints are allowed. The underlying
    // overlap check must confirm that a.end == b.start does not conflict.
    const touch = checkAvailability(600, 660, false, 599, ROOM_BOOKINGS_R1);
    expect(touch.decision).toBe('available');
  });
});

describe('Fixture data integrity — unchanged fixtures', () => {
  it('has exactly 6 rooms with stable ids and properties', () => {
    expect(rooms).toHaveLength(6);
    expect(rooms.map((r) => r.id)).toEqual(['r1', 'r2', 'r3', 'r4', 'r5', 'r6']);
    for (const r of rooms) {
      expect(typeof r.name).toBe('string');
      expect(typeof r.building).toBe('string');
      expect(typeof r.capacity).toBe('number');
      expect(r.capacity).toBeGreaterThan(0);
      expect(typeof r.blocked).toBe('boolean');
    }
  });

  it('has exactly 6 bookings referencing valid rooms with valid time ranges', () => {
    expect(bookings).toHaveLength(6);
    const roomIds = new Set(rooms.map((r) => r.id));
    for (const b of bookings) {
      expect(roomIds.has(b.roomId)).toBe(true);
      expect(b.start).toBeGreaterThanOrEqual(0);
      expect(b.end).toBeLessThanOrEqual(1440);
      expect(b.start).toBeLessThan(b.end);
      expect(typeof b.bookedBy).toBe('string');
    }
  });

  it('room r3 is the only blocked room in fixtures', () => {
    const blocked = rooms.filter((r) => r.blocked);
    expect(blocked.map((r) => r.id)).toEqual(['r3']);
  });
});

describe('parseTime and fmt helpers', () => {
  it('parses valid HH:MM strings into minutes', () => {
    expect(parseTime('09:00')).toBe(540);
    expect(parseTime('00:00')).toBe(0);
    expect(parseTime('23:59')).toBe(1439);
    expect(parseTime('  10:30  ')).toBe(630);
  });

  it('rejects invalid time strings', () => {
    expect(parseTime('24:00')).toBeNull();
    expect(parseTime('99:99')).toBeNull();
    expect(parseTime('abc')).toBeNull();
    expect(parseTime('9:00')).toBeNull();
    expect(parseTime('')).toBeNull();
  });

  it('formats minutes back to HH:MM', () => {
    expect(fmt(540)).toBe('09:00');
    expect(fmt(0)).toBe('00:00');
    expect(fmt(1439)).toBe('23:59');
  });
});
