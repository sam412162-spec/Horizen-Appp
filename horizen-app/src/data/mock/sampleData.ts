import type {
  Coach,
  Member,
  Membership,
  PaymentMethod,
  Plan,
  ProgressSummary,
  TodayOverview,
  Workout,
  WorkoutProgram,
} from '../types';

/**
 * Sample content that mirrors the Horizen v2 design. Everything here is
 * throw-away once the Horizen backend is connected.
 */

export const photos = {
  gym: require('../../../assets/images/gym.jpg'),
  coach: require('../../../assets/images/coach.jpg'),
};

/** Coach headshots. Add a coach's photo here, then set `photo` on them below. */
const coachPhotos = {
  jayde: require('../../../assets/images/coaches/jayde.jpg'),
  hayden: require('../../../assets/images/coaches/hayden.jpg'),
  devilliers: require('../../../assets/images/coaches/devilliers.jpg'),
  connor: require('../../../assets/images/coaches/connor.jpg'),
  maeve: require('../../../assets/images/coaches/maeve.jpg'),
  tavia: require('../../../assets/images/coaches/tavia.jpg'),
  demi: require('../../../assets/images/coaches/demi.jpg'),
  chad: require('../../../assets/images/coaches/chad.jpg'),
  ntsika: require('../../../assets/images/coaches/ntsika.jpg'),
  matthew: require('../../../assets/images/coaches/matthew.jpg'),
  kyra: require('../../../assets/images/coaches/kyra.jpg'),
  maria: require('../../../assets/images/coaches/maria.jpg'),
};

export const sampleMember: Member = {
  id: 'm-1001',
  firstName: 'Sam',
  lastName: 'Member',
  email: 'sam@example.com',
  memberNumber: 'HZ-004218',
  level: 8,
  avatar: photos.coach,
};

export const sampleMembership: Membership = {
  planName: 'Bundle Membership',
  status: process.env.EXPO_PUBLIC_MOCK_MEMBERSHIP === 'expired' ? 'expired' : 'active',
  validUntil: process.env.EXPO_PUBLIC_MOCK_MEMBERSHIP === 'expired' ? '2026-08-31' : '2027-08-31',
  checkInCode: 'HORIZEN:MEMBER:HZ-004218',
};

/** Horizen's coaches, by id. Set `coachId` on classes in timetable.ts. */
export const coaches: Record<string, Coach> = {
  matthew: {
    id: 'matthew',
    firstName: 'Matthew',
    fullName: 'Matthew Gordon',
    title: 'Personal trainer · Group-class instructor',
    photo: coachPhotos.matthew,
    roles: ['Personal trainer', 'Group-class instructor'],
    club: 'Sea Point',
    bio: 'Matthew believes that exercise shouldn’t feel intimidating, but should feel empowering.',
    highlights: [
      '4 years of group coaching and PT',
      'Specialises in hypertrophy, strength training, conditioning and general fitness',
      'High-energy sessions and classes',
      'Focuses on progressive and tailored training based on specific client needs',
    ],
  },
  connor: {
    id: 'connor',
    firstName: 'Connor',
    fullName: 'Connor Andrew',
    title: 'Personal trainer · Group-class instructor',
    photo: coachPhotos.connor,
    roles: ['Personal trainer', 'Group-class instructor'],
    club: 'Gardens',
  },
  ntsika: {
    id: 'ntsika',
    firstName: 'Ntsika',
    fullName: 'Ntsika Nqebe',
    title: 'Personal trainer · Group-class instructor',
    photo: coachPhotos.ntsika,
    roles: ['Personal trainer', 'Group-class instructor'],
    club: 'Sea Point',
    bio: 'Ntsika is dedicated to helping individuals move better, get stronger, and build long-lasting foundations for performance and everyday life.',
    highlights: [
      'Diploma in Sports & Exercise Science',
      'Certified in Sports Massage, Mobility, Speed & Agility, and Business Management',
      'Specialises in functional strength, proper movement patterns, and foundational training',
      'Focuses on improving real-life performance through strength, mobility, and form',
    ],
  },
  tavia: {
    id: 'tavia',
    firstName: 'Tavia',
    fullName: 'Tavia Quarmby',
    title: 'Group-class instructor',
    photo: coachPhotos.tavia,
    roles: ['Group-class instructor'],
    club: 'Gardens',
    bio: 'Tavia brings a science-informed approach to movement, drawing on an advanced background in neuroscience, physiology, and anatomy.',
    highlights: [
      'Specialises in mobility and movement',
      'Strong focus on movement quality, control, and body awareness',
      'Applies principles of neuroscience, physiology, and anatomy to movement',
      'Creates accessible classes designed to support individual needs and abilities',
    ],
  },
  jayde: {
    id: 'jayde',
    firstName: 'Jayde',
    fullName: 'Jayde Scagell',
    title: 'Personal trainer · Group-class instructor',
    photo: coachPhotos.jayde,
    roles: ['Personal trainer', 'Group-class instructor'],
    club: 'Gardens',
    bio: 'Jayde is a women’s strength coach specialising in strength training and athletic performance. She helps women get seriously strong, move with confidence and feel capable.',
    highlights: [
      '11+ years of coaching experience',
      '6+ years of strength training experience',
      'Specialises in women’s strength training & athletic performance',
      'Prioritises strength, mobility, confidence & longevity',
      'Powerful, supportive coaching that meets you where you are',
    ],
  },
  demi: {
    id: 'demi',
    firstName: 'Demi',
    fullName: 'Demi Bento',
    title: 'Personal trainer · Group-class instructor',
    photo: coachPhotos.demi,
    roles: ['Personal trainer', 'Group-class instructor'],
    club: 'Sea Point',
    bio: 'A personal trainer passionate about helping people build confidence, strength, and a stronger relationship with movement.',
    highlights: [
      'Specialises in pre- and post-natal training, mobility, strength & conditioning, and sport-specific training',
      'Focuses on tailored, goal-driven training that meets each client where they are',
      'Believes in the power of movement to transform both body and mind',
      'Dedicated to helping clients build confidence, develop strength, and push through their perceived limits',
      'Takes a holistic approach to training, with a strong focus on both physical and mental growth',
    ],
  },
  devilliers: {
    id: 'devilliers',
    firstName: 'De Villiers',
    fullName: 'De Villiers Visser',
    title: 'Personal trainer · Group-class instructor',
    photo: coachPhotos.devilliers,
    roles: ['Personal trainer', 'Group-class instructor'],
    club: 'Gardens',
    bio: 'Div is a qualified Personal Trainer and Strength & Conditioning Coach with a background in competitive sport and performance training. His coaching focuses on building strength.',
    highlights: ['Strength & Conditioning', 'Strength Endurance', 'Sport-Specific Performance', 'Athletic Development'],
  },
  gideon: { id: 'gideon', firstName: 'Gideon', fullName: 'Gideon Cohen', title: 'Coach' },
  maeve: {
    id: 'maeve',
    firstName: 'Maeve',
    fullName: 'Maeve O’Brien',
    title: 'Group-class instructor',
    photo: coachPhotos.maeve,
    roles: ['Group-class instructor'],
    club: 'Gardens',
  },
  hayden: {
    id: 'hayden',
    firstName: 'Hayden',
    fullName: 'Hayden Byrne',
    title: 'Personal trainer · Group-class instructor',
    photo: coachPhotos.hayden,
    roles: ['Personal trainer', 'Group-class instructor'],
    club: 'Gardens',
    bio: 'Hayden is a strength & conditioning coach who aims to help people train with purpose and improve performance and long-term health. Hayden takes an individualised approach to your training.',
    highlights: [
      'Combines evidence-based training and practical experience to build a programme that works for you',
      '10+ years of experience in competitive sport',
      'Specialises in strength & conditioning, injury rehabilitation, and general training',
    ],
  },
  maria: {
    id: 'maria',
    firstName: 'Maria',
    fullName: 'Maria Alyssa Jacobs',
    title: 'Personal trainer · Group-class instructor',
    photo: coachPhotos.maria,
    roles: ['Personal trainer', 'Group-class instructor'],
    club: 'Sea Point',
    bio: 'With a strong background in mobility and strength training, Maria is committed to helping individuals unlock their full physical potential.',
    highlights: [
      'Specialises in mobility and strength training',
      'Designs personalised programmes built around individual goals',
      'Motivational coaching style centred on progress, confidence, and “one more!”',
    ],
  },
  kyra: {
    id: 'kyra',
    firstName: 'Kyra',
    fullName: 'Kyra Janse van Rensburg',
    title: 'Personal trainer',
    photo: coachPhotos.kyra,
    roles: ['Personal trainer'],
    club: 'Sea Point',
    bio: 'Kyra is passionate about empowering individuals to achieve optimal wellness and strength.',
    highlights: [
      '4 years of experience in coaching and transformations',
      'Specializes in mindful movement and strength training',
      'Focuses on personalized, goal-driven approaches',
      'Believes in building confidence, resilience, and growth',
    ],
  },
  chad: {
    id: 'chad',
    firstName: 'Chad',
    fullName: 'Chad Hellestoe',
    title: 'Personal trainer · Group-class instructor',
    photo: coachPhotos.chad,
    roles: ['Personal trainer', 'Group-class instructor'],
    club: 'Sea Point',
    bio: 'With an honours degree in biochemistry and a decade of gym experience, Chad is dedicated to helping others reach their full potential through science-based training.',
    highlights: [
      'Qualified personal trainer with 10 years of experience',
      'Holds an honours degree in biochemistry',
      'Focuses on science-based training and progressive learning',
      'Passionate about helping clients lead healthier, fulfilling lifestyles',
    ],
  },
};

// The class timetable itself lives in timetable.ts.

/** Classes the sample member starts with booked: the next session of each (timetable ids). */
/** First names of sample members who might be booked into a class. */
export const sampleClassmates = [
  'Thandi',
  'Liam',
  'Aisha',
  'Pieter',
  'Zanele',
  'Josh',
  'Naledi',
  'Ruan',
  'Megan',
  'Sipho',
  'Chloe',
  'Yusuf',
  'Lerato',
  'Daniel',
  'Amahle',
  'Ethan',
  'Kayla',
  'Bongani',
  'Sarah',
  'Tariq',
];

export const seededBookings: string[] = ['wed-1800', 'sat-0915'];

/** Classes the sample member attended: the most recent past session of each (timetable ids). */
export const seededPastClasses: string[] = ['mon-0530', 'tue-0700', 'thu-0600'];

export const todayOverview: TodayOverview = {
  workoutsThisWeek: 5,
  caloriesToday: 1240,
  activeMinutesToday: 265,
};

export const recommendedProgram: WorkoutProgram = {
  id: 'upper-body-strength',
  title: 'Upper Body\nStrength',
  workoutCount: 6,
  photo: photos.gym,
};

export const workouts: Workout[] = [
  {
    id: 'w1',
    name: 'Full Body Burn',
    durationMin: 30,
    category: 'Cardio',
    intensityLabel: 'High Intensity',
    photo: photos.coach,
  },
  { id: 'w2', name: 'Core Crusher', durationMin: 20, category: 'Core', photo: photos.gym },
  { id: 'w3', name: 'Lower Body Power', durationMin: 35, category: 'Strength', photo: photos.gym },
  { id: 'w4', name: 'Morning Mobility', durationMin: 15, category: 'Mobility', photo: photos.coach },
];

export const progress: Omit<ProgressSummary, 'todayIndex'> = {
  weekCalories: [1240, 980, 1430, 760, 1650, 540, 890],
  workoutsDone: 5,
  workoutsTarget: 7,
  activeMinutes: 265,
  activeMinutesTarget: 360,
  monthTrend: [30, 38, 34, 46, 42, 55, 50, 62, 70, 82],
  monthChangePct: 12,
};

export const defaultCalorieGoal = 2000;

// ─── Billing ────────────────────────────────────────────────────────────────

/** ISO 4217 code for all sample amounts. Set EXPO_PUBLIC_CURRENCY to change it. */
export const currency = process.env.EXPO_PUBLIC_CURRENCY ?? 'ZAR';

/** Horizen's real price list (Choose Membership screen, December 2026). Amounts in cents. */
export const plans: Plan[] = [
  {
    id: 'annual-general-access',
    name: 'Annual General Access Membership',
    price: { amount: 1051000, currency },
    interval: 'year',
    category: 'membership',
    description: 'Save over R3800 on our most popular access membership.',
    perks: [
      'Anytime gym access during operating hours',
      '1 free group class per month (valued at R375)',
      '2 free PT sessions to get you started',
    ],
  },
  {
    id: 'general-access-monthly',
    name: 'General Access Membership - Sea Point',
    price: { amount: 119500, currency },
    interval: 'month',
    category: 'membership',
    description: 'Our most popular flexible membership.',
    perks: ['Anytime gym access during operating hours', '3-month minimum, then cancel any time'],
  },
  {
    id: 'annual-bundle',
    name: 'Annual Bundle Membership',
    price: { amount: 2217500, currency },
    interval: 'year',
    category: 'membership',
    description: 'Save over R7700 on our highest value premium membership.',
    perks: [
      'Unlimited strength and mobility classes',
      'Anytime gym floor access during operating hours',
      'Guided classes plus self-led training',
    ],
  },
  {
    id: 'annual-class',
    name: 'Annual Class Membership',
    price: { amount: 1644500, currency },
    interval: 'year',
    category: 'membership',
    description: 'Save over R6200 on our flagship class membership.',
    perks: ['Unlimited group classes all year', 'One simple annual payment with auto-renewal'],
  },
  {
    id: 'biannual-class',
    name: 'Bi-Annual Class Membership (6-months)',
    price: { amount: 923500, currency },
    interval: 'half-year',
    category: 'membership',
    description: 'Unlimited group classes for 6 months, paid upfront.',
    perks: [
      'Unlimited group classes',
      'Priority class access for high-demand classes',
      'One simple payment with auto-renewal',
    ],
  },
  {
    id: 'bundle-monthly',
    name: 'Bundle Membership',
    price: { amount: 249500, currency },
    interval: 'month',
    category: 'membership',
    description: 'Your all-access pass to unlimited classes and full gym access.',
    perks: [
      'Unlimited strength and mobility classes',
      'Anytime gym floor access during operating hours',
      'Guided classes plus self-led training',
    ],
  },
  {
    id: 'day-pass',
    name: 'Day Pass - Sea Point',
    price: { amount: 33500, currency },
    interval: 'once',
    category: 'membership',
    perks: ['One day of gym access'],
  },
  {
    id: 'holiday-pass',
    name: 'Holiday Pass - Sea Point',
    price: { amount: 177500, currency },
    interval: 'once',
    category: 'membership',
    description: 'A one-month, fully flexible option for visitors and locals.',
    perks: [
      '1 month from the date of sign-up',
      'Unlimited gym access during operating hours',
      'Group classes at additional cost',
      'No long-term commitment',
    ],
  },
  {
    id: 'week-pass',
    name: 'Week Pass - Sea Point',
    price: { amount: 97500, currency },
    interval: 'once',
    category: 'membership',
    perks: ['One week of gym access'],
  },
  {
    id: 'class-pack-10',
    name: '10 Class Pack - Sea Point',
    price: { amount: 286500, currency },
    interval: 'once',
    category: 'membership',
    description: 'Perfect for those who travel often or prefer not to be tied to monthly billing.',
    perks: ['10 sessions over 3 months', 'Any class: Strength, Mobility or RunStrong'],
  },
  {
    id: 'class-pack-20',
    name: '20 Class Pack - Sea Point',
    price: { amount: 521500, currency },
    interval: 'once',
    category: 'membership',
    description: 'Train consistently without the commitment of a monthly debit order.',
    perks: ['20 sessions over 3 months', 'Any class: Strength, Mobility or RunStrong', 'One payment'],
  },
  {
    id: 'class-pack-5',
    name: '5-Class Pack - Sea Point',
    price: { amount: 156500, currency },
    interval: 'once',
    category: 'membership',
    perks: ['5 class sessions'],
  },
  {
    id: 'biannual-general-access',
    name: 'Biannual General Access',
    price: { amount: 657000, currency },
    interval: 'half-year',
    category: 'membership',
    perks: [],
  },
  {
    id: 'class-drop-in',
    name: 'Class drop-ins - Sea Point',
    price: { amount: 37500, currency },
    interval: 'once',
    category: 'membership',
    perks: ['One group class'],
  },
  {
    id: 'quarterly-bundle',
    name: 'Quarterly Bundle',
    price: { amount: 658500, currency },
    interval: 'quarter',
    category: 'membership',
    description: 'Discounted bundle membership, billed quarterly.',
    perks: ['Unlimited gym visits for 3 months', 'Unlimited class bookings for 3 months'],
  },
  {
    id: 'quarterly-class',
    name: 'Quarterly Class Membership',
    price: { amount: 510000, currency },
    interval: 'quarter',
    category: 'membership',
    perks: [],
  },
  {
    id: 'week-class-pass',
    name: 'Week Class Pass - Sea Point',
    price: { amount: 103500, currency },
    interval: 'once',
    category: 'membership',
    perks: [],
  },
  {
    id: 'week-bundle-pass',
    name: 'Week Bundle Pass',
    price: { amount: 149500, currency },
    interval: 'once',
    category: 'membership',
    perks: [],
  },
  {
    id: 'week-bundle-pass-gardens',
    name: 'Week Bundle Pass - Gardens',
    price: { amount: 149500, currency },
    interval: 'once',
    category: 'membership',
    perks: [],
  },
  {
    id: 'class-pass-monthly',
    name: 'Class Pass Membership - Sea Point',
    price: { amount: 189500, currency },
    interval: 'month',
    category: 'membership',
    perks: [],
  },
  {
    id: 'pt-only-access',
    name: 'PT Only Access',
    price: { amount: 55000, currency },
    interval: 'month',
    category: 'personal-training',
    perks: [],
  },
];

export const currentPlanId = 'bundle-monthly';

export const paymentMethod: PaymentMethod = { type: 'card', label: 'Visa •••• 4242' };

/** Invoices as [id, description, monthsAgo, status]. The newest one is unpaid. */
export const seededInvoices: [string, string, number, 'paid' | 'due'][] = [
  ['inv-1003', 'Bundle Membership', 0, 'due'],
  ['inv-1002', 'Bundle Membership', 1, 'paid'],
  ['inv-1001', 'Bundle Membership', 2, 'paid'],
];

// ─── Visits ─────────────────────────────────────────────────────────────────

/** Past visits as [daysAgo, checkIn "HH:mm", minutes spent]. */
export const seededVisits: [number, string, number][] = [
  [1, '17:40', 72],
  [2, '06:05', 55],
  [4, '18:10', 64],
  [6, '07:20', 48],
];
