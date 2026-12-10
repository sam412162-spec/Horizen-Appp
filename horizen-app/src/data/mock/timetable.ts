import { photos } from './sampleData';

/**
 * Horizen's real weekly class timetable, used by the bundled (mock) data source.
 *
 * Where the gym has confirmed them, classes have their club, coach, length and
 * description (Monday to Saturday, except the 18:00 Thursday class). Two classes at the same day and time need an explicit `id`. The rest are left out and the screens hide them
 * until the gym confirms them: add `club`, `durationMin`, `coachId` (see
 * `coaches` in sampleData.ts) or `description` to a class.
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
  /** Which club the class is at. */
  club?: Club;
  durationMin?: number;
  coachId?: string;
  description?: string;
}

export type Club = 'Sea Point' | 'Gardens';

/** Class descriptions, as the gym writes them. */
const STRONG =
  'Horizen Strong group classes are designed to build strength around three key compound lifts: the bench press, deadlift, and squat. These classes follow a structured 4–6 week cycle with three training days per week, focusing on strength progression and form proficiency. Each workout can be scaled to suit individual needs, and the classes aim to foster a supportive community where participants encourage one another’s progress.';
const MOBILITY =
  "Through a combination of mobility drills and controlled movements, participants will work to increase range of motion and enhance overall movement efficiency. Whether you're looking to relieve tension, improve posture, or build better movement habits, this class provides a comprehensive approach to keeping your body agile and resilient. Suitable for all levels, this class is perfect for anyone seeking to move better and feel more at ease in daily activities.";
const FULL_BODY_STRENGTH =
  'The Full-Body Strength class combines all major strength movements that were performed within the week, bringing them all together with a well rounded full body workout. Testing both your lower and upper body strength.';

const RUNSTRONG =
  'RunStrong builds the strength runners need. Expect run-specific strength movements with a focus on conditioning and plenty of unilateral (single-leg and single-arm) work.';

const MON = 1,
  TUE = 2,
  WED = 3,
  THU = 4,
  FRI = 5,
  SAT = 6;

const DAY_IDS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];

/**
 * Each class type's description, shared by every class of that name, so a class only needs its own
 * `description` if it differs. Horizen Strong (Upper) and (Lower) are the two halves of the same
 * programme, so they share one.
 */
const DESCRIPTIONS: Record<string, string> = {
  'Horizen Strong (Upper)': STRONG,
  'Horizen Strong (Lower)': STRONG,
  'Horizen Mobility Class': MOBILITY,
  'Horizen Full-Body Strength': FULL_BODY_STRENGTH,
  'RunStrong Group Class': RUNSTRONG,
};

function cls(weekday: Weekday, time: string, name: string, extra: Partial<TimetableClass> = {}): TimetableClass {
  const id = `${DAY_IDS[weekday]}-${time.replace(':', '')}`;
  return { id, weekday, time, name, description: DESCRIPTIONS[name], ...extra };
}

/** Monday to Saturday. Horizen has no classes on Sunday. */
export const timetable: TimetableClass[] = [
  // Monday (confirmed: both clubs)
  cls(MON, '05:30', 'Horizen Strong (Lower)', { club: 'Sea Point', coachId: 'demi', durationMin: 60 }),
  cls(MON, '06:00', 'Horizen Strong (Lower)', { club: 'Gardens', coachId: 'hayden', durationMin: 60 }),
  cls(MON, '06:30', 'Horizen Strong (Lower)', { club: 'Sea Point', coachId: 'maeve', durationMin: 60 }),
  cls(MON, '07:30', 'Horizen Strong (Lower)', { club: 'Sea Point', coachId: 'chad', durationMin: 60 }),
  cls(MON, '18:00', 'Horizen Strong (Lower)', { club: 'Sea Point', coachId: 'demi', durationMin: 60 }),
  cls(MON, '18:00', 'Horizen Strong (Lower)', {
    id: 'mon-1800gardens',
    club: 'Gardens',
    coachId: 'jayde',
    durationMin: 60,
  }),

  // Tuesday (confirmed: clubs, coaches, lengths and descriptions)
  cls(TUE, '06:00', 'Horizen Full-Body Strength', {
    club: 'Sea Point',
    coachId: 'matthew',
    durationMin: 60,
    description: FULL_BODY_STRENGTH,
  }),
  cls(TUE, '06:30', 'Horizen Strong (Upper)', {
    club: 'Gardens',
    coachId: 'connor',
    durationMin: 60,
    description: STRONG,
  }),
  cls(TUE, '07:00', 'Horizen Full-Body Conditioning', { club: 'Sea Point', coachId: 'ntsika', durationMin: 60 }),
  cls(TUE, '08:15', 'Horizen Strong (Upper)', {
    club: 'Sea Point',
    coachId: 'matthew',
    durationMin: 60,
    description: STRONG,
  }),
  cls(TUE, '17:00', 'Horizen Mobility Class', {
    club: 'Sea Point',
    coachId: 'tavia',
    durationMin: 60,
    description: MOBILITY,
  }),
  cls(TUE, '17:30', 'Horizen Strong (Upper)', {
    club: 'Gardens',
    coachId: 'jayde',
    durationMin: 60,
    description: STRONG,
  }),

  // Wednesday (confirmed)
  cls(WED, '05:30', 'Horizen Full-Body Conditioning', { club: 'Sea Point', coachId: 'demi', durationMin: 60 }),
  cls(WED, '06:00', 'RunStrong Group Class', { club: 'Gardens', coachId: 'devilliers', durationMin: 60 }),
  cls(WED, '06:30', 'RunStrong Group Class', { club: 'Sea Point', coachId: 'gideon', durationMin: 60 }),
  cls(WED, '07:00', 'Horizen Full-Body Conditioning', { club: 'Gardens', coachId: 'devilliers', durationMin: 60 }),
  cls(WED, '07:30', 'Horizen Full-Body Conditioning', { club: 'Sea Point', coachId: 'demi', durationMin: 60 }),
  cls(WED, '18:00', 'Horizen Full-Body Conditioning', { club: 'Sea Point', coachId: 'demi', durationMin: 60 }),
  cls(WED, '18:00', 'Horizen Full-Body Strength', {
    id: 'wed-1800gardens',
    club: 'Gardens',
    coachId: 'devilliers',
    durationMin: 60,
  }),

  // Thursday (confirmed, except 18:00)
  cls(THU, '06:00', 'Horizen Full-Body Strength', {
    club: 'Sea Point',
    coachId: 'maeve',
    durationMin: 60,
    description: FULL_BODY_STRENGTH,
  }),
  cls(THU, '06:30', 'Horizen Strong (Lower)', { club: 'Gardens', coachId: 'hayden', durationMin: 60 }),
  cls(THU, '07:00', 'RunStrong Group Class', { club: 'Sea Point', coachId: 'maria', durationMin: 60 }),
  cls(THU, '08:15', 'Horizen Strong (Lower)', { club: 'Sea Point', coachId: 'matthew', durationMin: 60 }),
  cls(THU, '17:00', 'Horizen Mobility Class', {
    club: 'Sea Point',
    coachId: 'tavia',
    durationMin: 60,
    description: MOBILITY,
  }),
  cls(THU, '18:00', 'Lower Body Strength'),

  // Friday (confirmed: both clubs)
  cls(FRI, '05:30', 'Horizen Strong (Upper)', {
    club: 'Sea Point',
    coachId: 'demi',
    durationMin: 60,
    description: STRONG,
  }),
  cls(FRI, '06:00', 'Horizen Strong (Upper)', {
    club: 'Gardens',
    coachId: 'connor',
    durationMin: 60,
    description: STRONG,
  }),
  cls(FRI, '06:30', 'Horizen Strong (Upper)', {
    club: 'Sea Point',
    coachId: 'matthew',
    durationMin: 60,
    description: STRONG,
  }),
  cls(FRI, '07:30', 'Horizen Strong (Upper)', {
    club: 'Sea Point',
    coachId: 'chad',
    durationMin: 60,
    description: STRONG,
  }),
  cls(FRI, '17:00', 'Horizen Strong (Upper)', {
    club: 'Sea Point',
    coachId: 'ntsika',
    durationMin: 60,
    description: STRONG,
  }),
  cls(FRI, '18:00', 'Horizen Full-Body Conditioning', { club: 'Gardens', coachId: 'devilliers', durationMin: 60 }),

  // Saturday (confirmed: both clubs)
  cls(SAT, '08:00', 'Horizen Full-Body Strength', {
    club: 'Sea Point',
    coachId: 'maria',
    durationMin: 60,
    description: FULL_BODY_STRENGTH,
  }),
  cls(SAT, '08:00', 'Horizen Full-Body Strength', {
    id: 'sat-0800gardens',
    club: 'Gardens',
    coachId: 'hayden',
    durationMin: 60,
    description: FULL_BODY_STRENGTH,
  }),
  cls(SAT, '09:00', 'Horizen Mobility Class', {
    club: 'Gardens',
    coachId: 'jayde',
    durationMin: 60,
    description: MOBILITY,
  }),
  cls(SAT, '09:15', 'Horizen Mobility Class', {
    club: 'Sea Point',
    coachId: 'maria',
    durationMin: 60,
    description: MOBILITY,
    isNew: true,
  }),
];

/** Photo shown for a class: the gym-floor shot for strength work, the coach shot otherwise. */
export function photoFor(name: string): number {
  return /strength|strong|upper body|lower body/i.test(name) ? photos.gym : photos.coach;
}
