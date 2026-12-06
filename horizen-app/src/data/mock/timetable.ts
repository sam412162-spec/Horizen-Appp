import { photos } from './sampleData';

/**
 * Horizen's real weekly class timetable, used by the bundled (mock) data source.
 *
 * Coaches, class lengths and descriptions aren't known yet, so they're left
 * out and the screens hide them. Add `durationMin`, `coachId` (see `coaches` in
 * sampleData.ts) or `description` to a class once the gym confirms them.
 */

/** 0 = Sunday … 6 = Saturday, as returned by `Date.getDay()`. */
export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export interface TimetableClass {
  /** Stable id, part of every session id: keep it unique and free of "_". */
  id: string;
  weekday: Weekday;
  /** Start time, HH:mm (24h). */
  time: string;
  name: string;
  isNew?: boolean;
  durationMin?: number;
  coachId?: string;
  description?: string;
}

const MON = 1, TUE = 2, WED = 3, THU = 4, FRI = 5, SAT = 6;

const DAY_IDS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];

function cls(weekday: Weekday, time: string, name: string, extra: Partial<TimetableClass> = {}): TimetableClass {
  return { id: `${DAY_IDS[weekday]}-${time.replace(':', '')}`, weekday, time, name, ...extra };
}

export const timetable: TimetableClass[] = [
  // Monday
  cls(MON, '05:30', 'Lower Body Strength'),
  cls(MON, '06:30', 'Lower Body Strength'),
  cls(MON, '07:30', 'Lower Body Strength'),
  cls(MON, '18:00', 'Lower Body Strength'),

  // Tuesday
  cls(TUE, '07:00', 'Conditioning'),
  cls(TUE, '08:15', 'Upper Body'),
  cls(TUE, '17:00', 'Mobility'),

  // Wednesday
  cls(WED, '05:30', 'Conditioning'),
  cls(WED, '06:30', 'Run Strong'),
  cls(WED, '07:30', 'Conditioning'),
  cls(WED, '18:00', 'Conditioning'),

  // Thursday
  cls(THU, '06:00', 'Full Body Strength'),
  cls(THU, '07:00', 'Run Strong'),
  cls(THU, '08:15', 'Lower Body'),
  cls(THU, '17:00', 'Mobility'),
  cls(THU, '18:00', 'Lower Body Strength'),

  // Friday
  cls(FRI, '05:30', 'Upper Body Strength'),
  cls(FRI, '06:30', 'Upper Body Strength'),
  cls(FRI, '07:30', 'Upper Body Strength'),
  cls(FRI, '17:00', 'Upper Body Strength'),

  // Saturday
  cls(SAT, '08:00', 'Full Body Strength'),
  cls(SAT, '09:00', 'Mobility', { isNew: true }),
];

/** Photo shown for a class: the gym-floor shot for strength work, the coach shot otherwise. */
export function photoFor(name: string): number {
  return /strength|upper body|lower body/i.test(name) ? photos.gym : photos.coach;
}
