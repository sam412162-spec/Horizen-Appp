# Horizen app: progress

_Last updated: 9 December 2026_

## Done (10 December 2026): Run Club photos and Challenges
- **Horizen Run Club** card has the gym's new text ("Find your pace", Saturday morning trails) and a swipeable strip of 6 run photos. The RSVP is now an optional "I'm coming". It shows on Classes on Saturdays and on its own Run Club page, opened from Home.
- **Challenges** on Home: the live challenge (24 Days of Christmas) with its prizes and a page on how to take part, plus past challenges (Copenhagen Challenge). Edit them in `horizen-app/src/data/challenges.ts`.

## Done (10 December 2026): App Store review checks and Who's going
- **Sign in with Apple** button on the sign-in screen (Apple requires it because we offer Google). Works on test data; the real version needs the Apple Developer account and `POST /auth/apple`.
- **Delete account**: Settings → Account → Delete account. A screen explains what happens, then asks to confirm. The backend should close the account and blank personal details, not hard-delete (`DELETE /me`).
- **Who's going** card on each class: first names of members who chose to show, plus how many are booked. "Show me in class lists" is in Settings → Privacy and is **off by default**. Hidden members are never named or pointed out, and can still see who chose to show.
- New endpoints are listed in `horizen-app/docs/API.md`.

## Done (9 December 2026): every button goes somewhere

An automated check tapped all 186 buttons and links on every screen, in light and dark mode. Each one now opens a page, a panel or a dialog, or changes something. It found no errors.

- **Classes filter (funnel button):** filter by goal (strength, fitness, mobility, running), time of day, club and coach. Days with no matching classes are faded. The filters you picked show as chips you can tap to remove.
- **Classes calendar button:** switches to a month calendar, up to 90 days ahead, with a dot on days that have classes. The weekly strip is still the default. The bookmark button now opens My bookings.
- **Notifications (bell on Home):** payments due, class reminders, membership ending and the Saturday run club. The bell shows how many are unread.
- **Workouts:** each workout has an exercise list and a guided player with timers. The recommended programme opens its 6 sessions.
- **Profile:** My profile, Refer a friend (share code) and Help & support (questions and a message form).
- **Settings:** Terms, Privacy and Open Source Licences pages, and a "Send us feedback" form. Terms and Privacy are draft text that Horizen should check.
- **Sign in:** Forgot password and Join now (create an account) screens.

Left for Horizen to supply:
- The WhatsApp group link.
- Club contact details are in `horizen-app/src/data/gymInfo.ts`. WhatsApp uses each club's phone number: confirm both numbers are on WhatsApp.
- The final Terms and Privacy wording, in `src/data/legal.ts`.

Needs the real backend or the App Store version:
- These endpoints are needed before switching to the real backend: `POST /auth/register`, `POST /auth/forgot-password` and `POST /me/feedback`.
- The Watch app and Google sign-in.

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

## Friday and Saturday timetable (10 December 2026)
- Friday at Sea Point: Horizen Strong (Upper) at 05:30 (Demi), 06:30 (Matthew), 07:30 (Chad) and 17:00 (Ntsika).
- Saturday at Sea Point: Horizen Full-Body Strength at 08:00 and Horizen Mobility Class at 09:15, both with Maria.
- All are 60 minutes. Added coach Chad Hellestoe.
- Friday at Gardens: Horizen Strong (Upper) at 06:00 (Connor), Horizen Full-Body Conditioning at 18:00 (De Villiers).
- Saturday at Gardens: Horizen Full-Body Strength at 08:00 (Hayden), Horizen Mobility Class at 09:00 (Jayde).
- Monday (both clubs): Horizen Strong (Lower) at Sea Point 05:30 (Demi), 06:30 (Maeve), 07:30 (Chad), 18:00 (Demi); Gardens 06:00 (Hayden), 18:00 (Jayde).
- Wednesday 18:00: Full-Body Conditioning at Sea Point (Demi), Full-Body Strength at Gardens (De Villiers). No classes on Sunday (confirmed).
- Still needed: the 18:00 Thursday class(es), and a description for Full-Body Conditioning. RunStrong's description was added from Sam's wording. Class descriptions are now shared by class name (DESCRIPTIONS in timetable.ts); Strong (Lower) uses the Horizen Strong text.

## Coach profiles (9 December 2026)
- Jayde Scagell, Hayden Byrne and De Villiers Visser now have their photo, roles, club, bio and highlights. Connor Andrew has his photo, roles and club (no bio yet).
- Their photos show on their timetable rows and in the coach circle on their class pages.
- Tapping the coach on a class opens their profile page, which lists their classes this week.
- To add another coach, put their photo in `horizen-app/assets/images/coaches/` and fill in their details in `coaches` in `src/data/mock/sampleData.ts`.
- Their bios were cut off ("read more"). Swap in the full text when it arrives.

## Next
- [ ] **Testers get "403 … not viewable in Expo Go":** Expo Go only opens the link for members of `@hlahla`. Pick a way for testers in `horizen-app/README.md` → "Sharing a test version". Quickest: on the laptop, in `horizen-app`, run `npm run send-test-web` and send testers the `…expo.app` link. Android testers can get a real app with `npm run build-android-test`.
- [ ] **Try the test link on a real iPhone and Android phone.** It has been checked on Expo's server but not yet scanned on a phone.
- [ ] **Coaches and class lengths:** add them in `horizen-app/src/data/mock/timetable.ts` once the gym confirms who teaches what and for how long. Optionally add a short description per class.
- [ ] **WhatsApp group link:** put it in `whatsappUrl` in `horizen-app/src/data/trailRunClub.ts`, then run `npm run send-test`.
- [ ] **Trail Run Club RSVPs:** decide how the gym should receive them, for example a backend list or a form. Right now they stay on the phone.
- [ ] **Backend:** `horizen-backend/src/seed.ts` still has the old sample classes. Update it to the real timetable before switching the app to the real backend.
- [ ] **Old Expo project:** if you had an earlier Expo project for this app, decide whether to delete it on expo.dev. Everything now uses `@hlahla/horizen-app`.
- [ ] **After a future Expo SDK upgrade:** the test link changes. Make a new link and QR code, as explained in `horizen-app/README.md`.
- [ ] **Backend endpoints for the new screens:** register, forgot password, feedback. Feedback should show on the admin website.
- [ ] **Admin website** for staff: members, classes, bookings, payments, feedback.
