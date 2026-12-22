import { and, desc, eq, gte, isNull, lt, sql } from 'drizzle-orm';

import type { Ctx } from '../context.js';
import { accessEvents, credentials, devices, members, visits } from '../db/schema.js';
import { randomToken, sha256 } from '../lib/crypto.js';
import { ApiError } from '../lib/errors.js';
import { dayRange } from '../lib/time.js';
import { getMembershipRow, mediaUrl, requireActiveMembership, statusOf, todayKey } from './members.js';

type VisitRow = typeof visits.$inferSelect;
type Source = VisitRow['source'];
type Club = NonNullable<VisitRow['club']>;
export type CredentialType = (typeof credentials.$inferSelect)['type'];

/** Visits left open longer than this are closed automatically. */
export const STALE_VISIT_HOURS = 12;
/** …and recorded as lasting this long, since we don't know when they really left. */
export const ASSUMED_VISIT_MINUTES = 90;

export function visitDto(v: VisitRow) {
  return {
    id: v.id,
    checkedInAt: v.checkedInAt.toISOString(),
    checkedOutAt: v.checkedOutAt?.toISOString(),
    source: v.source,
    club: v.club ?? undefined,
  };
}

/** Job (also run before reads): close visits members forgot to check out of. */
export async function closeStaleVisits(ctx: Ctx, memberId?: string) {
  const cutoff = new Date(ctx.now().getTime() - STALE_VISIT_HOURS * 3_600_000);
  await ctx.db
    .update(visits)
    .set({
      checkedOutAt: sql`${visits.checkedInAt} + (${ASSUMED_VISIT_MINUTES} * interval '1 minute')`,
      autoClosed: true,
    })
    .where(
      and(isNull(visits.checkedOutAt), lt(visits.checkedInAt, cutoff), memberId ? eq(visits.memberId, memberId) : undefined),
    );
}

async function openVisit(ctx: Ctx, memberId: string) {
  const [v] = await ctx.db
    .select()
    .from(visits)
    .where(and(eq(visits.memberId, memberId), isNull(visits.checkedOutAt)));
  return v ?? null;
}

export async function checkInStatus(ctx: Ctx, memberId: string) {
  await closeStaleVisits(ctx, memberId);
  const current = await openVisit(ctx, memberId);
  const monthStart = dayRange(`${todayKey(ctx).slice(0, 7)}-01`, ctx.config.timeZone)[0];
  const [{ n }] = await ctx.db
    .select({ n: sql<number>`count(*)::int` })
    .from(visits)
    .where(and(eq(visits.memberId, memberId), gte(visits.checkedInAt, monthStart)));
  return { current: current ? visitDto(current) : null, visitsThisMonth: n };
}

export async function checkIn(ctx: Ctx, memberId: string, source: Source, club?: Club | null) {
  await requireActiveMembership(ctx, memberId, 'check in');
  await closeStaleVisits(ctx, memberId);
  const existing = await openVisit(ctx, memberId);
  if (existing) return existing;
  const [v] = await ctx.db
    .insert(visits)
    .values({ memberId, checkedInAt: ctx.now(), source, club: club ?? null })
    .onConflictDoNothing() // the partial unique index guards against double taps
    .returning();
  return v ?? (await openVisit(ctx, memberId))!;
}

export async function checkOut(ctx: Ctx, memberId: string) {
  await closeStaleVisits(ctx, memberId);
  const existing = await openVisit(ctx, memberId);
  if (!existing) throw new ApiError(409, 'not_checked_in', 'You are not checked in.');
  const [v] = await ctx.db
    .update(visits)
    .set({ checkedOutAt: ctx.now() })
    .where(eq(visits.id, existing.id))
    .returning();
  return v;
}

export async function recentVisits(ctx: Ctx, memberId: string, limit: number) {
  await closeStaleVisits(ctx, memberId);
  const rows = await ctx.db
    .select()
    .from(visits)
    .where(and(eq(visits.memberId, memberId), sql`${visits.checkedOutAt} is not null`))
    .orderBy(desc(visits.checkedInAt))
    .limit(Math.min(Math.max(limit, 1), 50));
  return rows.map(visitDto);
}

// ─── Door access ────────────────────────────────────────────────────────────

/** Find who a credential belongs to. QR codes live on the member; everything else in `credentials`. */
async function memberForCredential(ctx: Ctx, type: CredentialType, value: string) {
  if (type === 'qr') {
    const [m] = await ctx.db.select().from(members).where(eq(members.checkInCode, value));
    return m ?? null;
  }
  const [row] = await ctx.db
    .select({ member: members })
    .from(credentials)
    .innerJoin(members, eq(members.id, credentials.memberId))
    .where(and(eq(credentials.type, type), eq(credentials.externalId, value), eq(credentials.active, true)));
  return row?.member ?? null;
}

const DENIED_REASON = {
  prospect: 'no_membership',
  frozen: 'membership_frozen',
  expired: 'membership_expired',
} as const;

/**
 * A door reader (QR scanner, phone tap, fingerprint or face terminal) asks
 * whether to let someone through. Entering needs a paid-up membership; leaving
 * never blocks. Every attempt is logged in access_events, allowed or not.
 */
export async function deviceScan(
  ctx: Ctx,
  deviceKey: string,
  scan: { type: CredentialType; value: string },
  direction?: 'in' | 'out',
) {
  const [device] = await ctx.db
    .select()
    .from(devices)
    .where(and(eq(devices.keyHash, sha256(deviceKey)), eq(devices.active, true)));
  if (!device) throw new ApiError(401, 'invalid_device', 'Unknown device.');
  await ctx.db.update(devices).set({ lastSeenAt: ctx.now() }).where(eq(devices.id, device.id));

  const log = (memberId: string | null, dir: 'in' | 'out' | null, allowed: boolean, reason: string | null) =>
    ctx.db.insert(accessEvents).values({
      deviceId: device.id,
      memberId,
      club: device.club,
      credentialType: scan.type,
      direction: dir,
      allowed,
      reason,
      at: ctx.now(),
    });

  const member = await memberForCredential(ctx, scan.type, scan.value);
  if (!member) {
    await log(null, direction ?? null, false, 'unknown_credential');
    return { allowed: false, reason: 'unknown_credential', member: null, visit: null };
  }

  await closeStaleVisits(ctx, member.id);
  const open = await openVisit(ctx, member.id);
  const dir = direction ?? (device.mode === 'toggle' ? (open ? 'out' : 'in') : device.mode);
  const who = { firstName: member.firstName, photo: mediaUrl(ctx, member.avatarUrl) };

  if (dir === 'out') {
    const visit = open ? await checkOut(ctx, member.id) : null;
    await log(member.id, 'out', true, null);
    return { allowed: true, direction: 'out', member: who, visit: visit ? visitDto(visit) : null };
  }
  const status = statusOf(ctx, await getMembershipRow(ctx, member.id));
  if (status === 'prospect' || status === 'frozen' || status === 'expired') {
    const reason = DENIED_REASON[status];
    await log(member.id, 'in', false, reason);
    return { allowed: false, reason, direction: 'in', member: who, visit: null };
  }
  const visit = await checkIn(ctx, member.id, 'device', device.club);
  await log(member.id, 'in', true, null);
  return { allowed: true, direction: 'in', member: who, visit: visitDto(visit) };
}

/** Recent door attempts, newest first, for the staff screen. */
export async function recentAccessEvents(ctx: Ctx, limit: number) {
  const rows = await ctx.db
    .select({ e: accessEvents, firstName: members.firstName, lastName: members.lastName, device: devices.name })
    .from(accessEvents)
    .leftJoin(members, eq(members.id, accessEvents.memberId))
    .leftJoin(devices, eq(devices.id, accessEvents.deviceId))
    .orderBy(desc(accessEvents.at))
    .limit(Math.min(Math.max(limit, 1), 200));
  return rows.map(({ e, firstName, lastName, device }) => ({
    at: e.at.toISOString(),
    device: device ?? undefined,
    club: e.club ?? undefined,
    member: firstName ? `${firstName} ${lastName}` : undefined,
    credential: e.credentialType,
    direction: e.direction ?? undefined,
    allowed: e.allowed,
    reason: e.reason ?? undefined,
  }));
}

// ─── Credentials ────────────────────────────────────────────────────────────

/** Staff link a fingerprint, face or card to a member, using the ID the reader gave them. */
export async function addCredential(
  ctx: Ctx,
  memberId: string,
  input: { type: Exclude<CredentialType, 'qr'>; externalId: string; label?: string },
) {
  const [m] = await ctx.db.select({ id: members.id }).from(members).where(eq(members.id, memberId));
  if (!m) throw new ApiError(404, 'not_found', 'Member not found.');
  const [taken] = await ctx.db
    .select()
    .from(credentials)
    .where(and(eq(credentials.type, input.type), eq(credentials.externalId, input.externalId)));
  if (taken && taken.memberId !== memberId) {
    throw new ApiError(409, 'credential_in_use', 'That reader ID already belongs to another member.');
  }
  if (taken) {
    const [row] = await ctx.db
      .update(credentials)
      .set({ active: true, label: input.label ?? taken.label })
      .where(eq(credentials.id, taken.id))
      .returning();
    return row;
  }
  const [row] = await ctx.db.insert(credentials).values({ memberId, ...input }).returning();
  return row;
}

export async function removeCredential(ctx: Ctx, memberId: string, credentialId: string) {
  await ctx.db
    .update(credentials)
    .set({ active: false })
    .where(and(eq(credentials.id, credentialId), eq(credentials.memberId, memberId)));
}

export async function listCredentials(ctx: Ctx, memberId: string) {
  const rows = await ctx.db
    .select()
    .from(credentials)
    .where(and(eq(credentials.memberId, memberId), eq(credentials.active, true)));
  return rows.map((c) => ({ id: c.id, type: c.type, label: c.label ?? undefined, createdAt: c.createdAt.toISOString() }));
}

/**
 * The secret a member's phone sends when tapped on a reader. Asking again
 * replaces it, so a lost or replaced phone stops working at the door.
 */
export async function rotatePhoneKey(ctx: Ctx, memberId: string) {
  await ctx.db
    .update(credentials)
    .set({ active: false })
    .where(and(eq(credentials.memberId, memberId), eq(credentials.type, 'phone')));
  const token = `HZP.${randomToken(24)}`;
  await ctx.db.insert(credentials).values({ memberId, type: 'phone', externalId: token, label: 'Phone' });
  return { token };
}
