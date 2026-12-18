import type { DemoKey } from './demos';
import type { Muscle } from './muscles';

/**
 * Every exercise used in the app's workouts: the muscles it works, how to do it
 * and which form demo to play.
 *
 * Sources: where `dataset` is set, the muscles and steps come from the open
 * Exercises Dataset by Hasan Emir Yıldırım (MIT licence, see NOTICE.md in this
 * folder), lightly edited to match how Horizen runs the move. Only its text is
 * used; its pictures and animations are not. Moves the dataset doesn't have
 * were written for Horizen. The form demos are Horizen's own drawings.
 */
export interface ExerciseInfo {
  id: string;
  name: string;
  /** The muscles doing most of the work. */
  primary: Muscle[];
  /** Muscles that help or hold you steady. */
  secondary: Muscle[];
  /** Step-by-step, in order. A move made of two parts has a part for each. */
  parts: { title?: string; demo: DemoKey; steps: string[] }[];
  /** Exercise ids in the open dataset these steps and muscles come from. */
  dataset?: string[];
}

const list: ExerciseInfo[] = [
  // ─── Cardio ──────────────────────────────────────────────────────────────
  {
    id: 'jog-on-the-spot',
    name: 'Jog on the spot',
    primary: ['heart'],
    secondary: ['quads', 'hamstrings', 'calves'],
    dataset: ['0685'],
    parts: [
      {
        demo: 'jog',
        steps: [
          'Stand tall with your feet hip-width apart.',
          'Brace your core and keep your upper body relaxed.',
          'Jog in place, lifting your knees and landing softly on the balls of your feet.',
          'Keep a steady pace and breathe deeply.',
        ],
      },
    ],
  },
  {
    id: 'jumping-jacks',
    name: 'Jumping jacks',
    primary: ['heart'],
    secondary: ['quads', 'calves', 'shoulders'],
    dataset: ['3224'],
    parts: [
      {
        demo: 'jumpingJacks',
        steps: [
          'Stand with your feet together and your arms by your sides.',
          'Jump your feet apart and raise your arms above your head.',
          'As you land, jump straight back to the start.',
          'Keep a quick, even rhythm.',
        ],
      },
    ],
  },
  {
    id: 'mountain-climbers',
    name: 'Mountain climbers',
    primary: ['heart', 'abs'],
    secondary: ['shoulders', 'triceps', 'hipFlexors'],
    dataset: ['0630'],
    parts: [
      {
        demo: 'mountainClimbers',
        steps: [
          'Start in a high plank with your hands under your shoulders and your body in a straight line.',
          'Brace your core and drive your right knee towards your chest.',
          'Switch quickly and drive your left knee in.',
          'Keep alternating in a running motion with your hips low.',
        ],
      },
    ],
  },
  {
    id: 'squat-jumps',
    name: 'Squat jumps',
    primary: ['glutes', 'quads'],
    secondary: ['hamstrings', 'calves', 'heart'],
    dataset: ['0514'],
    parts: [
      {
        demo: 'squatJump',
        steps: [
          'Stand with your feet shoulder-width apart.',
          'Squat down by bending your knees and pushing your hips back.',
          'Jump up explosively, straightening your hips, knees and ankles.',
          'Land softly on the balls of your feet and go straight into the next squat.',
        ],
      },
    ],
  },
  {
    id: 'burpees',
    name: 'Burpees',
    primary: ['heart'],
    secondary: ['quads', 'hamstrings', 'calves', 'shoulders', 'chest'],
    dataset: ['1160'],
    parts: [
      {
        demo: 'burpee',
        steps: [
          'Stand with your feet shoulder-width apart.',
          'Squat down and place your hands on the floor in front of you.',
          'Kick your feet back into a plank.',
          'Jump your feet back in towards your hands.',
          'Jump up explosively, reaching your arms overhead.',
          'Land softly and go straight into the next one.',
        ],
      },
    ],
  },
  {
    id: 'high-knees',
    name: 'High knees',
    primary: ['heart', 'hipFlexors'],
    secondary: ['quads', 'hamstrings', 'glutes', 'calves'],
    dataset: ['3636'],
    parts: [
      {
        demo: 'highKnees',
        steps: [
          'Stand tall with your feet hip-width apart.',
          'Drive your right knee up to hip height, then quickly switch to the left.',
          'Pump your arms and stay on the balls of your feet.',
          'Keep your chest up and your pace fast.',
        ],
      },
    ],
  },
  {
    id: 'skater-hops',
    name: 'Skater hops',
    primary: ['heart'],
    secondary: ['quads', 'hamstrings', 'glutes', 'calves'],
    dataset: ['3361'],
    parts: [
      {
        demo: 'skaterHops',
        steps: [
          'Stand with your feet shoulder-width apart and your knees slightly bent.',
          'Jump to the right and land on your right foot.',
          'Swing your left leg behind your right and tap the floor with your toes.',
          'Jump to the left, land on your left foot and swing the right leg behind.',
          'Keep alternating sides.',
        ],
      },
    ],
  },
  {
    id: 'cool-down-walk',
    name: 'Cool-down walk & stretch',
    primary: ['heart'],
    secondary: ['calves', 'hamstrings', 'quads'],
    parts: [
      {
        demo: 'walk',
        steps: [
          'Walk at an easy pace and let your breathing slow down.',
          'Roll your shoulders and shake out your arms.',
          'Finish with a gentle stretch for your calves, hamstrings and quads, about 20 seconds each.',
        ],
      },
    ],
  },

  // ─── Core ────────────────────────────────────────────────────────────────
  {
    id: 'dead-bug',
    name: 'Dead bug',
    primary: ['abs'],
    secondary: ['hipFlexors', 'lowerBack'],
    dataset: ['0276'],
    parts: [
      {
        demo: 'deadBug',
        steps: [
          'Lie on your back with your arms reaching to the ceiling.',
          'Lift your legs so your hips and knees are bent at 90 degrees.',
          'Press your lower back into the floor.',
          'Slowly lower your right arm and left leg until they hover just above the floor.',
          'Return to the start, then repeat with your left arm and right leg.',
        ],
      },
    ],
  },
  {
    id: 'forearm-plank',
    name: 'Forearm plank',
    primary: ['abs'],
    secondary: ['shoulders', 'lowerBack'],
    dataset: ['2135'],
    parts: [
      {
        demo: 'forearmPlank',
        steps: [
          'Lie face down with your forearms on the floor and your elbows under your shoulders.',
          'Stretch your legs out behind you with your toes on the floor.',
          'Brace your core and lift your body off the floor.',
          'Keep a straight line from your head to your heels and hold.',
        ],
      },
    ],
  },
  {
    id: 'side-plank',
    name: 'Side plank',
    primary: ['obliques', 'abs'],
    secondary: ['glutes'],
    dataset: ['0705'],
    parts: [
      {
        demo: 'sidePlank',
        steps: [
          'Lie on your side with your legs straight and stacked.',
          'Place your forearm on the floor under your shoulder.',
          'Brace your core and lift your hips until your body is in a straight line.',
          'Hold, then lower and repeat on the other side.',
        ],
      },
    ],
  },
  {
    id: 'hollow-hold',
    name: 'Hollow hold',
    primary: ['abs'],
    secondary: ['hipFlexors', 'obliques'],
    parts: [
      {
        demo: 'hollowHold',
        steps: [
          'Lie on your back with your arms overhead and your legs straight.',
          'Press your lower back into the floor.',
          'Lift your shoulders, arms and legs a little off the floor.',
          'Hold the shape and keep breathing. Bend your knees to make it easier.',
        ],
      },
    ],
  },
  {
    id: 'bird-dog',
    name: 'Bird dog',
    primary: ['lowerBack', 'glutes'],
    secondary: ['abs', 'shoulders'],
    parts: [
      {
        demo: 'birdDog',
        steps: [
          'Start on hands and knees, hands under shoulders and knees under hips.',
          'Reach your right arm forward and your left leg back until both are level with your body.',
          'Keep your hips square and your back flat.',
          'Return slowly, then switch sides.',
        ],
      },
    ],
  },
  {
    id: 'russian-twists',
    name: 'Russian twists',
    primary: ['obliques', 'abs'],
    secondary: [],
    dataset: ['0687'],
    parts: [
      {
        demo: 'russianTwist',
        steps: [
          'Sit with your knees bent and your feet on the floor.',
          'Lean back a little, keeping your back straight and your core tight.',
          'Hold your hands together in front of your chest, or hold a weight.',
          'Lift your feet off the floor if you can.',
          'Turn your upper body to the right, then to the left, and keep alternating.',
        ],
      },
    ],
  },

  // ─── Strength ────────────────────────────────────────────────────────────
  {
    id: 'squats-and-hinges',
    name: 'Bodyweight squats & hinges',
    primary: ['quads', 'glutes'],
    secondary: ['hamstrings', 'lowerBack'],
    parts: [
      {
        demo: 'squatHinge',
        steps: [
          'Squat: feet shoulder-width apart, sit your hips back and down, then stand up.',
          'Hinge: soften your knees, push your hips back with a flat back until you feel your hamstrings, then stand up.',
          'Move slowly to warm up your hips and knees.',
        ],
      },
    ],
  },
  {
    id: 'back-squat',
    name: 'Back squat',
    primary: ['quads', 'glutes'],
    secondary: ['hamstrings', 'calves', 'abs'],
    dataset: ['0043'],
    parts: [
      {
        demo: 'backSquat',
        steps: [
          'Stand with your feet shoulder-width apart, toes turned out a little.',
          'Rest the barbell across your upper back.',
          'Brace your core, keep your chest up and sit your hips back and down.',
          'Lower until your thighs are parallel to the floor, knees in line with your toes.',
          'Drive through your heels to stand back up.',
        ],
      },
    ],
  },
  {
    id: 'romanian-deadlift',
    name: 'Romanian deadlift',
    primary: ['hamstrings', 'glutes'],
    secondary: ['lowerBack'],
    dataset: ['0085'],
    parts: [
      {
        demo: 'romanianDeadlift',
        steps: [
          'Stand with your feet hip-width apart, holding the bar with an overhand grip.',
          'Soften your knees and push your hips back, keeping your back straight.',
          'Lower the bar close to your legs until you feel a stretch in your hamstrings.',
          'Push your hips forward to stand up and squeeze your glutes at the top.',
        ],
      },
    ],
  },
  {
    id: 'walking-lunges',
    name: 'Walking lunges',
    primary: ['quads', 'glutes'],
    secondary: ['hamstrings', 'calves'],
    dataset: ['1460'],
    parts: [
      {
        demo: 'walkingLunge',
        steps: [
          'Stand with your feet shoulder-width apart.',
          'Step forward with your right leg and lower into a lunge.',
          'Keep your torso upright and your front knee over your ankle.',
          'Push off and step through into a lunge on your left leg.',
          'Keep walking forward at a steady pace.',
        ],
      },
    ],
  },
  {
    id: 'hip-thrust',
    name: 'Hip thrust',
    primary: ['glutes'],
    secondary: ['hamstrings', 'lowerBack'],
    dataset: ['1409'],
    parts: [
      {
        demo: 'hipThrust',
        steps: [
          'Sit on the floor with your upper back against a bench and a barbell across your hips.',
          'Bend your knees and plant your feet flat, hip-width apart.',
          'Drive through your heels and lift your hips until your body is straight from knees to shoulders.',
          'Pause and squeeze your glutes at the top, then lower slowly.',
        ],
      },
    ],
  },
  {
    id: 'calf-raises',
    name: 'Calf raises',
    primary: ['calves'],
    secondary: [],
    dataset: ['1373'],
    parts: [
      {
        demo: 'calfRaise',
        steps: [
          'Stand with your feet hip-width apart, toes pointing forward.',
          'Hold a wall or rack for balance if you need to.',
          'Rise onto the balls of your feet.',
          'Pause at the top, then lower your heels slowly.',
        ],
      },
    ],
  },
  {
    id: 'hip-hamstring-stretch',
    name: 'Stretch: hips & hamstrings',
    primary: ['hamstrings'],
    secondary: ['glutes', 'hipFlexors'],
    dataset: ['1511'],
    parts: [
      {
        demo: 'hamstringStretch',
        steps: [
          'Step your right foot forward with the heel down and toes up.',
          'Keep your back straight and hinge forward at the hips.',
          'Reach towards your right foot until you feel a stretch behind the leg.',
          'Hold for 20 to 30 seconds, then switch sides.',
        ],
      },
    ],
  },

  // ─── Mobility ────────────────────────────────────────────────────────────
  {
    id: 'cat-cow',
    name: 'Cat–cow',
    primary: ['lowerBack', 'upperBack'],
    secondary: ['abs'],
    parts: [
      {
        demo: 'catCow',
        steps: [
          'Start on hands and knees with a flat back.',
          'Breathe out and round your back up to the ceiling, tucking your chin (cat).',
          'Breathe in and let your belly drop as you lift your chest and gaze (cow).',
          'Flow slowly between the two with your breath.',
        ],
      },
    ],
  },
  {
    id: 'worlds-greatest-stretch',
    name: "World's greatest stretch",
    primary: ['hamstrings', 'hipFlexors'],
    secondary: ['glutes', 'quads', 'calves', 'upperBack'],
    dataset: ['1604'],
    parts: [
      {
        demo: 'worldsGreatest',
        steps: [
          'Step into a long lunge with your right foot forward.',
          'Place both hands on the floor inside your right foot.',
          'Lower your back knee if you need to.',
          'Turn your chest to the right and reach your right arm to the ceiling.',
          'Hold for a breath, return and switch sides.',
        ],
      },
    ],
  },
  {
    id: '90-90-hip-switches',
    name: '90/90 hip switches',
    primary: ['glutes', 'hipFlexors'],
    secondary: ['adductors'],
    parts: [
      {
        demo: 'hip9090',
        steps: [
          'Sit with both knees bent to 90 degrees: front leg across your body, back leg out to the side.',
          'Sit tall and place your hands behind you if you need support.',
          'Lift both knees and rotate them to the other side.',
          'Settle into the new position, then switch back. Move slowly.',
        ],
      },
    ],
  },
  {
    id: 'thread-the-needle',
    name: 'Thread the needle',
    primary: ['upperBack', 'shoulders'],
    secondary: ['obliques'],
    parts: [
      {
        demo: 'threadNeedle',
        steps: [
          'Start on hands and knees.',
          'Reach your right arm up to the ceiling and follow it with your eyes.',
          'Sweep it down and thread it under your left arm, lowering your right shoulder to the floor.',
          'Pause, then reach back up. Finish your reps, then switch sides.',
        ],
      },
    ],
  },
  {
    id: 'deep-squat-hold',
    name: 'Deep squat hold',
    primary: ['quads', 'glutes'],
    secondary: ['adductors', 'calves'],
    parts: [
      {
        demo: 'deepSquat',
        steps: [
          'Stand with your feet a little wider than your hips, toes turned out.',
          'Sit down as low as you can with your heels on the floor.',
          'Press your elbows gently against your knees and keep your chest proud.',
          'Hold and breathe.',
        ],
      },
    ],
  },
  {
    id: 'childs-pose',
    name: "Child's pose",
    primary: ['lowerBack', 'lats'],
    secondary: ['glutes'],
    parts: [
      {
        demo: 'childsPose',
        steps: [
          'Kneel with your big toes together and your knees apart.',
          'Sit your hips back towards your heels.',
          'Walk your hands forward and rest your forehead on the floor.',
          'Relax your shoulders and breathe slowly into your back.',
        ],
      },
    ],
  },

  // ─── Upper body ──────────────────────────────────────────────────────────
  {
    id: 'band-pull-aparts-push-ups',
    name: 'Band pull-aparts & push-ups',
    primary: ['shoulders', 'upperBack', 'chest'],
    secondary: ['triceps', 'abs'],
    dataset: ['0993', '0662'],
    parts: [
      {
        title: 'Band pull-aparts',
        demo: 'bandPullApart',
        steps: [
          'Hold a band in front of your chest with straight arms.',
          'Pull it apart until your arms are out to the sides.',
          'Squeeze your shoulder blades together, then return slowly.',
        ],
      },
      {
        title: 'Push-ups',
        demo: 'pushUp',
        steps: [
          'Start in a high plank with your hands a little wider than your shoulders.',
          'Brace your core and lower your chest towards the floor, body in one line.',
          'Push back up until your arms are straight.',
        ],
      },
    ],
  },
  {
    id: 'bench-press',
    name: 'Bench press',
    primary: ['chest'],
    secondary: ['triceps', 'shoulders'],
    dataset: ['0025'],
    parts: [
      {
        demo: 'benchPress',
        steps: [
          'Lie on the bench with your feet flat on the floor.',
          'Grip the bar a little wider than your shoulders.',
          'Lift it off the rack and hold it over your chest with straight arms.',
          'Lower it slowly to your chest, elbows tucked in.',
          'Press it back up until your arms are straight.',
        ],
      },
    ],
  },
  {
    id: 'bent-over-row',
    name: 'Bent-over row',
    primary: ['upperBack', 'lats'],
    secondary: ['biceps', 'forearms'],
    dataset: ['0027'],
    parts: [
      {
        demo: 'bentOverRow',
        steps: [
          'Stand with your feet shoulder-width apart and your knees slightly bent.',
          'Hinge forward at the hips with a straight back.',
          'Hold the bar with an overhand grip, hands a little wider than your shoulders.',
          'Pull it to your lower chest, squeezing your shoulder blades together.',
          'Pause, then lower it slowly.',
        ],
      },
    ],
  },
  {
    id: 'overhead-press',
    name: 'Overhead press',
    primary: ['shoulders'],
    secondary: ['triceps', 'upperBack'],
    dataset: ['0426'],
    parts: [
      {
        demo: 'overheadPress',
        steps: [
          'Stand with your feet shoulder-width apart, weights at shoulder height.',
          'Squeeze your glutes and keep your ribs down.',
          'Press the weights up until your arms are straight overhead.',
          'Pause, then lower them slowly to your shoulders.',
        ],
      },
    ],
  },
  {
    id: 'lat-pulldown-or-pull-ups',
    name: 'Lat pull-down or pull-ups',
    primary: ['lats'],
    secondary: ['biceps', 'upperBack', 'forearms'],
    dataset: ['0652', '2330'],
    parts: [
      {
        title: 'Pull-ups',
        demo: 'pullUp',
        steps: [
          'Hang from the bar with your palms facing away and your arms straight.',
          'Brace your core and squeeze your shoulder blades together.',
          'Pull your chest up towards the bar by bending your elbows.',
          'Pause at the top, then lower slowly. On the pull-down machine, pull the bar to your upper chest the same way.',
        ],
      },
    ],
  },
  {
    id: 'biceps-curl-triceps-extension',
    name: 'Biceps curl + triceps extension',
    primary: ['biceps', 'triceps'],
    secondary: ['forearms', 'shoulders'],
    dataset: ['0294', '0430'],
    parts: [
      {
        title: 'Biceps curl',
        demo: 'bicepsCurl',
        steps: [
          'Stand tall with a dumbbell in each hand, palms facing forward.',
          'Keep your upper arms still and curl the weights up to your shoulders.',
          'Squeeze, then lower them slowly.',
        ],
      },
      {
        title: 'Triceps extension',
        demo: 'tricepsExtension',
        steps: [
          'Hold a dumbbell overhead with your arms straight.',
          'Keep your upper arms still and lower the weight behind your head.',
          'Straighten your arms to lift it back up.',
        ],
      },
    ],
  },
];

export const exercises: Record<string, ExerciseInfo> = Object.fromEntries(list.map((e) => [e.id, e]));

export function getExercise(id: string | undefined): ExerciseInfo | undefined {
  return id ? exercises[id] : undefined;
}
