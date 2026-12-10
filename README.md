<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="brand/logo-horizontal-white.svg">
    <img src="brand/logo-horizontal-colour.svg" alt="OnlyWatts" width="440">
  </picture>
</p>

# OnlyWatts

**A minimalist, free ERG trainer app for smart trainers.** Try it: [onlywatts.app](https://onlywatts.app/) – it can be installed on a phone, tablet or computer like an app.
For riders who don’t need virtual worlds, avatars or entertainment – just structured sessions, clear numbers and their own judgement.

![Ride screen](screenshots/ride-dark.jpg)

- **Try it:** https://onlywatts.app (also at https://www.ivarbrouwer.nl/onlywatts/app/)
- **About:** https://www.ivarbrouwer.nl/onlywatts

## Features
- Controls Bluetooth **FTMS** smart trainers (e.g. Wahoo KICKR) in **ERG mode**; optional heart-rate strap and power meter (**power match**: ERG follows your pedals/crank)
- Adjust while riding: ±5/10 W or ±1/5 % for the rest of the workout, pause, skip, +30 s, ERG off / grade
- Sessions generated from **your** numbers: FTP, 10 s, 2 min and 6 min power, endurance zone, max HR
- Duration slider – longer means more of the same intervals
- **Session builder**: add increasing / flat / decreasing blocks per zone, select one or a group to move, duplicate or delete, edit single blocks (shape, zone, duration, exact % FTP), undo; or start from a copy of any built-in session
- **Training** in five sections – Recovery, Endurance (Z2), Aerobic, 6- & 2-minute blocks, Sprints – 52 sessions plus a ramp test, short efforts set from your own power curve; **Watch along** (8 Z2 sessions to ride while a race is on, with an always-on-top mini window in Chrome/Edge), **Iconic races** (Strade, Sanremo, Flanders, Roubaix, Amstel, Flèche, LBL, Lombardia), **Famous climbs** (Alpe d’Huez, Stelvio, Ventoux, Galibier, Tourmalet), **Race themes** (TT, track, cyclocross)
- **Virtual shifting** without extra hardware: 24 gears when ERG is off or in *Free ride* – swipe up/down (touch screen or trackpad), on screen, keyboard (`]` `[`, `+` `−`, Page Up/Down) or a Bluetooth clicker; gradient, rolling and air resistance are scaled like a real gear (FTMS simulation mode). GPX routes with ERG off follow the real gradient
- **Running** (new in 0.41, beta): Bluetooth treadmills (FTMS – speed, incline, distance, HR; incline follows the session, belt speed only with *Auto speed* switched on) and footpods (RSC). Threshold pace, pace zones, 47 sessions incl. walk–run, Yasso 800s, hill repeats, Zevenheuvelenloop, Egmond, Dam tot Damloop, Boston's Newton hills, New York's bridges, track and cross-country
- **Quick sessions** (15–30 min) for rowing and cycling
- **Rowing** (new in 0.37, beta): pick 🚣 on the dashboard – Bluetooth rowers (FTMS), Concept2 PM5, or PM3/PM4 via USB (experimental, Chrome/Edge desktop). Split per 500 m, stroke-rate advice, metres, projected finish, 36 rowing sessions incl. the Boat Race, Head of the River (Thames & Amstel), Bosbaan 2000 m, Henley and Ergohead
- Low battery warning during rides (20 / 10 / 5 %, Chrome & Edge); rides are saved every 10 s and can be resumed
- Countdown beeps (volume: whisper, talk or shout) and optional voice cues (female or male voice)
- TV mode (full screen, big numbers) and offline use – the hosted version caches itself via `sw.js`
- Cadence advice per interval, interactive zone graphs with colour-blind-friendly patterns, day/night mode, 4 colour themes
- Session files: import and export `.zwo` (Zwift), `.erg` and `.mrc`
- GPX routes: drop in a `.gpx` (Komoot, Strava, Garmin…) and it becomes an ERG session – flats in your endurance zone, climbs by gradient, descents to recover, hairpins a little easier; ride it at real length or condensed
- Course profile on the ride screen (routes, famous climbs, iconic races): where you are, gradient, distance and time to the top or the next climb
- Route map for GPX routes: the outline in zone colours with your position – drawn from the file, no map service, works offline
- **Home dashboard**: last/favourite session, next session in a plan, quick changes to your numbers, progress and what's new
- **Session & plan links** for coaches and friends – the session travels in the link (after `#`, never sent to a server), in % of FTP
- **Paste sessions** from a coach or your own AI in a simple text format, and **Copy prompt** with your numbers for the AI you already use – see [FORMAT.md](FORMAT.md)
- Training summary (last 4 weeks, as text) and all rides as CSV
- Weekly volume (time and TSS, with weeks of new bests and your biggest week)
- Personal bests & power curve, milestones, and suggestions to update FTP/profile when you beat them
- Ride history, `.fit` export with a lap per interval (and `.tcx`), upload shortcuts (Strava, Garmin Connect, intervals.icu, TrainingPeaks, custom), share to coach by e-mail/WhatsApp

## Privacy
No account, no tracking, no analytics, no cookies, no server. Profile, settings and rides stay in your browser. Files leave your device only when you export or share them.

**Backup:** History → *Back up* saves everything (profile, settings, own sessions, all rides) as one `.json` file; *Restore* merges it into another device or replaces its data. Keep the file wherever you like – iCloud Drive, Dropbox, a USB stick.

## Use it
It’s a single file: `index.html`.
- **Desktop:** open it in Chrome or Edge (or use the hosted version).
- **Android:** Chrome, via the hosted (https) version.
- **iPad / iPhone:** Safari has no Web Bluetooth – use the free **Bluefy** browser with the hosted version.

Before riding: update your trainer firmware and close other trainer apps (only one app can control the trainer).

## Development
No build step, no dependencies – everything is in `index.html`.
- Workouts live in the `WORKOUTS`, `RACES`, `CLIMBS` and `THEMES` arrays; each `build()` returns segments `{d: seconds, w: watts, w2?: ramp end, label, cad?: [lo, hi], free?: true}`.
- Bluetooth: FTMS service `0x1826` – Indoor Bike Data `0x2AD2`, Control Point `0x2AD9` (request control `0x00`, start `0x07`, target power `0x05`, simulation `0x11`).
- Name, version and contact details: the `APP` object near the top of the script.

## Feedback
Use the form on the About page in the app, open an issue, or contact me via https://www.ivarbrouwer.nl.

## Licence
MIT © 2026 Ivar Brouwer – free for anybody to use, copy and adapt.
Not affiliated with Wahoo, TrainerRoad, Zwift or any race organiser. Race and climb sessions are interpretations, not replicas. Train sensibly and at your own risk.
