/** Muscle groups shown on the body map. */
export type Muscle =
  | 'chest'
  | 'shoulders'
  | 'biceps'
  | 'triceps'
  | 'forearms'
  | 'upperBack'
  | 'lats'
  | 'lowerBack'
  | 'abs'
  | 'obliques'
  | 'hipFlexors'
  | 'glutes'
  | 'quads'
  | 'hamstrings'
  | 'adductors'
  | 'calves'
  | 'heart';

export const muscleLabel: Record<Muscle, string> = {
  chest: 'Chest',
  shoulders: 'Shoulders',
  biceps: 'Biceps',
  triceps: 'Triceps',
  forearms: 'Forearms',
  upperBack: 'Upper back',
  lats: 'Lats',
  lowerBack: 'Lower back',
  abs: 'Abs',
  obliques: 'Obliques',
  hipFlexors: 'Hip flexors',
  glutes: 'Glutes',
  quads: 'Quads',
  hamstrings: 'Hamstrings',
  adductors: 'Inner thighs',
  calves: 'Calves',
  heart: 'Heart and lungs',
};
