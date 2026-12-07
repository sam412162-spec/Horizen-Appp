# Horizen app: progress

_Last updated: 7 December 2026_

## Done (6–7 December 2026)

### Set-up
- Installed Git and Node.js on the Windows laptop. Cloned this repo on branch `claude/amazing-ride-4esmf3` and installed the app's packages.

### Upgraded to Expo SDK 58
- The app now opens in the latest Expo Go on iPhone and Android.
- Fixed what SDK 58 changed:
  - the custom tab bar
  - the default tab
  - the "My schedule" screen, which would otherwise have bounced back to Home
  - the image types
- The app looks the same as before. expo-doctor passes all 20 checks, and typecheck and lint pass.

### Real class timetable
- Replaced the sample classes and coaches with Horizen's real weekly timetable: 22 classes, Monday to Saturday.
- It shows on the Classes screen, My schedule, class details and the Home "Upcoming class" card.
- Coach names and class lengths are left out until the gym confirms them. The screens hide those lines for now.
- Saturday 09:00 Mobility has a "NEW" label.
- Every class can be booked and cancelled.
- The Classes screen now shows 7 days instead of 5, so the whole week, Saturday included, is reachable.
- Home "Upcoming class" shows the member's next booked class, or else the next class on the timetable.

### Horizen Trail Run Club
- Added its own card on the Classes screen on Saturdays, separate from the gym classes. It has the title, tagline, the three route types, the welcome text, an RSVP button and a WhatsApp button.
- RSVP works in the app's built-in test data. It isn't sent to the gym yet.
- The WhatsApp button shows "Link coming soon" because there's no group link yet.

### Shareable test link (Expo Go, free)
- Linked the app to the Expo project **@hlahla/horizen-app**.
- Set up EAS Update so Expo Go can open the app from Expo's servers, even when the laptop is off.
- Published to the **preview** channel. No EAS Build was used, so it stays on the free plan.
- Tester link, which always opens the newest version:
  `exp://u.expo.dev/415a5870-9607-4a9d-adc0-16bf5ed96e46?runtime-version=exposdk%3A58.0.0&channel-name=preview`
- QR code for that link: `C:\Users\ambad\Documents\horizen-test-qr.png` (on the laptop, not in this repo)
- Send testers a new version: in `horizen-app`, run `npm run send-test`

## How testers open it
1. Install or update **Expo Go** from the App Store or Google Play.
2. Open the app from the QR code:
   - **iPhone:** scan it with the Camera app.
   - **Android:** in Expo Go, tap **Scan QR code**.
3. Sign in with any email and password. It's test data, and bookings and RSVPs reset when the app closes.

## Next
- [ ] **Testers get "403 … not viewable in Expo Go":** Expo Go only opens the link for members of `@hlahla`. Pick a way for testers in `horizen-app/README.md` → "Sharing a test version". Quickest: on the laptop, in `horizen-app`, run `npm run send-test-web` and send testers the `…expo.app` link. Android testers can get a real app with `npm run build-android-test`.
- [ ] **Try the test link on a real iPhone and Android phone.** It has been checked on Expo's server but not yet scanned on a phone.
- [ ] **Coaches and class lengths:** add them in `horizen-app/src/data/mock/timetable.ts` once the gym confirms who teaches what and for how long. Optionally add a short description per class.
- [ ] **WhatsApp group link:** put it in `whatsappUrl` in `horizen-app/src/data/trailRunClub.ts`, then run `npm run send-test`.
- [ ] **Trail Run Club RSVPs:** decide how the gym should receive them, for example a backend list or a form. Right now they stay on the phone.
- [ ] **Backend:** `horizen-backend/src/seed.ts` still has the old sample classes. Update it to the real timetable before switching the app to the real backend.
- [ ] **Old Expo project:** if you had an earlier Expo project for this app, decide whether to delete it on expo.dev. Everything now uses `@hlahla/horizen-app`.
- [ ] **After a future Expo SDK upgrade:** the test link changes. Make a new link and QR code, as explained in `horizen-app/README.md`.
- [ ] **Still "coming soon" in the app:**
  - Forgot password, Join now, Help & support, Settings
  - Notifications
  - Class filters
  - Google sign-in on the real backend
