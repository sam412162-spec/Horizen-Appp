import { and, eq, gte, isNull, sql } from 'drizzle-orm';

import type { Ctx } from '../context.js';
import { invoices, members, memberships, plans, visits } from '../db/schema.js';
import { dayRange } from '../lib/time.js';
import { type MemberStatus, statusOf, todayKey } from './members.js';

/**
 * The numbers staff need at a glance. Every count comes from real records
 * (memberships, paid invoices, door visits), so nothing depends on someone
 * remembering to change a label.
 */
export async function report(ctx: Ctx) {
  const today = todayKey(ctx);
  const [dayStart] = dayRange(today, ctx.config.timeZone);
  const [monthStart] = dayRange(`${today.slice(0, 7)}-01`, ctx.config.timeZone);

  const rows = await ctx.db
    .select({ member: members, membership: memberships, plan: plans })
    .from(members)
    .leftJoin(memberships, eq(memberships.memberId, members.id))
    .leftJoin(plans, eq(plans.id, memberships.planId))
    .where(eq(members.role, 'member'));

  const byStatus: Record<MemberStatus, number> = { prospect: 0, active: 0, 'short-term': 0, frozen: 0, expired: 0 };
  let joinedThisMonth = 0;
  for (const r of rows) {
    const status = statusOf(ctx, r.membership && r.plan ? { membership: r.membership, plan: r.plan } : null);
    byStatus[status]++;
    if (status !== 'prospect' && r.member.createdAt >= monthStart) joinedThisMonth++;
  }

  const [{ shortTermSold }] = await ctx.db
    .select({ shortTermSold: sql<number>`count(*)::int` })
    .from(invoices)
    .innerJoin(plans, eq(plans.id, invoices.planId))
    .where(and(eq(invoices.status, 'paid'), eq(plans.interval, 'once'), gte(invoices.paidAt, monthStart)));

  const perClub = async (where: ReturnType<typeof and>) => {
    const r = await ctx.db
      .select({ club: visits.club, n: sql<number>`count(*)::int` })
      .from(visits)
      .where(where)
      .groupBy(visits.club);
    return Object.fromEntries(r.map((x) => [x.club ?? 'unknown', x.n]));
  };

  return {
    date: today,
    members: { ...byStatus, total: rows.length, joinedThisMonth },
    shortTermPassesSoldThisMonth: shortTermSold,
    insideNow: await perClub(and(isNull(visits.checkedOutAt))),
    visitsToday: await perClub(and(gte(visits.checkedInAt, dayStart))),
  };
}
