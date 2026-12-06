# ClassRide — Version 1

**"Never miss class because of transit again."**

ClassRide connects your class timetable with transit times and tells you exactly
when to leave home. This is Version 1: a real, working app you can run on your
own phone and test on your real commute.

Built with **React Native + Expo (TypeScript)** and **Firebase** (configured,
waiting for your keys).

## What's in Version 1

- **Onboarding (3 screens):** Welcome → Add school & timetable (your real
  classes are already filled in) → Set home & travel (home area, travel mode,
  travel time, transit system, optional PRESTO balance).
- **Home:** your next class with a big live **"Leave by" countdown** that ticks
  every second, scheduled transit times, PRESTO balance, and today's classes.
- **Timetable:** week view — swipe between days, tap a class to see its trip.
- **Trip planner:** home → campus route with departure times and walking time,
  and a travel-mode switcher (bus / train / subway / walking / cycling /
  driving) that changes the shown times.
- **Alerts:** an example delay alert with a working **"Show faster route"**
  button (live alerts come in v2).
- **Wallet:** PRESTO balance you type in and update yourself.
- **Settings:** change home, travel mode, travel time (default 85 min),
  safety buffer (default 10 min), transit system, and see Firebase status.

**Leave-by math:** class start − travel time − 10-minute buffer.
Default travel time is 85 minutes (Brampton → Progress Campus by transit) —
change it in Settings.

## How it works — a walkthrough for testers

First time opening the app or the web demo? Here is the whole thing, screen
by screen. Nothing here needs an account, and everything works offline.

### 1. Welcome — tap Get Started

The first screen explains the idea in one line: ClassRide tells you exactly
when to leave home so you never miss class. Tap **Get Started**.

Trying the demo with your own classes? Tap **Use your own timetable**
instead — it starts with a blank timetable so you can enter your own school
and classes.

### 2. Set-up, step 1: school & timetable

Your real classes are already filled in — check they look right, add one if
something is missing, or remove one you dropped. (Photo and calendar import
are coming in v2.)

### 3. Set-up, step 2: home & travel

Tell the app where home is, how you usually travel, how long the trip
usually takes, and which transit system you use. You can also type in your
PRESTO balance here — that is optional.

### 4. Home — the leave-by countdown

This is the screen you will check every morning. The big card shows your
next class, and under it a live **"Leave by"** countdown that ticks every
second.

The number means: **leave by = class start − travel time − 10-minute
buffer**. The default travel time is 85 minutes (Brampton → Progress
Campus by transit) with a 10-minute buffer — both can be changed in
Settings.

Under the countdown you also see the scheduled transit times (labelled
"scheduled, not live" — live times are v2), today's classes, and your
PRESTO balance. Tap any class to see its trip.

### 5. Timetable

Your week at a glance. Swipe between days and tap a class to see its trip.

### 6. Trip planner

Your route from home to campus, step by step, with times: leave home, ride
to campus, walk to your room. Use the travel-mode chips (bus / train /
subway / walking / cycling / driving) to see how the times change. If a
class is online, the planner says so — no trip needed.

### 7. Alerts

Right now this is one example alert ("Your bus is running late") so you can
see how a delay warning will look. Tap **Show faster route** to see the
alternative. Real live alerts are coming in v2.

### 8. Wallet

Your PRESTO balance, typed in by you. There is no public way to read a
PRESTO balance automatically, so v1 keeps it manual — tap the card to
update it.

### 9. Settings

Change your home, travel mode, travel time, safety buffer, and transit
system here. You can also see whether Firebase is connected and start the
onboarding again. Open Settings from the **Settings** button at the top of
the Home screen.

### How to test it

- **Monday morning test:** open the app before the 10:30 AM Programming 2
  class — the countdown should say leave by **8:55**.
- **Trip planner:** switch travel modes and watch the departure times change.
- **Alerts:** tap **Show faster route** on the example alert.
- **Settings:** change the safety buffer and check that the countdown moves.

## Run it on your iPhone (Expo Go)

1. **Install the tools** (once, on your Windows laptop):
   - [Node.js](https://nodejs.org/) (LTS version)
   - [Expo Go](https://apps.apple.com/app/expo-go/id982107779) on your iPhone
2. **Start the app:**
   ```bash
   cd classride
   npm install
   npx expo start
   ```
3. **Open it on your phone:** make sure your laptop and iPhone are on the
   same Wi-Fi, open Expo Go, and scan the QR code shown in the terminal.
   The app loads on your phone — no App Store needed for testing.

Tip: if the QR code doesn't connect, try `npx expo start --tunnel`.

## Useful commands

```bash
npx expo start        # start the dev server (scan QR with Expo Go)
npm run android       # run on an Android emulator/device
npm run web           # run in the browser (for a quick look only)
npm run typecheck     # TypeScript check (tsc --noEmit)
```

## Add your Firebase keys (optional for v1)

The app works fully offline without Firebase — classes and settings are saved
on your phone with AsyncStorage. To turn on sign-in and cloud saving later:

1. Go to [Firebase Console](https://console.firebase.google.com) and create
   a project (one project per app — keep ClassRide separate from ShiftSwap
   and FormCheck).
2. In Project settings, add a **Web app** and copy the config values.
3. Enable **Authentication → Email/Password** and create a **Firestore
   Database**.
4. Paste your values into `src/lib/firebase.ts`, replacing the
   `YOUR_API_KEY` / `YOUR_PROJECT_ID` placeholders.
5. Restart the dev server. The Settings screen will show "Configured".

**Never commit real keys to a public repo.** The placeholders in
`src/lib/firebase.ts` mean Firebase stays off until you fill them in.

## Project layout

```
App.tsx                    Root: onboarding stack → tab navigator → Settings
src/theme.ts               Colours (deep navy + bright green), radii, font sizes
src/data/timetable.ts      Your real timetable, travel modes, settings types
src/lib/time.ts            Next-class finder, leave-by math, countdown formatting
src/lib/storage.ts         AsyncStorage persistence (classes, settings, onboarded)
src/lib/firebase.ts        Firebase config (placeholders — fill in your keys)
src/context/AppContext.tsx App state (classes, settings, onboarding)
src/components/ui.tsx      Shared Card, buttons, chips, text fields
src/screens/              Onboarding ×3, Home, Timetable, Trip, Alerts,
                          Wallet, Settings, How it works
```

## What's stubbed for v2 (deliberately not in v1)

- **Live transit data (GTFS-Realtime):** Home and Trip show *scheduled* times,
  clearly labelled. Live departures and real delay alerts need a GTFS-Realtime
  feed (TTC / GO Transit publish them).
- **Photo import of a timetable:** the button is shown as "coming in v2" in
  onboarding.
- **Calendar import:** also shown as "coming in v2".
- **Map pin for home:** v1 uses a home address/area text field; a real map
  pin comes in v2.
- **Automatic PRESTO balance:** there is no public way to read a PRESTO
  balance automatically, so v1 keeps it as a number you type in.
- **Sign-in:** Firebase Auth is configured but no login screen yet — v1 is
  single-user on your phone.

## Test it like this (from the plan)

Use it for your own commute for one full week. If the countdown gets you to
class on time every day, Version 1 is done. Then give it to 5–10 classmates,
fix the top three complaints, and test again.

## Publishing (later, not now)

Do not publish yet. When v1 is tested: Google Play is $25 one-time (publish
there first), Apple App Store is $99/year and needs a Mac or a cloud build
(Expo EAS). You'll also need a short privacy policy. See the full plan in
`real-app-plan-classride-shiftswap-formcheck.docx`.
