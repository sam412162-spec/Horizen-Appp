import type { Workout, WorkoutCategory } from './types';

/**
 * What's inside each workout: the exercises a member follows in the guided
 * player. Kept in the app so it works with both data sources; Horizen's coaches
 * can replace these with their own programming.
 */
export interface Exercise {
  name: string;
  /** Which move this is in the exercise library: muscles, steps and form demo. */
  move?: string;
  /** What to do, e.g. "3 × 12 reps" or "40 s on, 20 s rest". */
  prescription: string;
  /** For timed moves: how long the timer runs. Rep-based moves wait for "Next". */
  seconds?: number;
  cue?: string;
}

export interface WorkoutPlan {
  summary: string;
  equipment: string[];
  exercises: Exercise[];
}

const byCategory: Record<WorkoutCategory, WorkoutPlan> = {
  Cardio: {
    summary: 'Short, hard intervals to lift your heart rate and burn calories. Work hard for 40 seconds, rest for 20.',
    equipment: ['Mat', 'Skipping rope (optional)'],
    exercises: [
      {
        name: 'Warm-up jog on the spot',
        move: 'jog-on-the-spot',
        prescription: '3 min easy',
        seconds: 180,
        cue: 'Build the pace slowly.',
      },
      { name: 'Jumping jacks', move: 'jumping-jacks', prescription: '40 s on · 20 s rest', seconds: 40 },
      {
        name: 'Mountain climbers',
        move: 'mountain-climbers',
        prescription: '40 s on · 20 s rest',
        seconds: 40,
        cue: 'Hips level, knees drive in.',
      },
      {
        name: 'Squat jumps',
        move: 'squat-jumps',
        prescription: '40 s on · 20 s rest',
        seconds: 40,
        cue: 'Land soft, sit back.',
      },
      { name: 'Burpees', move: 'burpees', prescription: '40 s on · 20 s rest', seconds: 40 },
      { name: 'High knees', move: 'high-knees', prescription: '40 s on · 20 s rest', seconds: 40 },
      { name: 'Skater hops', move: 'skater-hops', prescription: '40 s on · 20 s rest', seconds: 40 },
      { name: 'Cool-down walk & stretch', move: 'cool-down-walk', prescription: '4 min', seconds: 240 },
    ],
  },
  Core: {
    summary: 'A focused core circuit for a strong, stable midsection. Go through it twice.',
    equipment: ['Mat'],
    exercises: [
      { name: 'Dead bug', move: 'dead-bug', prescription: '3 × 10 each side', cue: 'Lower back stays on the floor.' },
      { name: 'Forearm plank', move: 'forearm-plank', prescription: '45 s hold', seconds: 45 },
      { name: 'Side plank', move: 'side-plank', prescription: '30 s each side', seconds: 60 },
      { name: 'Hollow hold', move: 'hollow-hold', prescription: '30 s hold', seconds: 30 },
      { name: 'Bird dog', move: 'bird-dog', prescription: '3 × 10 each side', cue: 'Reach long, move slowly.' },
      {
        name: 'Russian twists',
        move: 'russian-twists',
        prescription: '3 × 20',
        cue: 'Turn from the ribs, not the arms.',
      },
    ],
  },
  Strength: {
    summary:
      'Compound lifts with controlled tempo. Rest 90 seconds between sets and pick a weight that leaves 2 reps in the tank.',
    equipment: ['Barbell or dumbbells', 'Bench'],
    exercises: [
      {
        name: 'Warm-up: bodyweight squats & hinges',
        move: 'squats-and-hinges',
        prescription: '2 × 10',
        cue: 'Get the hips and knees moving.',
      },
      { name: 'Back squat', move: 'back-squat', prescription: '4 × 6', cue: 'Brace, sit between the hips, drive up.' },
      {
        name: 'Romanian deadlift',
        move: 'romanian-deadlift',
        prescription: '3 × 8',
        cue: 'Soft knees, push the hips back.',
      },
      { name: 'Walking lunges', move: 'walking-lunges', prescription: '3 × 10 each leg' },
      { name: 'Hip thrust', move: 'hip-thrust', prescription: '3 × 10', cue: 'Pause and squeeze at the top.' },
      { name: 'Calf raises', move: 'calf-raises', prescription: '3 × 15' },
      { name: 'Stretch: hips & hamstrings', move: 'hip-hamstring-stretch', prescription: '3 min', seconds: 180 },
    ],
  },
  Mobility: {
    summary: 'A gentle flow to open the hips, spine and shoulders. Breathe slowly and never force a stretch.',
    equipment: ['Mat'],
    exercises: [
      { name: 'Cat–cow', move: 'cat-cow', prescription: '60 s', seconds: 60 },
      {
        name: "World's greatest stretch",
        move: 'worlds-greatest-stretch',
        prescription: '60 s each side',
        seconds: 120,
      },
      { name: '90/90 hip switches', move: '90-90-hip-switches', prescription: '90 s', seconds: 90 },
      { name: 'Thread the needle', move: 'thread-the-needle', prescription: '45 s each side', seconds: 90 },
      {
        name: 'Deep squat hold',
        move: 'deep-squat-hold',
        prescription: '60 s',
        seconds: 60,
        cue: 'Heels down, chest proud.',
      },
      { name: "Child's pose", move: 'childs-pose', prescription: '60 s', seconds: 60 },
    ],
  },
};

/** Upper-body days for the recommended programme. */
const upperBody: WorkoutPlan = {
  summary: 'Push and pull strength for chest, back, shoulders and arms. Rest 90 seconds between sets.',
  equipment: ['Barbell or dumbbells', 'Bench', 'Pull-up bar or cable'],
  exercises: [
    { name: 'Warm-up: band pull-aparts & push-ups', move: 'band-pull-aparts-push-ups', prescription: '2 × 12' },
    { name: 'Bench press', move: 'bench-press', prescription: '4 × 6', cue: 'Shoulder blades back and down.' },
    { name: 'Bent-over row', move: 'bent-over-row', prescription: '4 × 8', cue: 'Pull to the belly button.' },
    { name: 'Overhead press', move: 'overhead-press', prescription: '3 × 8', cue: 'Squeeze the glutes, ribs down.' },
    { name: 'Lat pull-down or pull-ups', move: 'lat-pulldown-or-pull-ups', prescription: '3 × 10' },
    { name: 'Biceps curl + triceps extension', move: 'biceps-curl-triceps-extension', prescription: '3 × 12 each' },
  ],
};

export function workoutPlan(w: Pick<Workout, 'category'>): WorkoutPlan {
  return byCategory[w.category];
}

/** The recommended programme's sessions, in order. */
export const programDays: { title: string; focus: string; durationMin: number; plan: WorkoutPlan }[] = [
  { title: 'Day 1 · Push', focus: 'Chest, shoulders, triceps', durationMin: 45, plan: upperBody },
  { title: 'Day 2 · Pull', focus: 'Back and biceps', durationMin: 45, plan: upperBody },
  { title: 'Day 3 · Strength', focus: 'Heavy compound lifts', durationMin: 50, plan: upperBody },
  { title: 'Day 4 · Push', focus: 'Volume and control', durationMin: 40, plan: upperBody },
  { title: 'Day 5 · Pull', focus: 'Volume and control', durationMin: 40, plan: upperBody },
  { title: 'Day 6 · Arms & core', focus: 'Finishers', durationMin: 30, plan: upperBody },
];
