import type { Booking, CheckResult } from './types';

const MAX_DURATION = 120;
const MINUTE = 1440;

function overlaps(aStart: number, aEnd: number, bStart: number, bEnd: number): boolean {
  return aStart < bEnd && bStart < aEnd;
}

/**
 * AC1–AC4 validation. Returns a decision + reason.
 * @param start  candidate start in minutes
 * @param end    candidate end in minutes
 * @param blocked AC3 — room-level block
 * @param currentTime current time in minutes
 * @param roomBookings existing bookings for the room
 */
export function checkAvailability(
  start: number,
  end: number,
  blocked: boolean,
  currentTime: number,
  roomBookings: Booking[],
): CheckResult {
  // AC2: duration must be greater than 0 (checked first so the user gets a specific message)
  if (start === end) {
    return { decision: 'unavailable', reason: 'Duration must be greater than 0 minutes (start and end are the same).' };
  }

  // AC1: 0 ≤ start < end ≤ 1440 and start after current time
  if (start < 0 || start >= end || end > MINUTE) {
    return { decision: 'unavailable', reason: 'Invalid time interval. Start must be before end and within 00:00–24:00.' };
  }
  if (start <= currentTime) {
    return { decision: 'unavailable', reason: 'Start time must be after the current time.' };
  }

  // AC2: duration ≤ 120 min
  if (end - start > MAX_DURATION) {
    return {
      decision: 'unavailable',
      reason: `Booking is ${end - start} minutes, which exceeds the 120-minute maximum duration.`,
    };
  }

  // AC3: room blocked
  if (blocked) {
    return { decision: 'unavailable', reason: 'This room is currently blocked and cannot be booked.' };
  }

  // AC4: no overlap with existing bookings (touching endpoints allowed)
  for (const b of roomBookings) {
    if (overlaps(start, end, b.start, b.end)) {
      return {
        decision: 'unavailable',
        reason: `Overlaps existing booking (${fmt(b.start)}–${fmt(b.end)} by ${b.bookedBy}).`,
      };
    }
  }

  return { decision: 'available', reason: 'The room is available for the selected time.' };
}

export function fmt(min: number): string {
  const h = Math.floor(min / 60);
  const m = min % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

export function parseTime(value: string): number | null {
  const match = /^(\d{2}):(\d{2})$/.exec(value.trim());
  if (!match) return null;
  const h = parseInt(match[1], 10);
  const m = parseInt(match[2], 10);
  if (h > 23 || m > 59) return null;
  return h * 60 + m;
}
