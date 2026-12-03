import { useMemo, useState } from 'react';
import { Calendar, Clock, DoorOpen, Users, AlertTriangle, CheckCircle2, XCircle, Ban } from 'lucide-react';
import { rooms, bookings } from './data';
import { checkAvailability, fmt, parseTime } from './logic';
import type { Decision } from './types';

function nowMinutes(): number {
  const d = new Date();
  return d.getHours() * 60 + d.getMinutes();
}

export default function App() {
  const [roomId, setRoomId] = useState<string>(rooms[0].id);
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [result, setResult] = useState<{ decision: Decision; reason: string } | null>(null);
  const [errors, setErrors] = useState<{ start?: string; end?: string }>({});

  const selectedRoom = useMemo(() => rooms.find((r) => r.id === roomId)!, [roomId]);
  const roomBookings = useMemo(() => bookings.filter((b) => b.roomId === roomId), [roomId]);
  const currentTime = nowMinutes();

  function handleCheck() {
    const errs: typeof errors = {};
    const s = parseTime(startTime);
    const e = parseTime(endTime);

    if (s === null) errs.start = 'Use HH:MM format (00:00–23:59).';
    if (e === null) errs.end = 'Use HH:MM format (00:00–23:59).';
    if (s === null || e === null) {
      setErrors(errs);
      setResult(null);
      return;
    }

    const res = checkAvailability(s, e, selectedRoom.blocked, currentTime, roomBookings);
    setErrors({});
    setResult(res);
  }

  function handleReset() {
    setStartTime('');
    setEndTime('');
    setResult(null);
    setErrors({});
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-sm shrink-0">
            <DoorOpen className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-bold text-slate-900 leading-tight">Smart Campus Room Availability</h1>
            <p className="text-xs sm:text-sm text-slate-500">Check if a room is free for your time slot.</p>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6 grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        {/* Form panel */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5 sm:p-6">
          <h2 className="text-base font-semibold text-slate-800 mb-4 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-blue-600" />
            Check Availability
          </h2>

          {/* Room select */}
          <label className="block text-sm font-medium text-slate-700 mb-1">Select Room</label>
          <div className="relative mb-4">
            <select
              value={roomId}
              onChange={(e) => {
                setRoomId(e.target.value);
                setResult(null);
                setErrors({});
              }}
              className="w-full appearance-none rounded-lg border border-slate-300 bg-white px-3 py-2.5 pr-9 text-sm text-slate-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
            >
              {rooms.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name} — {r.building} (cap. {r.capacity}){r.blocked ? ' [Blocked]' : ''}
                </option>
              ))}
            </select>
          </div>

          {/* Room info card */}
          <div className="rounded-lg bg-slate-50 border border-slate-200 p-3 mb-4 flex items-center justify-between text-sm">
            <span className="flex items-center gap-1.5 text-slate-600">
              <Users className="w-4 h-4 text-slate-400" />
              Capacity: {selectedRoom.capacity}
            </span>
            {selectedRoom.blocked ? (
              <span className="flex items-center gap-1.5 text-red-600 font-medium">
                <Ban className="w-4 h-4" /> Blocked
              </span>
            ) : (
              <span className="flex items-center gap-1.5 text-green-600 font-medium">
                <CheckCircle2 className="w-4 h-4" /> Active
              </span>
            )}
          </div>

          {/* Time inputs */}
          <div className="grid grid-cols-2 gap-3 mb-1">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Start (HH:MM)</label>
              <div className="relative">
                <Clock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={startTime}
                  onChange={(e) => { setStartTime(e.target.value); setResult(null); }}
                  placeholder="e.g. 09:00"
                  className="w-full rounded-lg border border-slate-300 pl-9 pr-3 py-2.5 text-sm text-slate-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                />
              </div>
              {errors.start && <p className="text-xs text-red-600 mt-1">{errors.start}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">End (HH:MM)</label>
              <div className="relative">
                <Clock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={endTime}
                  onChange={(e) => { setEndTime(e.target.value); setResult(null); }}
                  placeholder="e.g. 10:00"
                  className="w-full rounded-lg border border-slate-300 pl-9 pr-3 py-2.5 text-sm text-slate-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                />
              </div>
              {errors.end && <p className="text-xs text-red-600 mt-1">{errors.end}</p>}
            </div>
          </div>
          <p className="text-xs text-slate-400 mt-2 mb-4">
            Current time: <span className="font-medium text-slate-600">{fmt(currentTime)}</span> · Max booking length: 120 min
          </p>

          {/* Buttons */}
          <div className="flex gap-3">
            <button
              onClick={handleCheck}
              className="flex-1 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 active:scale-[0.98] transition shadow-sm"
            >
              Check Availability
            </button>
            <button
              onClick={handleReset}
              className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 active:scale-[0.98] transition"
            >
              Reset
            </button>
          </div>

          {/* Result */}
          {result && (
            <div
              className={`mt-5 rounded-lg p-4 border flex items-start gap-3 animate-[fadeIn_0.2s_ease] ${
                result.decision === 'available'
                  ? 'bg-green-50 border-green-200'
                  : 'bg-red-50 border-red-200'
              }`}
            >
              {result.decision === 'available' ? (
                <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
              ) : (
                <XCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
              )}
              <div>
                <p className={`font-semibold text-sm ${result.decision === 'available' ? 'text-green-800' : 'text-red-800'}`}>
                  {result.decision === 'available' ? 'Available' : 'Unavailable'}
                </p>
                <p className={`text-sm ${result.decision === 'available' ? 'text-green-700' : 'text-red-700'}`}>
                  {result.reason}
                </p>
              </div>
            </div>
          )}
        </section>

        {/* Existing bookings panel */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5 sm:p-6">
          <h2 className="text-base font-semibold text-slate-800 mb-1 flex items-center gap-2">
            <Clock className="w-4 h-4 text-blue-600" />
            Existing Bookings — {selectedRoom.name}
          </h2>
          <p className="text-xs text-slate-400 mb-4">{selectedRoom.building}</p>

          {roomBookings.length === 0 ? (
            <div className="text-sm text-slate-400 py-8 text-center border border-dashed border-slate-200 rounded-lg">
              No existing bookings for this room.
            </div>
          ) : (
            <ul className="space-y-2">
              {roomBookings
                .slice()
                .sort((a, b) => a.start - b.start)
                .map((b) => {
                  const isPast = b.end <= currentTime;
                  return (
                    <li
                      key={b.id}
                      className={`flex items-center justify-between rounded-lg border px-3 py-2.5 text-sm ${
                        isPast ? 'bg-slate-50 border-slate-200 opacity-60' : 'bg-blue-50/50 border-blue-100'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-slate-800">{fmt(b.start)}–{fmt(b.end)}</span>
                        <span className="text-slate-400 text-xs">({b.end - b.start} min)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-slate-500">{b.bookedBy}</span>
                        {isPast && <span className="text-[10px] uppercase tracking-wide text-slate-400">past</span>}
                      </div>
                    </li>
                  );
                })}
            </ul>
          )}

          <div className="mt-4 flex items-start gap-2 text-xs text-slate-400">
            <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
            <p>Touching endpoints are allowed (e.g. 09:00–10:00 and 10:00–11:00 do not conflict).</p>
          </div>
        </section>
      </main>

      <footer className="max-w-5xl mx-auto px-4 sm:px-6 pb-8 text-center text-xs text-slate-400">
        Fictional sample data for demonstration only.
      </footer>
    </div>
  );
}
