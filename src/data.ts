import type { Room, Booking } from './types';

export const rooms: Room[] = [
  { id: 'r1', name: 'Room 101', building: 'Engineering Block', capacity: 30, blocked: false },
  { id: 'r2', name: 'Room 102', building: 'Engineering Block', capacity: 45, blocked: false },
  { id: 'r3', name: 'Lab A', building: 'Science Wing', capacity: 20, blocked: true },
  { id: 'r4', name: 'Auditorium', building: 'Main Hall', capacity: 200, blocked: false },
  { id: 'r5', name: 'Room 205', building: 'Business Block', capacity: 35, blocked: false },
  { id: 'r6', name: 'Seminar Room', building: 'Library', capacity: 15, blocked: false },
];

export const bookings: Booking[] = [
  { id: 'b1', roomId: 'r1', start: 540, end: 600, bookedBy: 'Prof. Smith' },
  { id: 'b2', roomId: 'r1', start: 720, end: 780, bookedBy: 'Prof. Jones' },
  { id: 'b3', roomId: 'r2', start: 600, end: 660, bookedBy: 'Dr. Lee' },
  { id: 'b4', roomId: 'r4', start: 900, end: 1020, bookedBy: 'Dept. Event' },
  { id: 'b5', roomId: 'r5', start: 480, end: 540, bookedBy: 'Prof. Garcia' },
  { id: 'b6', roomId: 'r6', start: 840, end: 900, bookedBy: 'Reading Club' },
];
