import type { Demo, Pose } from './figure';

/**
 * Keyframes for each form demo. Drawn for Horizen from scratch: the figure,
 * poses and timing are our own (see figure.ts for how angles work).
 */

const stand: Pose = { torso: 180, armN: [4, 4], armF: [-4, -4], legN: [0, 0], legF: [0, 0] };
const standFront: Pose = { torso: 180, armN: [12, 8], armF: [-12, -8], legN: [3, 2], legF: [-3, -2] };

/** High plank: hands under shoulders, body in one line. */
const plank: Pose = { torso: 115, armN: [0, 0], armF: [0, 0], legN: [-65, -65], legF: [-65, -65] };

/** On hands and knees. */
const allFours: Pose = {
  torso: 104,
  head: 0,
  armN: [0, 0],
  armF: [0, 0],
  legN: [2, -90],
  legF: [2, -90],
  footN: -90,
  footF: -90,
};

/** Lying face up, head to the left. */
const lyingBack: Pose = { torso: -90, armN: [-30, -30], armF: [-30, -30], legN: [90, 90], legF: [90, 90] };

const squat: Pose = { torso: 142, armN: [88, 88], armF: [88, 88], legN: [82, -28], legF: [82, -28] };

export const demos = {
  jog: {
    view: 'side',
    ms: 260,
    work: ['thighs', 'shins'],
    frames: [
      { torso: 174, armN: [-35, 75], armF: [40, 135], legN: [70, -10], legF: [-8, -14], lift: 3 },
      { torso: 174, armN: [40, 135], armF: [-35, 75], legN: [-8, -14], legF: [70, -10], lift: 3 },
    ],
  },
  highKnees: {
    view: 'side',
    ms: 200,
    work: ['thighs', 'shins'],
    frames: [
      { torso: 178, armN: [-40, 70], armF: [50, 150], legN: [100, 10], legF: [-4, -8], lift: 4 },
      { torso: 178, armN: [50, 150], armF: [-40, 70], legN: [-4, -8], legF: [100, 10], lift: 4 },
    ],
  },
  jumpingJacks: {
    view: 'front',
    ms: 300,
    hold: 40,
    anchor: 'pelvis',
    work: ['thighs', 'shins', 'upperArms'],
    frames: [standFront, { torso: 180, armN: [150, 168], armF: [-150, -168], legN: [22, 20], legF: [-22, -20] }],
  },
  mountainClimbers: {
    view: 'side',
    ms: 230,
    anchor: 'hands',
    feetAlongShin: true,
    work: ['thighs', 'torso'],
    frames: [
      { ...plank, legN: [38, -50] },
      { ...plank, legF: [38, -50] },
    ],
  },
  squatJump: {
    view: 'side',
    ms: 320,
    work: ['thighs', 'shins'],
    frames: [
      { ...stand, armN: [-30, -20], armF: [-30, -20] },
      { ...squat, armN: [-40, -30], armF: [-40, -30] },
      { torso: 178, armN: [150, 165], armF: [150, 165], legN: [0, -2], legF: [0, -2], footN: 40, footF: 40, lift: 26 },
    ],
  },
  burpee: {
    view: 'side',
    ms: 340,
    hold: [0, 0, 120, 0, 0],
    work: ['thighs', 'torso', 'upperArms'],
    frames: [
      stand,
      { torso: 120, armN: [12, 8], armF: [12, 8], legN: [95, -35], legF: [95, -35] },
      { ...plank, footN: 25, footF: 25 },
      { torso: 120, armN: [12, 8], armF: [12, 8], legN: [95, -35], legF: [95, -35] },
      { torso: 178, armN: [165, 172], armF: [165, 172], legN: [0, -2], legF: [0, -2], footN: 40, footF: 40, lift: 24 },
    ],
  },
  skaterHops: {
    view: 'front',
    ms: 300,
    hold: 80,
    anchor: 'none',
    work: ['thighs', 'shins'],
    frames: [
      { torso: 168, armN: [-40, -50], armF: [-60, -75], legN: [8, -6], legF: [32, 55], dx: 26 },
      { torso: 180, armN: [10, 8], armF: [-10, -8], legN: [4, 0], legF: [-4, 0], dx: 0, lift: 14 },
      { torso: 192, armN: [60, 75], armF: [40, 50], legN: [-32, -55], legF: [-8, 6], dx: -26 },
      { torso: 180, armN: [10, 8], armF: [-10, -8], legN: [4, 0], legF: [-4, 0], dx: 0, lift: 14 },
    ],
  },
  walk: {
    view: 'side',
    ms: 480,
    work: ['thighs', 'shins'],
    frames: [
      { torso: 178, armN: [-18, -10], armF: [18, 30], legN: [24, 8], legF: [-18, -30] },
      { torso: 178, armN: [18, 30], armF: [-18, -10], legN: [-18, -30], legF: [24, 8] },
    ],
  },

  deadBug: {
    view: 'side',
    ms: 650,
    hold: 180,
    anchor: 'pelvis',
    work: ['torso'],
    frames: [
      { ...lyingBack, armN: [180, 180], armF: [180, 180], legN: [180, 90], legF: [180, 90] },
      { ...lyingBack, armN: [262, 262], armF: [180, 180], legN: [180, 90], legF: [97, 97] },
      { ...lyingBack, armN: [180, 180], armF: [180, 180], legN: [180, 90], legF: [180, 90] },
      { ...lyingBack, armN: [180, 180], armF: [262, 262], legN: [97, 97], legF: [180, 90] },
    ],
  },
  forearmPlank: {
    view: 'side',
    ms: 700,
    hold: [500, 1800],
    anchor: 'hands',
    feetAlongShin: true,
    work: ['torso'],
    frames: [
      { torso: 100, armN: [0, 90], armF: [0, 90], legN: [-10, -90], legF: [-10, -90] },
      { torso: 103, armN: [0, 90], armF: [0, 90], legN: [-77, -77], legF: [-77, -77] },
    ],
  },
  sidePlank: {
    view: 'front',
    ms: 700,
    hold: [500, 1800],
    anchor: 'hands',
    work: ['torso'],
    frames: [
      { torso: 96, armN: [0, 90], armF: [180, 180], legN: [-84, -84], legF: [-84, -84] },
      { torso: 106, armN: [0, 90], armF: [180, 180], legN: [-74, -74], legF: [-74, -74] },
    ],
  },
  hollowHold: {
    view: 'side',
    ms: 700,
    hold: [500, 1800],
    anchor: 'pelvis',
    work: ['torso'],
    frames: [
      { ...lyingBack, armN: [-90, -90], armF: [-90, -90] },
      { torso: -102, spine: 4, head: 10, armN: [-110, -110], armF: [-110, -110], legN: [104, 104], legF: [104, 104] },
    ],
  },
  birdDog: {
    view: 'side',
    ms: 650,
    hold: 300,
    anchor: 'pelvis',
    work: ['torso', 'thighs'],
    frames: [
      allFours,
      { ...allFours, armN: [96, 96], legF: [-92, -92], footF: 0 },
      allFours,
      { ...allFours, armF: [96, 96], legN: [-92, -92], footN: 0 },
    ],
  },
  russianTwist: {
    view: 'side',
    ms: 450,
    hold: 80,
    anchor: 'pelvis',
    work: ['torso'],
    frames: [
      { torso: 205, armN: [25, 60], armF: [70, 110], legN: [128, 62], legF: [128, 62] },
      { torso: 205, armN: [70, 110], armF: [25, 60], legN: [128, 62], legF: [128, 62] },
    ],
  },

  squatHinge: {
    view: 'side',
    ms: 700,
    hold: 120,
    work: ['thighs', 'torso'],
    frames: [stand, squat, stand, { torso: 102, armN: [0, 0], armF: [0, 0], legN: [14, -8], legF: [14, -8] }],
  },
  backSquat: {
    view: 'side',
    ms: 900,
    hold: 180,
    props: [{ kind: 'barbell', at: 'shoulders' }],
    work: ['thighs'],
    frames: [
      { ...stand, armN: [-45, 165], armF: [-45, 165] },
      { torso: 138, armN: [-83, 127], armF: [-83, 127], legN: [84, -30], legF: [84, -30] },
    ],
  },
  romanianDeadlift: {
    view: 'side',
    ms: 1000,
    hold: 200,
    props: [{ kind: 'barbell', at: 'hands' }],
    work: ['thighs', 'torso'],
    frames: [
      { ...stand, armN: [0, 0], armF: [0, 0] },
      { torso: 100, armN: [0, 0], armF: [0, 0], legN: [16, -6], legF: [16, -6] },
    ],
  },
  walkingLunge: {
    view: 'side',
    ms: 700,
    hold: 120,
    work: ['thighs', 'shins'],
    frames: [
      stand,
      { torso: 180, armN: [0, 0], armF: [0, 0], legN: [80, 0], legF: [-16, -90], footF: 30 },
      stand,
      { torso: 180, armN: [0, 0], armF: [0, 0], legN: [-16, -90], legF: [80, 0], footN: 30 },
    ],
  },
  hipThrust: {
    view: 'side',
    ms: 800,
    hold: [120, 300],
    props: [
      { kind: 'bench', under: 'shoulders' },
      { kind: 'barbell', at: 'hips' },
    ],
    work: ['thighs', 'torso'],
    frames: [
      { torso: -120, head: 20, armN: [65, 95], armF: [65, 95], legN: [122, 20], legF: [122, 20] },
      { torso: -90, head: 10, armN: [80, 100], armF: [80, 100], legN: [90, 0], legF: [90, 0] },
    ],
  },
  calfRaise: {
    view: 'side',
    ms: 550,
    hold: 250,
    work: ['shins'],
    frames: [stand, { ...stand, footN: 35, footF: 35 }],
  },
  hamstringStretch: {
    view: 'side',
    ms: 900,
    hold: [400, 1800],
    work: ['thighs'],
    frames: [
      { torso: 180, armN: [0, 0], armF: [0, 0], legN: [22, 22], legF: [-14, -14], footN: 140 },
      { torso: 108, armN: [40, 40], armF: [40, 40], legN: [22, 22], legF: [-14, -14], footN: 140 },
    ],
  },

  catCow: {
    view: 'side',
    ms: 1000,
    hold: 300,
    anchor: 'pelvis',
    work: ['torso'],
    frames: [
      { ...allFours, spine: 12, head: -45 },
      { ...allFours, spine: -9, head: 30 },
    ],
  },
  worldsGreatest: {
    view: 'side',
    ms: 800,
    hold: [300, 1200],
    work: ['thighs', 'torso'],
    frames: [
      { torso: 125, armN: [8, 8], armF: [8, 8], legN: [78, -12], legF: [-62, -96], footF: -96 },
      { torso: 125, armN: [180, 180], armF: [8, 8], legN: [78, -12], legF: [-62, -96], footF: -96, head: 40 },
    ],
  },
  hip9090: {
    view: 'front',
    ms: 700,
    hold: 300,
    anchor: 'pelvis',
    work: ['thighs'],
    frames: [
      { torso: 184, armN: [35, 35], armF: [-35, -35], legN: [100, 10], legF: [55, 100] },
      { torso: 180, armN: [35, 35], armF: [-35, -35], legN: [160, 15], legF: [-160, -15] },
      { torso: 176, armN: [35, 35], armF: [-35, -35], legN: [-55, -100], legF: [-100, -10] },
      { torso: 180, armN: [35, 35], armF: [-35, -35], legN: [160, 15], legF: [-160, -15] },
    ],
  },
  threadNeedle: {
    view: 'side',
    ms: 900,
    hold: 400,
    anchor: 'pelvis',
    work: ['torso', 'upperArms'],
    frames: [
      { ...allFours, armN: [178, 178], head: 60 },
      { ...allFours, torso: 98, armN: [-75, -80], armF: [10, 8], head: -20 },
    ],
  },
  deepSquat: {
    view: 'side',
    ms: 900,
    hold: [400, 1800],
    work: ['thighs'],
    frames: [stand, { torso: 155, armN: [50, 170], armF: [50, 170], legN: [104, -38], legF: [104, -38] }],
  },
  childsPose: {
    view: 'side',
    ms: 1000,
    hold: [300, 1800],
    anchor: 'pelvis',
    work: ['torso'],
    frames: [
      allFours,
      { torso: 72, head: -30, armN: [94, 94], armF: [94, 94], legN: [58, -92], legF: [58, -92], footN: -92, footF: -92 },
    ],
  },

  bandPullApart: {
    view: 'front',
    ms: 650,
    hold: 200,
    anchor: 'pelvis',
    props: [{ kind: 'band' }],
    work: ['upperArms'],
    frames: [
      { ...standFront, armN: [-15, -170], armF: [15, 170] },
      { ...standFront, armN: [88, 92], armF: [-88, -92] },
    ],
  },
  pushUp: {
    view: 'side',
    ms: 700,
    hold: 120,
    anchor: 'hands',
    feetAlongShin: true,
    work: ['upperArms', 'torso'],
    frames: [plank, { torso: 100, armN: [-80, 0], armF: [-80, 0], legN: [-80, -80], legF: [-80, -80] }],
  },
  benchPress: {
    view: 'side',
    ms: 900,
    hold: 150,
    anchor: 'pelvis',
    props: [
      { kind: 'bench', under: 'torso' },
      { kind: 'barbell', at: 'hands' },
    ],
    work: ['upperArms', 'forearms'],
    frames: [
      { torso: -90, armN: [180, 180], armF: [180, 180], legN: [62, 0], legF: [62, 0] },
      { torso: -90, armN: [55, 182], armF: [55, 182], legN: [62, 0], legF: [62, 0] },
    ],
  },
  bentOverRow: {
    view: 'side',
    ms: 750,
    hold: 150,
    props: [{ kind: 'barbell', at: 'hands' }],
    work: ['upperArms', 'torso'],
    frames: [
      { torso: 112, armN: [0, 0], armF: [0, 0], legN: [16, -8], legF: [16, -8] },
      { torso: 112, armN: [-112, 4], armF: [-112, 4], legN: [16, -8], legF: [16, -8] },
    ],
  },
  overheadPress: {
    view: 'side',
    ms: 750,
    hold: 150,
    props: [{ kind: 'dumbbells' }],
    work: ['upperArms'],
    frames: [
      { ...stand, armN: [35, 172], armF: [35, 172] },
      { ...stand, armN: [178, 178], armF: [178, 178] },
    ],
  },
  pullUp: {
    view: 'side',
    ms: 850,
    hold: 150,
    ground: 'hands',
    anchor: 'hands',
    props: [{ kind: 'bar' }],
    work: ['upperArms', 'torso'],
    frames: [
      { torso: 180, armN: [178, 178], armF: [178, 178], legN: [8, -14], legF: [8, -14], footN: 60, footF: 60 },
      { torso: 186, armN: [25, 168], armF: [25, 168], legN: [14, -16], legF: [14, -16], footN: 60, footF: 60 },
    ],
  },
  bicepsCurl: {
    view: 'side',
    ms: 650,
    hold: 120,
    props: [{ kind: 'dumbbells' }],
    work: ['forearms', 'upperArms'],
    frames: [
      { ...stand, armN: [2, 6], armF: [2, 6] },
      { ...stand, armN: [6, 158], armF: [6, 158] },
    ],
  },
  tricepsExtension: {
    view: 'side',
    ms: 700,
    hold: 120,
    props: [{ kind: 'dumbbells' }],
    work: ['upperArms'],
    frames: [
      { ...stand, armN: [172, -15], armF: [172, -15] },
      { ...stand, armN: [174, -184], armF: [174, -184] },
    ],
  },
} satisfies Record<string, Demo>;

export type DemoKey = keyof typeof demos;
