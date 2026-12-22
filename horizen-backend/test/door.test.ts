import { eq } from 'drizzle-orm';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

import { devices, invoices, members, memberships } from '../src/db/schema.js';
import { randomToken, sha256 } from '../src/lib/crypto.js';
import { createMember } from '../src/services/members.js';
import { SAMPLE_ADMIN } from '../src/seed.js';
import { setup, type TestEnv } from './helpers.js';

let env: TestEnv;
let token: string;
let adminToken: string;
let samId: string;
const keys = { gateIn: `dev_${randomToken()}`, gateOut: `dev_${randomToken()}` };

beforeAll(async () => {
  env = await setup();
  token = await env.login();
  adminToken = await env.login(SAMPLE_ADMIN.email, SAMPLE_ADMIN.password);
  samId = (await env.call('GET', '/me', { token })).json.id;
  // Sea Point: one reader outside the gate (in), one inside (out).
  await env.ctx.db.insert(devices).values([
    { name: 'Sea Point gate, outside', keyHash: sha256(keys.gateIn), mode: 'in', club: 'sea-point' },
    { name: 'Sea Point gate, inside', keyHash: sha256(keys.gateOut), mode: 'out', club: 'sea-point' },
  ]);
});
afterAll(() => env.close());

const scan = (key: string, type: string, value: string) =>
  env.call('POST', '/devices/scan', { headers: { 'X-Device-Key': key }, body: { credential: { type, value } } });

describe('door access with fingerprints, faces and phones', () => {
  it('lets staff link a fingerprint and opens the gate with it, in and out', async () => {
    const add = await env.call('POST', `/staff/members/${samId}/credentials`, {
      token: adminToken,
      body: { type: 'fingerprint', externalId: 'reader-user-17', label: 'Right index' },
    });
    expect(add.status).toBe(201);

    const inRes = await scan(keys.gateIn, 'fingerprint', 'reader-user-17');
    expect(inRes.json).toMatchObject({ allowed: true, direction: 'in', member: { firstName: 'Sam' } });
    expect(inRes.json.visit.club).toBe('sea-point');

    // Scanning the outside reader again doesn't flip them out: entry readers only let people in.
    expect((await scan(keys.gateIn, 'fingerprint', 'reader-user-17')).json.direction).toBe('in');

    const outRes = await scan(keys.gateOut, 'fingerprint', 'reader-user-17');
    expect(outRes.json).toMatchObject({ allowed: true, direction: 'out' });
    expect(outRes.json.visit.checkedOutAt).toBeTruthy();
  });

  it('refuses a fingerprint the reader knows but nobody has linked', async () => {
    expect((await scan(keys.gateIn, 'fingerprint', 'reader-user-99')).json).toMatchObject({
      allowed: false,
      reason: 'unknown_credential',
    });
  });

  it('stops one reader ID being linked to two members', async () => {
    const other = await createMember(env.ctx, { firstName: 'Ava', lastName: 'Other', email: 'ava@example.com' });
    const res = await env.call('POST', `/staff/members/${other.id}/credentials`, {
      token: adminToken,
      body: { type: 'fingerprint', externalId: 'reader-user-17' },
    });
    expect(res.status).toBe(409);
  });

  it('gives each phone one door key and kills the old one when it is replaced', async () => {
    const first = (await env.call('POST', '/me/door-key', { token })).json.token;
    expect((await scan(keys.gateIn, 'phone', first)).json.allowed).toBe(true);
    await scan(keys.gateOut, 'phone', first);

    const second = (await env.call('POST', '/me/door-key', { token })).json.token;
    expect((await scan(keys.gateIn, 'phone', first)).json).toMatchObject({ allowed: false, reason: 'unknown_credential' });
    expect((await scan(keys.gateIn, 'phone', second)).json.allowed).toBe(true);
    await scan(keys.gateOut, 'phone', second);
  });

  it('says exactly why someone is refused, and always lets people out', async () => {
    await env.ctx.db.update(memberships).set({ frozen: true }).where(eq(memberships.memberId, samId));
    expect((await scan(keys.gateIn, 'fingerprint', 'reader-user-17')).json).toMatchObject({
      allowed: false,
      reason: 'membership_frozen',
    });
    expect((await scan(keys.gateOut, 'fingerprint', 'reader-user-17')).json.allowed).toBe(true);
    await env.ctx.db.update(memberships).set({ frozen: false }).where(eq(memberships.memberId, samId));

    const prospect = await createMember(env.ctx, { firstName: 'Lead', lastName: 'Only', email: 'lead@example.com' });
    await env.call('POST', `/staff/members/${prospect.id}/credentials`, {
      token: adminToken,
      body: { type: 'face', externalId: 'face-5' },
    });
    expect((await scan(keys.gateIn, 'face', 'face-5')).json).toMatchObject({ allowed: false, reason: 'no_membership' });
  });

  it('logs every door attempt for staff, and keeps it away from members', async () => {
    expect((await env.call('GET', '/staff/access-events', { token })).status).toBe(403);
    const res = await env.call('GET', '/staff/access-events?limit=100', { token: adminToken });
    expect(res.status).toBe(200);
    const refused = res.json.filter((e: { allowed: boolean }) => !e.allowed);
    expect(refused.map((e: { reason: string }) => e.reason)).toEqual(
      expect.arrayContaining(['unknown_credential', 'membership_frozen', 'no_membership']),
    );
    expect(res.json[0]).toMatchObject({ club: 'sea-point', device: expect.any(String) });
  });
});

describe('staff report', () => {
  it('counts members by real status, so new members never show up as prospects', async () => {
    // A festival-season visitor on a week pass.
    const visitor = await createMember(env.ctx, {
      firstName: 'Festival',
      lastName: 'Visitor',
      email: 'visitor@example.com',
      plan: { planId: 'week-pass', validUntil: '2026-09-28' },
    });
    await env.ctx.db.insert(invoices).values({
      number: 'INV-TEST-1',
      memberId: visitor.id,
      description: 'Week pass',
      amountCents: 10000,
      currency: 'ZAR',
      planId: 'week-pass',
      issuedAt: '2026-09-22',
      dueAt: '2026-09-22',
      status: 'paid',
      paidAt: env.clock.now,
    });
    const expired = await createMember(env.ctx, {
      firstName: 'Old',
      lastName: 'Member',
      email: 'old@example.com',
      plan: { planId: 'bundle-monthly', validUntil: '2026-08-01' },
    });
    expect(expired).toBeTruthy();

    const res = await env.call('GET', '/staff/report', { token: adminToken });
    expect(res.status).toBe(200);
    expect(res.json.members).toMatchObject({ active: 1, 'short-term': 1, expired: 1, prospect: 2 });
    expect(res.json.shortTermPassesSoldThisMonth).toBe(1);
    expect(res.json.visitsToday['sea-point']).toBeGreaterThan(0);
    expect((await env.call('GET', '/staff/report', { token })).status).toBe(403);

    const staffRows = await env.ctx.db.select().from(members).where(eq(members.role, 'admin'));
    expect(res.json.members.total).toBe((await env.ctx.db.select().from(members)).length - staffRows.length);
  });
});
