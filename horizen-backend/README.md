# Horizen Gym backend

This is the server behind the Horizen member app, replacing GymMaster. It holds the gym's members, memberships, classes, bookings, check-ins, and **Paystack** card payments with automatic monthly renewals.

- **Stack:** Node 20+, TypeScript, [Hono](https://hono.dev), [Drizzle ORM](https://orm.drizzle.team), Postgres, Zod
- **API contract:** [`../horizen-app/docs/API.md`](../horizen-app/docs/API.md). The app's client for it is `horizen-app/src/data/api/apiGymService.ts`.
- **Tests:** 24 automated tests, using an in-memory Postgres (PGlite) and a fake Paystack

## Run it locally (no database install needed)

```bash
cd horizen-backend
npm install
npm run db:seed     # creates the database in .data/ and adds sample data
npm run dev         # http://localhost:3000
```

In development the database is **PGlite**, which is real Postgres running inside Node and stored in `.data/pglite`. Delete that folder to start fresh.

The seed prints two logins:

| Who | Email | Password |
| --- | --- | --- |
| Member | `sam@example.com` | `horizen123` |
| Admin (for the admin panel, later) | `admin@horizengym.co.za` | `change-me-now` |

### Point the app at it

In `horizen-app/.env`:

```
EXPO_PUBLIC_DATA_SOURCE=api
EXPO_PUBLIC_API_URL=http://<your computer's LAN IP>:3000
```

Then run `npx expo start -c` (the `-c` matters, because Expo caches these values). Use your computer's LAN IP rather than `localhost`, because the phone has to be able to reach it.

## Tests

```bash
npm test          # vitest: auth, classes, check-in, door access, staff report, checkout, webhooks, renewals
npm run typecheck
```

## How the pieces work

### Check-in
- Members check in and out in the app (`POST /me/check-in`, `/me/check-out`). A member can have at most one open visit, and the database enforces it.
- Visits left open for 12 hours are closed automatically and recorded as 90 minutes.
- **Door readers:** register each reader with `npm run device:create -- "<name>" <in|out|toggle> <sea-point|gardens>`, which prints a device key once. For a gate, use two readers: one outside set to `in`, one inside set to `out`. Each scan goes to `POST /devices/scan` with the header `X-Device-Key` and a body of either `{ "code": "<QR code>" }` or `{ "credential": { "type": "phone" | "fingerprint" | "face" | "card", "value": "<id>" } }`. The response says whether to open; going in needs a paid-up membership, going out is never blocked. A refusal gives the reason: `unknown_credential`, `no_membership`, `membership_frozen` or `membership_expired`.
- **Fingerprints and faces:** the reader keeps the fingerprint or face itself. Staff enrol the member on the reader, then link the reader's user number to the member with `POST /staff/members/:id/credentials` (`{ type, externalId, label }`). The backend never stores biometric data, only that number. One number can't belong to two members.
- **Phone tap:** `POST /me/door-key` gives the app a door key for tapping on a reader. Asking again replaces it, so a lost phone stops working.
- **Every door attempt is logged** (allowed or refused, which reader, which club): `GET /staff/access-events`.
- **Staff report:** `GET /staff/report` counts members by status (`prospect`, `active`, `short-term`, `frozen`, `expired`), short-term passes sold this month, who is inside now and visits today, per club. Status is always worked out from the membership itself, never set by hand, so a new paying member can't be counted as a prospect. Staff routes need a staff or admin login.

### Payments (Paystack)
1. The app asks for a checkout (`POST /me/checkout`), and the server creates a Paystack transaction and returns Paystack's hosted payment page.
2. The member pays on Paystack's page. Card details never touch the app or this server.
3. Paystack calls **`/webhooks/paystack`**. The server checks the signature and then settles the payment: the invoice is marked paid, the membership is extended, and the card is saved for renewals.
4. The app asks `GET /me/checkout/:id`. If the webhook hasn't arrived yet, the server asks Paystack directly.

Settling is **idempotent**. A replayed webhook, the app's status check, or the billing job can all hit the same payment, and it's only applied once. A payment whose amount doesn't match is rejected.

### Membership plans and prices
Horizen's real price list (21 plans) lives in [`src/plans.ts`](src/plans.ts), in the same order as the gym's Choose Membership screen. Plans are billed monthly, quarterly (`quarter`), every 6 months (`half-year`), yearly, or once-off (`once`: day/week passes, the Holiday Pass and class packs). A once-off plan lasts its `term` (a day, a week, a month or 3 months) and is never renewed.

- New database: `npm run db:seed` loads the list.
- Existing database: after changing prices in `src/plans.ts`, run `npm run db:sync-plans`. It adds or updates every plan and hides plans no longer on the list. Hidden plans are kept, so members still on them aren't affected.
- Keep `horizen-app/src/data/mock/sampleData.ts` in step: the app's test version uses that copy.

### Automatic renewals (billing job)
- 3 days before a membership ends, a renewal invoice is created.
- On the due date, the saved card is charged (Paystack `charge_authorization`).
- If the charge is declined, the invoice is marked failed and the member sees "Pay now" in the app. Automatic retries happen at most 3 times, 72 hours apart.
- An unpaid membership lapses on its own when `validUntil` passes, and check-in and booking are then blocked.

**Plan changes** take effect immediately. The new period is added after any time the member has already paid for, so there's no proration yet; tell me if you want a different rule.

### Background jobs
With `RUN_JOBS=true` (the default), the server runs these every hour:
- generating class sessions from the weekly timetable, 14 days ahead
- closing forgotten visits
- billing

If your host has cron and you run more than one server, set `RUN_JOBS=false` and schedule `npm run jobs:run` instead.

### Progress numbers
There's no wearable data yet, so progress is **estimated from gym visits**: time in the gym counts as active minutes, at 7 kcal per minute. Replace `estimateCalories` in `src/services/progress.ts` when real data is available.

## Going live

1. **Postgres:** any managed Postgres works (Render, Railway, Supabase, Neon, AWS, and so on). Set `DATABASE_URL`. Migrations run automatically on start.
2. **Deploy:** use the `Dockerfile`, or `npm ci && npm run build && npm start`. `docker compose up --build` runs the API and Postgres together locally.
3. **Environment:** copy `.env.example`. At minimum set `PUBLIC_URL` (HTTPS), `DATABASE_URL` and `PAYSTACK_SECRET_KEY`.
4. **Paystack dashboard:**
   - Set the webhook URL to `https://<your-api>/webhooks/paystack`.
   - Test with `sk_test_…` keys before switching to live keys.
5. **First data:** `node dist/scripts/seed.js` loads the sample timetable. Change the admin password, or skip the seed and add the real plans and timetable.

### Things to confirm with Paystack
- **Debit orders:** this build handles **cards**, including automatic monthly card charges. Ask Paystack whether debit orders are available for South African merchants on your account. The database already has a `debit_order` payment-method type ready.
- The live Paystack API couldn't be reached from the environment this was built in. The integration follows Paystack's documented API and is covered by tests against a fake Paystack. Run one real test-mode payment before launch.

## Still to build
- **Web admin panel:** managing members, plans, the timetable, check-ins and payments. The `admin`/`staff` roles already exist.
- **GymMaster member import:** a CSV import once you have the export.
- **Password reset emails and Google sign-in**
- **Door device connection:** waiting on the make and model.
