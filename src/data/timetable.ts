// ClassRide timetable data — Frederick's real classes at Centennial College,
// Progress Campus, Toronto. Day 0 = Monday, 4 = Friday.

export type TravelMode = 'bus' | 'train' | 'subway' | 'walking' | 'cycling' | 'driving';

export const TRAVEL_MODES: { id: TravelMode; label: string; multiplier: number }[] = [
  { id: 'bus', label: 'Bus', multiplier: 1 },
  { id: 'train', label: 'Train', multiplier: 0.85 },
  { id: 'subway', label: 'Subway', multiplier: 0.9 },
  { id: 'walking', label: 'Walking', multiplier: 2.8 },
  { id: 'cycling', label: 'Cycling', multiplier: 0.7 },
  { id: 'driving', label: 'Driving', multiplier: 0.5 },
];

export const TRAVEL_MODE_LABELS: Record<TravelMode, string> = {
  bus: 'Bus',
  train: 'Train',
  subway: 'Subway',
  walking: 'Walking',
  cycling: 'Cycling',
  driving: 'Driving',
};

export interface ClassItem {
  id: string;
  course: string;
  day: number; // 0 = Monday ... 6 = Sunday
  startMin: number; // minutes from midnight
  endMin: number;
  room: string; // empty string when no room on the calendar
  online: boolean;
}

export interface Settings {
  school: string;
  homeAddress: string;
  city: string;
  transitSystem: string;
  travelMode: TravelMode;
  /** Base travel time in minutes (bus/transit). Other modes scale from this. */
  travelMinutes: number;
  /** Safety buffer in minutes, added on top of travel time. */
  bufferMinutes: number;
  /** PRESTO balance typed in by hand (no public API exists to read it). */
  prestoBalance: string;
  prestoUpdatedAt: string | null; // ISO date string
}

export const DEFAULT_SETTINGS: Settings = {
  school: 'Centennial College',
  homeAddress: 'Brampton, ON',
  city: 'Toronto',
  transitSystem: 'TTC + GO Transit',
  travelMode: 'bus',
  travelMinutes: 85,
  bufferMinutes: 10,
  prestoBalance: '',
  prestoUpdatedAt: null,
};

export const CAMPUS_NAME = 'Centennial College — Progress Campus';
export const CAMPUS_ADDRESS = '941 Progress Ave, Scarborough, ON';
export const WALK_MINUTES_FROM_STOP = 8;

// Map pins. Home is the Brampton city area — the app only stores the city
// ("Brampton, ON"), not a street address, so the pin is the city centre,
// not Frederick's front door. Campus is Progress Campus itself.
export const HOME_COORDS = { latitude: 43.68833, longitude: -79.76083 };
export const CAMPUS_COORDS = { latitude: 43.78424, longitude: -79.23164 };

export const DAY_NAMES = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
export const DAY_SHORT = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export const SCHOOL_SUGGESTIONS = [
  'Centennial College',
  'University of Toronto',
  'Toronto Metropolitan University',
  'York University',
  'Seneca Polytechnic',
  'George Brown College',
  'Humber College',
];

export const TRANSIT_SYSTEMS = ['TTC', 'GO Transit', 'TTC + GO Transit', 'YRT / Viva', 'MiWay', 'Other'];

// Frederick's real timetable, seeded on first launch.
export const SEED_CLASSES: ClassItem[] = [
  // Monday
  { id: 'mon-prog2', course: 'Programming 2', day: 0, startMin: 10 * 60 + 30, endMin: 12 * 60 + 30, room: 'A1-04', online: false },
  // Tuesday
  { id: 'tue-discrete', course: 'Discrete Math', day: 1, startMin: 12 * 60 + 30, endMin: 14 * 60 + 30, room: '', online: true },
  { id: 'tue-db', course: 'Intro to Data Base', day: 1, startMin: 16 * 60 + 20, endMin: 18 * 60 + 30, room: 'A3-68', online: false },
  // Wednesday
  { id: 'wed-unix', course: 'Unix/Linux Operating System', day: 2, startMin: 10 * 60 + 30, endMin: 12 * 60 + 20, room: 'A1-04', online: false },
  { id: 'wed-srs', course: 'Software Requirement System', day: 2, startMin: 12 * 60 + 30, endMin: 14 * 60 + 20, room: '', online: true },
  { id: 'wed-db', course: 'Intro to Data Base', day: 2, startMin: 16 * 60 + 30, endMin: 18 * 60 + 30, room: 'A3-70', online: false },
  // Thursday
  { id: 'thu-cswd', course: 'Client-Side Web Development', day: 3, startMin: 10 * 60 + 30, endMin: 12 * 60 + 20, room: 'A1-22', online: false },
  { id: 'thu-discrete', course: 'Discrete Math', day: 3, startMin: 12 * 60 + 30, endMin: 13 * 60 + 20, room: '', online: true },
  { id: 'thu-linux', course: 'Linux Operating System', day: 3, startMin: 14 * 60 + 30, endMin: 16 * 60 + 30, room: 'A1-04', online: false },
  { id: 'thu-prog2', course: 'Programming 2', day: 3, startMin: 16 * 60 + 30, endMin: 18 * 60 + 30, room: 'A1-04', online: false },
  // Friday
  { id: 'fri-cswd', course: 'Client-Side Web Development', day: 4, startMin: 8 * 60 + 30, endMin: 10 * 60 + 30, room: 'A3-68', online: false },
  { id: 'fri-sre', course: 'Software Requirement Eng.', day: 4, startMin: 14 * 60 + 30, endMin: 16 * 60 + 30, room: '', online: false },
  { id: 'fri-comm', course: 'College Communication', day: 4, startMin: 18 * 60 + 30, endMin: 21 * 60 + 30, room: '', online: true },
];

export function classesForDay(classes: ClassItem[], day: number): ClassItem[] {
  return classes.filter((c) => c.day === day).sort((a, b) => a.startMin - b.startMin);
}

/** "10:30 AM" style label for minutes-from-midnight. */
export function minutesToLabel(min: number): string {
  const h24 = Math.floor(min / 60) % 24;
  const m = min % 60;
  const ampm = h24 >= 12 ? 'PM' : 'AM';
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${String(m).padStart(2, '0')} ${ampm}`;
}

/** Parse "10:30" or "10:30 AM" into minutes from midnight. Returns null if invalid. */
export function parseTimeInput(value: string): number | null {
  const cleaned = value.trim().toUpperCase();
  const match = cleaned.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)?$/);
  if (!match) return null;
  let h = parseInt(match[1], 10);
  const m = parseInt(match[2], 10);
  const ampm = match[3];
  if (m > 59) return null;
  if (ampm) {
    if (h < 1 || h > 12) return null;
    if (ampm === 'PM' && h !== 12) h += 12;
    if (ampm === 'AM' && h === 12) h = 0;
  } else if (h > 23) {
    return null;
  }
  return h * 60 + m;
}
