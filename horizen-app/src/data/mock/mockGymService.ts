import type {
  BookingFilter,
  ClassAttendee,
  ClassSession,
  FeedbackInput,
  GymService,
  Invoice,
  Member,
  Visit,
} from '../types';
import { addDays, startOfDay, toDateKey } from '../../utils/date';
import { intervalMonths } from '../../utils/money';
import {
  coaches,
  currency,
  currentPlanId,
  defaultCalorieGoal,
  paymentMethod,
  plans,
  progress,
  recommendedProgram,
  sampleMember,
  sampleMembership,
  seededBookings,
  seededInvoices,
  seededPastClasses,
  seededVisits,
  sampleClassmates,
  todayOverview,
  workouts,
} from './sampleData';
import { photoFor, timetable, type TimetableClass } from './timetable';

/** Small artificial delay so loading states are exercised during development. */
const delay = (ms = 250) => new Promise((resolve) => setTimeout(resolve, ms));

function sessionId(classId: string, date: Date) {
  return `${classId}_${toDateKey(date)}`;
}

function buildSession(t: TimetableClass, day: Date): ClassSession {
  const [h, m] = t.time.split(':').map(Number);
  const startsAt = new Date(day);
  startsAt.setHours(h, m, 0, 0);
  const tags = [t.club ?? null, t.durationMin ? `${t.durationMin} Min` : null, t.isNew ? 'New' : null].filter(
    (tag): tag is string => !!tag,
  );
  return {
    id: sessionId(t.id, day),
    name: t.name,
    startsAt: startsAt.toISOString(),
    durationMin: t.durationMin,
    tags,
    description: t.description,
    coach: t.coachId ? coaches[t.coachId] : undefined,
    club: t.club,
    photo: photoFor(t.name),
    isNew: t.isNew,
  };
}

function sessionFromId(id: string): ClassSession | null {
  const [classId, dateKey] = id.split('_');
  const t = timetable.find((c) => c.id === classId);
  if (!t || !dateKey) return null;
  const [y, mo, d] = dateKey.split('-').map(Number);
  const day = new Date(y, mo - 1, d);
  // The class only runs on its own weekday.
  if (Number.isNaN(day.getTime()) || day.getDay() !== t.weekday) return null;
  return buildSession(t, day);
}

/** Sessions of a timetable class over the next/previous `days` days, nearest first. */
function occurrences(classId: string, direction: 1 | -1, days = 14): ClassSession[] {
  const t = timetable.find((c) => c.id === classId);
  if (!t) return [];
  const today = startOfDay(new Date());
  const out: ClassSession[] = [];
  for (let i = 0; i <= days; i++) {
    const day = addDays(today, i * direction);
    if (day.getDay() === t.weekday) out.push(buildSession(t, day));
  }
  return out;
}

/** Id of the next session of a class that hasn't started yet. */
function nextSessionId(classId: string) {
  return occurrences(classId, 1).find((s) => new Date(s.startsAt).getTime() > Date.now())?.id;
}

/** Id of the most recent session of a class that has already started. */
function lastSessionId(classId: string) {
  return occurrences(classId, -1).find((s) => new Date(s.startsAt).getTime() < Date.now())?.id;
}

/** True until the class ends (or, while its length is unknown, until it starts). */
function notOverYet(s: ClassSession, now = Date.now()) {
  return new Date(s.startsAt).getTime() + (s.durationMin ?? 0) * 60_000 > now;
}

/** Small stable number from a string, so each class gets the same sample classmates every time. */
function hash(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

/**
 * Sample members booked into a class: between 4 and 13 of them, about half of whom
 * chose to show their name.
 */
function sampleAttendees(sessionId: string): { shown: ClassAttendee[]; hiddenCount: number } {
  const h = hash(sessionId);
  const count = 4 + (h % 10);
  const start = h % sampleClassmates.length;
  const people = Array.from({ length: count }, (_, i) => sampleClassmates[(start + i * 7) % sampleClassmates.length]);
  const shown = people.filter((_, i) => (h >> i) & 1);
  return {
    shown: shown.map((firstName, i) => ({ id: `${sessionId}-m${i}`, firstName })),
    hiddenCount: count - shown.length,
  };
}

function seedVisits(): Visit[] {
  const today = startOfDay(new Date());
  return seededVisits.map(([daysAgo, time, minutes], i) => {
    const [h, m] = time.split(':').map(Number);
    const start = addDays(today, -daysAgo);
    start.setHours(h, m, 0, 0);
    return {
      id: `v-${i + 1}`,
      checkedInAt: start.toISOString(),
      checkedOutAt: new Date(start.getTime() + minutes * 60_000).toISOString(),
      source: i % 2 ? 'device' : 'app',
    };
  });
}

function seedInvoices(): Invoice[] {
  const now = new Date();
  return seededInvoices.map(([id, description, monthsAgo, status]) => {
    const issued = new Date(now.getFullYear(), now.getMonth() - monthsAgo, 1);
    const due = new Date(issued.getFullYear(), issued.getMonth(), 7);
    const plan = plans.find((p) => p.id === currentPlanId)!;
    return {
      id,
      description,
      amount: plan.price,
      issuedAt: toDateKey(issued),
      dueAt: toDateKey(due),
      status: status === 'due' && due < now ? 'overdue' : status,
      paidAt: status === 'paid' ? new Date(due.getTime() - 86_400_000).toISOString() : undefined,
    };
  });
}

export function createMockGymService(): GymService {
  // In-memory state; resets whenever the app reloads.
  const booked = new Set<string>(seededBookings.map(nextSessionId).filter((id): id is string => !!id));
  const attended = seededPastClasses.map(lastSessionId).filter((id): id is string => !!id);
  // Saturdays (yyyy-mm-dd) the member has RSVP'd to the Trail Run Club for.
  const trailRunRsvps = new Set<string>();
  let calorieGoal = defaultCalorieGoal;
  // "Show me in class lists": off until the member switches it on.
  let showInClassLists = false;
  let member: Member | null = null;
  const visits = seedVisits();
  let openVisit: Visit | null = null;
  const invoices = seedInvoices();
  let planId = currentPlanId;
  // Checkout sessions created by startCheckout, settled when the result is read.
  const checkouts = new Map<string, () => void>();

  // Feedback sent this session (the real backend stores it for the admin website).
  const feedback: (FeedbackInput & { sentAt: string })[] = [];

  const byStart = (a: ClassSession, b: ClassSession) => a.startsAt.localeCompare(b.startsAt);

  return {
    async signIn(email, password) {
      await delay(500);
      if (!email.trim() || !password) throw new Error('Please enter your email and password.');
      member = { ...sampleMember, email: email.trim() };
      return member;
    },

    async register(details) {
      await delay(600);
      if (!details.firstName.trim() || !details.email.trim()) throw new Error('Please fill in your name and email.');
      if (details.password.length < 6) throw new Error('Your password needs at least 6 characters.');
      member = {
        ...sampleMember,
        firstName: details.firstName.trim(),
        lastName: details.lastName.trim(),
        email: details.email.trim(),
        level: 1,
      };
      return member;
    },

    async requestPasswordReset(email) {
      await delay(500);
      if (!/^\S+@\S+\.\S+$/.test(email.trim())) throw new Error('Please enter a valid email address.');
    },

    async sendFeedback(_memberId, input) {
      await delay(400);
      if (!input.message.trim()) throw new Error('Please write a message first.');
      feedback.push({ ...input, sentAt: new Date().toISOString() });
    },

    async signInWithGoogle() {
      await delay(500);
      member = sampleMember;
      return member;
    },

    async signInWithApple() {
      await delay(500);
      member = sampleMember;
      return member;
    },

    async signOut() {
      member = null;
    },

    async deleteAccount() {
      await delay(700);
      // The real backend removes personal details and closes the account.
      member = null;
      booked.clear();
      trailRunRsvps.clear();
      showInClassLists = false;
    },

    async restoreSession() {
      // Sample data doesn't persist sessions: every launch starts signed out.
      return null;
    },

    async getMembership() {
      await delay();
      return sampleMembership;
    },

    async getTodayOverview() {
      await delay();
      return todayOverview;
    },

    async getNextClass() {
      await delay();
      const now = Date.now();
      // The member's next booked class, or else the next class on the timetable.
      const nextBooked = [...booked]
        .map(sessionFromId)
        .filter((s): s is ClassSession => !!s && new Date(s.startsAt).getTime() > now)
        .sort(byStart)[0];
      if (nextBooked) return nextBooked;
      const today = startOfDay(new Date());
      for (let offset = 0; offset <= 7; offset++) {
        const day = addDays(today, offset);
        const next = timetable
          .filter((t) => t.weekday === day.getDay())
          .map((t) => buildSession(t, day))
          .sort(byStart)
          .find((s) => new Date(s.startsAt).getTime() > now);
        if (next) return next;
      }
      return null;
    },

    async getClassesForDay(date) {
      await delay(150);
      const day = startOfDay(date);
      return timetable
        .filter((t) => t.weekday === day.getDay())
        .map((t) => buildSession(t, day))
        .sort(byStart);
    },

    async getCoach(id) {
      await delay(100);
      return coaches[id] ?? null;
    },

    async getClassSession(id) {
      await delay(100);
      return sessionFromId(id);
    },

    async getBookings(_memberId, filter: BookingFilter) {
      await delay();
      if (filter === 'past') {
        return attended
          .map(sessionFromId)
          .filter((s): s is ClassSession => !!s)
          .sort((a, b) => byStart(b, a));
      }
      const now = Date.now();
      return [...booked]
        .map(sessionFromId)
        .filter((s): s is ClassSession => !!s && notOverYet(s, now))
        .sort(byStart);
    },

    async bookClass(_memberId, id) {
      await delay(300);
      if (!sessionFromId(id)) throw new Error('This class could not be found.');
      booked.add(id);
    },

    async getClassAttendees(id) {
      await delay(150);
      const { shown, hiddenCount } = sampleAttendees(id);
      const youBooked = booked.has(id);
      const you: ClassAttendee[] =
        youBooked && showInClassLists && member
          ? [{ id: member.id, firstName: member.firstName, avatar: member.avatar, isYou: true }]
          : [];
      return { shown: [...you, ...shown], bookedCount: shown.length + hiddenCount + (youBooked ? 1 : 0) };
    },

    async getShowInClassLists() {
      return showInClassLists;
    },

    async setShowInClassLists(_memberId, show) {
      await delay(200);
      showInClassLists = show;
    },

    async cancelBooking(_memberId, id) {
      await delay(300);
      booked.delete(id);
    },

    async getTrailRunRsvp(_memberId, date) {
      await delay(100);
      return trailRunRsvps.has(date);
    },

    async setTrailRunRsvp(_memberId, date, going) {
      await delay(300);
      if (going) trailRunRsvps.add(date);
      else trailRunRsvps.delete(date);
    },

    async getRecommendedProgram() {
      await delay();
      return recommendedProgram;
    },

    async getWorkouts() {
      await delay();
      return workouts;
    },

    async getProgress() {
      await delay();
      const todayIndex = (new Date().getDay() + 6) % 7;
      return { ...progress, todayIndex };
    },

    async getCalorieGoal() {
      return calorieGoal;
    },

    async setCalorieGoal(_memberId, kcal) {
      await delay(200);
      calorieGoal = Math.round(kcal);
      return calorieGoal;
    },

    async getCheckInStatus() {
      await delay(150);
      const monthStart = new Date(new Date().getFullYear(), new Date().getMonth(), 1).getTime();
      const all = openVisit ? [openVisit, ...visits] : visits;
      return {
        current: openVisit,
        visitsThisMonth: all.filter((v) => new Date(v.checkedInAt).getTime() >= monthStart).length,
      };
    },

    async checkIn() {
      await delay(400);
      if (sampleMembership.status !== 'active')
        throw new Error('Your membership has expired. Please renew to check in.');
      if (!openVisit) {
        openVisit = { id: `v-${Date.now()}`, checkedInAt: new Date().toISOString(), source: 'app' };
      }
      return openVisit;
    },

    async checkOut() {
      await delay(400);
      if (!openVisit) throw new Error('You are not checked in.');
      const closed = { ...openVisit, checkedOutAt: new Date().toISOString() };
      visits.unshift(closed);
      openVisit = null;
      return closed;
    },

    async getVisits(_memberId, limit = 10) {
      await delay();
      return visits.slice(0, limit);
    },

    async getBilling() {
      await delay();
      const plan = plans.find((p) => p.id === planId)!;
      const unpaid = invoices.filter((i) => i.status !== 'paid');
      const now = new Date();
      return {
        plan,
        nextPaymentAt: (() => {
          const months = intervalMonths(plan.interval);
          return months ? toDateKey(new Date(now.getFullYear(), now.getMonth() + months, 1)) : undefined;
        })(),
        balance: { amount: unpaid.reduce((sum, i) => sum + i.amount.amount, 0), currency },
        paymentMethod,
      };
    },

    async getPlans() {
      await delay();
      return plans;
    },

    async getInvoices() {
      await delay();
      return invoices;
    },

    async startCheckout(_memberId, request) {
      await delay(400);
      const id = `chk-${Date.now()}`;
      checkouts.set(id, () => {
        if (request.kind === 'invoice') {
          const inv = invoices.find((i) => i.id === request.invoiceId);
          if (inv) Object.assign(inv, { status: 'paid', paidAt: new Date().toISOString() });
        } else {
          planId = request.planId;
        }
      });
      // A real backend returns the payment provider's hosted checkout URL here.
      return { id, url: null };
    },

    async getCheckoutResult(_memberId, sessionId) {
      await delay(600);
      const settle = checkouts.get(sessionId);
      if (!settle) return 'failed';
      settle();
      checkouts.delete(sessionId);
      return 'paid';
    },
  };
}
