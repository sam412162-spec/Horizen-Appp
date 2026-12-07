import { notInArray, sql } from 'drizzle-orm';

import { plans } from '../db/schema.js';
import { realPlans } from '../plans.js';
import { bootstrap } from './bootstrap.js';

/**
 * Brings the plans table in line with src/plans.ts on an existing database:
 * adds or updates every plan in the list, and hides (active = false) any plan
 * not in it. Hidden plans are kept so existing memberships and invoices that
 * point at them still work. Safe to run more than once.
 */
const { ctx, close } = await bootstrap();
const currency = ctx.config.currency;
for (const p of realPlans) {
  await ctx.db
    .insert(plans)
    .values({ ...p, currency, active: true })
    .onConflictDoUpdate({
      target: plans.id,
      set: {
        name: p.name,
        description: p.description ?? null,
        category: p.category ?? 'membership',
        priceCents: p.priceCents,
        currency,
        interval: p.interval,
        term: p.term ?? null,
        perks: p.perks ?? [],
        sortOrder: p.sortOrder ?? 0,
        active: true,
      },
    });
}
const hidden = await ctx.db
  .update(plans)
  .set({ active: false })
  .where(
    notInArray(
      plans.id,
      realPlans.map((p) => p.id),
    ),
  )
  .returning({ id: plans.id });
const [{ n }] = await ctx.db.select({ n: sql<number>`count(*)::int` }).from(plans);
console.log(`Synced ${realPlans.length} plans (${n} in the table).`);
if (hidden.length) console.log(`Hidden from the app: ${hidden.map((h) => h.id).join(', ')}`);
await close();
