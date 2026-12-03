export interface Room {
  id: string;
  name: string;
  building: string;
  capacity: number;
  blocked: boolean;
}

export interface Booking {
  id: string;
  roomId: string;
  start: number; // minutes from midnight (0–1440)
  end: number; // minutes from midnight (0–1440)
  bookedBy: string;
}

export type Decision = 'available' | 'unavailable' | 'idle';

export interface CheckResult {
  decision: Exclude<Decision, 'idle'>;
  reason: string;
}
