import { ClassItem, TRAVEL_MODES, TravelMode } from '../data/timetable';

/** Convert a JS Date to our day index: 0 = Monday ... 6 = Sunday. */
export function dayIndex(date: Date): number {
  return (date.getDay() + 6) % 7;
}

export interface NextClass {
  cls: ClassItem;
  /** Exact start time of this occurrence. */
  start: Date;
}

/** Find the next class starting after `now` (searches today + the next 6 days). */
export function findNextClass(classes: ClassItem[], now: Date): NextClass | null {
  const today = dayIndex(now);
  for (let offset = 0; offset < 7; offset++) {
    const d = (today + offset) % 7;
    const dayClasses = classes
      .filter((c) => c.day === d)
      .sort((a, b) => a.startMin - b.startMin);
    for (const cls of dayClasses) {
      const start = new Date(now);
      start.setDate(now.getDate() + offset);
      start.setHours(0, 0, 0, 0);
      start.setMinutes(cls.startMin);
      if (start.getTime() > now.getTime()) {
        return { cls, start };
      }
    }
  }
  return null;
}

/** Travel time in minutes for a mode, scaled from the base (bus) time. */
export function travelMinutesForMode(mode: TravelMode, baseMinutes: number): number {
  const found = TRAVEL_MODES.find((m) => m.id === mode);
  const multiplier = found ? found.multiplier : 1;
  return Math.max(5, Math.round((baseMinutes * multiplier) / 5) * 5);
}

/** "Leave by" time = class start minus travel time minus buffer. */
export function leaveByTime(
  classStart: Date,
  mode: TravelMode,
  baseMinutes: number,
  bufferMinutes: number,
): Date {
  const travel = travelMinutesForMode(mode, baseMinutes);
  return new Date(classStart.getTime() - (travel + bufferMinutes) * 60 * 1000);
}

/** Format a Date as "9:05 AM". */
export function timeLabel(date: Date): string {
  const h24 = date.getHours();
  const m = date.getMinutes();
  const ampm = h24 >= 12 ? 'PM' : 'AM';
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${String(m).padStart(2, '0')} ${ampm}`;
}

/** Format a countdown duration, e.g. "1h 23m 45s" or "12m 30s". */
export function formatCountdown(ms: number): string {
  if (ms <= 0) return '0m 0s';
  const totalSeconds = Math.floor(ms / 1000);
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  if (h > 0) return `${h}h ${m}m ${s}s`;
  return `${m}m ${s}s`;
}

/** "Today", "Tomorrow", or the weekday name for a date relative to now. */
export function relativeDayLabel(date: Date, now: Date): string {
  const startOf = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const diffDays = Math.round((startOf(date) - startOf(now)) / (24 * 60 * 60 * 1000));
  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Tomorrow';
  return ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'][dayIndex(date)];
}

/** Friendly greeting based on the hour. */
export function greeting(now: Date): string {
  const h = now.getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
}
