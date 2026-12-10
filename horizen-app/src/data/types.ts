import type { ImageSource } from 'expo-image';

/**
 * Domain types used by the UI. They're kept independent of any backend so the
 * data source (sample data today, the Horizen backend later) can be swapped in
 * `src/data/index.ts` without touching screens.
 */

/** A bundled image (`require(...)`) or a remote/local source, as accepted by expo-image. */
export type ImageRef = ImageSource | number;

export interface Member {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  memberNumber: string;
  level: number;
  avatar?: ImageRef;
}

export type MembershipStatus = 'active' | 'expired';

export interface Membership {
  planName: string;
  status: MembershipStatus;
  /** ISO date (yyyy-mm-dd) */
  validUntil: string;
  /** Value encoded in the check-in QR code (scanned at the front desk). */
  checkInCode: string;
}

export interface Coach {
  id: string;
  firstName: string;
  fullName: string;
  title: string;
  photo?: ImageRef;
  /** e.g. ["Personal trainer", "Group-class instructor"] */
  roles?: string[];
  /** Club they mostly coach at. */
  club?: string;
  bio?: string;
  /** Short points on the coach profile, e.g. "11+ years of coaching experience". */
  highlights?: string[];
}

/**
 * One scheduled class. Coach, length, level and description are optional: the
 * screens hide them until the gym provides them.
 */
export interface ClassSession {
  id: string;
  name: string;
  /** ISO timestamp */
  startsAt: string;
  durationMin?: number;
  /** Short label shown in lists, e.g. "All levels" or "Intense". */
  levelLabel?: string;
  /** Chips shown on the class detail screen, e.g. ["45 Min", "High Intensity", "All levels"]. */
  tags: string[];
  description?: string;
  coach?: Coach;
  photo: ImageRef;
  /** Which Horizen club it's at, e.g. "Sea Point" or "Gardens". */
  club?: string;
  /** Shows a "New" label on the class. */
  isNew?: boolean;
  spotsLeft?: number;
}

export interface TodayOverview {
  workoutsThisWeek: number;
  caloriesToday: number;
  activeMinutesToday: number;
}

export type WorkoutCategory = 'Strength' | 'Cardio' | 'Mobility' | 'Core';

export interface Workout {
  id: string;
  name: string;
  durationMin: number;
  category: WorkoutCategory;
  /** Secondary label, e.g. "High Intensity". Falls back to the category. */
  intensityLabel?: string;
  photo: ImageRef;
}

export interface WorkoutProgram {
  id: string;
  title: string;
  workoutCount: number;
  photo: ImageRef;
}

export interface ProgressSummary {
  /** Calories burned per day, Monday first (7 values). */
  weekCalories: number[];
  /** Index (0 = Monday) of today within `weekCalories`. */
  todayIndex: number;
  workoutsDone: number;
  workoutsTarget: number;
  activeMinutes: number;
  activeMinutesTarget: number;
  /** Relative activity over recent weeks, 0–100 (oldest first). */
  monthTrend: number[];
  monthChangePct: number;
}

export type BookingFilter = 'upcoming' | 'past';

// ─── Check-in ────────────────────────────────────────────────────────────────

/** How a visit was recorded: self check-in in the app, or the door device later. */
export type CheckInSource = 'app' | 'device' | 'staff';

export interface Visit {
  id: string;
  /** ISO timestamp */
  checkedInAt: string;
  /** ISO timestamp; missing while the member is still in the gym. */
  checkedOutAt?: string;
  source: CheckInSource;
}

export interface CheckInStatus {
  /** The open visit, if the member is currently checked in. */
  current: Visit | null;
  visitsThisMonth: number;
}

// ─── Billing ────────────────────────────────────────────────────────────────

/** Amounts are in the smallest currency unit (cents) to avoid rounding errors. */
export interface Money {
  amount: number;
  currency: string;
}

/** How often a plan is paid. 'once' is a single payment (passes and class packs). */
export type PlanInterval = 'month' | 'quarter' | 'half-year' | 'year' | 'once';

/** Groups on the Plans screen, in the gym's own order. */
export type PlanCategory = 'membership' | 'personal-training';

export interface Plan {
  id: string;
  name: string;
  price: Money;
  interval: PlanInterval;
  category: PlanCategory;
  /** Short intro shown under the price. */
  description?: string;
  perks: string[];
}

export type InvoiceStatus = 'paid' | 'due' | 'overdue' | 'failed';

export interface Invoice {
  id: string;
  description: string;
  amount: Money;
  /** ISO date */
  issuedAt: string;
  /** ISO date */
  dueAt: string;
  status: InvoiceStatus;
  /** ISO timestamp */
  paidAt?: string;
}

export interface PaymentMethod {
  type: 'card' | 'debit_order';
  /** e.g. "Visa •••• 4242" or "Debit order • FNB •••• 1234" */
  label: string;
}

export interface Billing {
  plan: Plan;
  /** ISO date of the next scheduled charge. */
  nextPaymentAt?: string;
  /** Total of unpaid invoices. */
  balance: Money;
  paymentMethod?: PaymentMethod;
}

/**
 * A payment is started by the backend, which returns the payment provider's
 * hosted checkout page. Card details never touch the app or our servers.
 */
export type CheckoutRequest = ({ kind: 'invoice'; invoiceId: string } | { kind: 'plan'; planId: string }) & {
  /** Deep link the payment page returns to (set by usePayment). */
  returnUrl?: string;
};

export interface CheckoutSession {
  id: string;
  /** Hosted checkout URL to open in the browser. `null` = settled immediately (sample data). */
  url: string | null;
}

export type PaymentResult = 'paid' | 'pending' | 'cancelled' | 'failed';

export interface NewMemberDetails {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
}

export type FeedbackTopic = 'bug' | 'idea' | 'class' | 'other';

export interface FeedbackInput {
  topic: FeedbackTopic;
  message: string;
  /** Lets the gym reply. */
  contactOk: boolean;
}

/** A member booked into a class who chose to show their name in class lists. */
export interface ClassAttendee {
  id: string;
  firstName: string;
  avatar?: ImageRef;
  /** The signed-in member. */
  isYou?: boolean;
}

/**
 * Who's going to a class. Only members who switched on "Show me in class lists"
 * are named; members who keep it private are left out, and nobody is told who.
 */
export interface ClassAttendees {
  shown: ClassAttendee[];
  /** Everyone booked, shown or not, so the class's size is known. */
  bookedCount: number;
}

export interface GymService {
  // Auth
  signIn(email: string, password: string): Promise<Member>;
  /** Create an account; resolves signed in. */
  register(details: NewMemberDetails): Promise<Member>;
  /** Email a password-reset link. Resolves the same whether or not the email has an account. */
  requestPasswordReset(email: string): Promise<void>;
  signInWithGoogle(): Promise<Member>;
  /** Sign in with Apple. Apple requires it on iOS whenever another social sign-in is offered. */
  signInWithApple(): Promise<Member>;
  signOut(): Promise<void>;
  /**
   * Close the member's account (Apple requires this in the app). The backend removes their
   * personal details and marks the account closed rather than erasing the record, so
   * payment history the gym must keep stays intact. Future payments are cancelled.
   */
  deleteAccount(memberId: string): Promise<void>;
  /** Restore a saved session on app start. Resolves null when signed out. */
  restoreSession(): Promise<Member | null>;

  // Membership & check-in
  getMembership(memberId: string): Promise<Membership>;

  // Home
  getTodayOverview(memberId: string): Promise<TodayOverview>;
  getNextClass(memberId: string): Promise<ClassSession | null>;

  // Classes
  getClassesForDay(date: Date): Promise<ClassSession[]>;
  getClassSession(sessionId: string): Promise<ClassSession | null>;
  getCoach(coachId: string): Promise<Coach | null>;
  getBookings(memberId: string, filter: BookingFilter): Promise<ClassSession[]>;
  bookClass(memberId: string, sessionId: string): Promise<void>;
  /** Members going to a class who chose to be shown (see ClassAttendees). */
  getClassAttendees(sessionId: string): Promise<ClassAttendees>;
  /** Whether the member's first name shows in class lists. Off until they switch it on. */
  getShowInClassLists(memberId: string): Promise<boolean>;
  setShowInClassLists(memberId: string, show: boolean): Promise<void>;
  cancelBooking(memberId: string, sessionId: string): Promise<void>;

  // Trail Run Club (Saturdays). `date` is the Saturday's yyyy-mm-dd.
  getTrailRunRsvp(memberId: string, date: string): Promise<boolean>;
  setTrailRunRsvp(memberId: string, date: string, going: boolean): Promise<void>;

  // Workouts
  getRecommendedProgram(memberId: string): Promise<WorkoutProgram>;
  getWorkouts(): Promise<Workout[]>;

  // Progress
  getProgress(memberId: string): Promise<ProgressSummary>;
  getCalorieGoal(memberId: string): Promise<number>;
  setCalorieGoal(memberId: string, kcal: number): Promise<number>;

  // Self check-in / check-out
  getCheckInStatus(memberId: string): Promise<CheckInStatus>;
  checkIn(memberId: string): Promise<Visit>;
  checkOut(memberId: string): Promise<Visit>;
  getVisits(memberId: string, limit?: number): Promise<Visit[]>;

  // Billing & payments
  getBilling(memberId: string): Promise<Billing>;
  getPlans(): Promise<Plan[]>;
  getInvoices(memberId: string): Promise<Invoice[]>;
  startCheckout(memberId: string, request: CheckoutRequest): Promise<CheckoutSession>;
  /** Ask the backend for the outcome after the checkout page closes. */
  getCheckoutResult(memberId: string, sessionId: string): Promise<PaymentResult>;

  // Feedback (read by staff on the admin website)
  sendFeedback(memberId: string, input: FeedbackInput): Promise<void>;
}
