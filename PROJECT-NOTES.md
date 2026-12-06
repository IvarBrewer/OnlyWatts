# Project notes – OnlyWatts (working title)

## Where things live
| What | Where |
|---|---|
| The app (source of truth) | `Erg-trainer/index.html` + `sw.js` (offline start when hosted) |
| GitHub-ready files | `Erg-trainer/README.md`, `LICENSE`, `screenshots/` |
| Product page + hosted app | `Portfolio/site/app/` + `templates/template-app.html` (see SITE-MANAGEMENT.md §4) |
| Older versions | `erg-lite.html` (v0.1) |

When the app changes: copy `Erg-trainer/index.html` (and `sw.js` if changed) → `Portfolio/site/app/`, bump the version in `app.json`, rebuild, upload.

## Name
- Working title: **OnlyWatts**. Alternatives: Muurtje, Kadans, Stillwatt, Plainride.
- “Just The Watts” is taken (existing indoor-cycling app) – avoid.
- Before publishing: check the GitHub repo name, domain(s) and the Benelux/EU trademark registers.
- Renaming = `APP.name` + `<title>` in index.html, and `name`/`slug` in `site/app/app.json`.

## Making it an installable app – options
1. **PWA (installable web app)** – small job: add a manifest + icons (needs the logo) + offline cache. Installs on desktop Chrome/Edge and Android with Bluetooth working. iPad: installs, but Safari still has no Web Bluetooth → no trainer control.
2. **Native iPad/iPhone (+ Android) app via Capacitor** – medium job: same HTML/JS inside a native shell, Bluetooth swapped to a native BLE plugin (only the ~100-line FTMS part). Needs a Mac with Xcode and an Apple Developer account (€99/yr) for the App Store. This is the real fix for the iPad.
3. **Desktop app (Mac/Windows)** – Claude can install an artifact as a desktop app, but whether Web Bluetooth works inside that shell is untested; Chrome/Edge or a PWA is the dependable desktop route.

## Hosting – one app, several addresses
The app is self-contained (`index.html` + `sw.js`), so any https host can serve it unchanged.
| Where | Address | Status |
|---|---|---|
| Own website | https://www.ivarbrouwer.nl/onlywatts/app/ (product page: /onlywatts) | ready – build & upload `dist/onlywatts/` |
| GitHub Pages | https://<username>.github.io/onlywatts/ | to set up (steps below) |
| NCNB | t.b.d. | likely – a **separate instance**, possibly under its own name |

**Each address = its own browser storage.** Users don't share rides between addresses; Backup → Restore moves them. The About page explains this and shows which address you're on. List every live address in `APP.hosts` (top of `index.html`) so users can recognise official copies.

**GitHub Pages – steps**
1. Create a public repository `onlywatts` on github.com.
2. Upload the contents of this folder: `index.html`, `sw.js`, `README.md`, `LICENSE`, `screenshots/` (`.gitignore` already leaves out `old/` and `.DS_Store`; decide whether `PROJECT-NOTES.md` should be public).
3. Repository → Settings → Pages → *Deploy from a branch* → `main` / root → Save. After a minute it's live at `https://<username>.github.io/onlywatts/`.
4. Fill in that address in `APP.hosts` (index.html) and as `githubPages` in `Portfolio/site/app/app.json`, plus the repo URL as `github` / `APP.github`. Rebuild the site.
5. Updates: replace `index.html` (and `sw.js` if changed) in the repo – Pages republishes by itself.

**NCNB – when it happens**
- Treat it as its own instance: own `APP.name`/branding, own data (separate browser storage anyway), and only list it in `APP.hosts` if it stays the same app.
- Host `index.html` + `sw.js` together in one folder (sw.js caches relative to its own folder).
- Keep that page free of the host site's analytics/cookie/tracking scripts – the app promises none.
- Add the NCNB address to `APP.hosts`; credit/links can stay as they are (APP.author/website).

## With every new feature (checklist)
1. **About page** in the app: add it to *What's in it*, add any setup advice to *Tips & troubleshooting*, and remove it from *Coming later*.
2. README feature list and the product page (`Portfolio/site/templates/template-app.html`).
3. "Done" log below + move it out of *Nice to have*.
4. Copy `index.html` → `Portfolio/site/app/index.html`, bump `version` in `app.json` and `APP.version`.

## Data & privacy model
- Everything stays on the user's device: profile/settings/sessions in localStorage, rides in IndexedDB (browser-local, no permission needed, no size cap of 8 rides any more). The app asks the browser to keep the data persistent (silently granted in Chrome).
- Backup = one `.json` file (profile, settings, own sessions, duration choices, all rides). History and Profile pages: **Back up** / **Restore** (Merge = add what's missing, nothing overwritten; Replace = exact copy).
- Reminder after a ride when ≥3 new rides and last backup ≥14 days old (or ≥8 new rides); "Not now" snoozes 7 days.

## Nice to have (build when someone asks)
- **Auto-backup to a chosen file/folder** (File System Access API, Chrome/Edge desktop): one user-initiated permission, then the backup file is updated after every ride – put it in iCloud Drive/Dropbox and it syncs to other devices. Safari/Bluefy/Android fall back to manual backup.
- **Share a session as a link**: the session encoded in the URL after `#` (never reaches a server); opening it offers "Save to My sessions".
- **Cadence metronome** + spin-class sessions in song-length blocks (playlist sync is too complex/licensing-heavy).
- **Builder**: repeat-block (n×).
- **Other sports**: treadmills first (FTMS lets the app set speed/incline), then "guide mode" for rowers/SkiErg/air bikes (data only), EMOM/Tabata timer.
- **Phone or smartwatch as a remote** (idea Dec 2026): swipe left = lighter gear, right = heavier, and other controls too (pause, ± watts).
  - Use a long press or double tap for pause, not a single tap, to avoid pausing by accident mid-effort.
  - Catch: two browsers can't talk to each other without help. Options:
    - QR pairing over the local network (WebRTC; needs a public STUN server).
    - A tiny relay server (breaks "no server").
    - A native watch app (Apple Watch / Wear OS; a separate project).
  - Cheapest today: a €10 Bluetooth page-turner, or run OnlyWatts on the phone itself (it connects to the trainer) while the laptop/TV shows the stream.
  - Same pairing tech would also enable remote riding together, so build both on one foundation if it happens.
- **Sponsorship / partner codes – without banners or tracking** (idea Dec 2026, once there's a domain):
  - A small "Supported by" line in About and on the website.
  - Sponsored sessions, e.g. "Session by [shop/club]" in the description, or a sponsored plan.
  - Partner discount codes shown as plain text ("10 % at X with code ONLYWATTS"), with plain links and no referral parameters, cookies or pixels.
  - Donations via GitHub Sponsors / Ko-fi.
  - Rules: opt-in to show, never inside the ride screen, clearly labelled, and nothing that reports back who clicked. A discount code itself is the only "measurement" (the partner sees redemptions; we see nothing).
- Native iPad app via Capacitor (€99/yr Apple account) – parked for now. (Installable PWA: done in v0.28.)
- **Translations – only on request.** Not Dutch (the Dutch audience manages fine in English); if asked, start with large language groups less at home in English: Spanish, French, Italian, German. Include voice cues in that language.

## Done
- v0.6–0.7 session builder (drag & drop, contextual editor) · v0.8 Watch along · v0.9 mini window (picture-in-picture) · v0.10 IndexedDB storage, backup/restore, reminders · v0.11 resume an interrupted ride (save point every 10 s + when the tab is hidden/closed; Resume / Save what I rode / Discard) · v0.12 .FIT export (lap per interval, validated with Garmin's FIT SDK) + import/export of .zwo/.erg/.mrc sessions · v0.13 power meter (Bluetooth cycling power) + power match (ERG corrected to the pedals via a slow trainer/pedal ratio), power smoothing 3/5/10 s · v0.14 About page: what's in it, tips & troubleshooting, coming later · v0.15 TV mode (full screen, big numbers, tap for controls, key T) + offline: banner, friendly messages for upload/WhatsApp/feedback, service worker `sw.js` so the hosted app opens offline (Chromecast isn't useful for TV mode: it shows one thing only) · v0.16 official addresses in `APP.hosts`, About tip 'Which address should I use?' (data is per address – Backup/Restore to move) · v0.17 voice cues (browser speech, female/male or any installed English voice, 10 or 30 s before, interval name + watts + duration + cadence, 'halfway', 'workout complete'; off by default) · v0.18 personal bests & power curve (5 s–60 min, all-time + 90 days, simulated rides excluded), celebration card after a ride (top 4 bests + 'n more', milestones: ride count, hours, longest ride, most kJ), upward-only suggestions for FTP (95% of 20 min / best hour) and profile 10 s/2/6 min · v0.19 weekly volume in History (12 weeks, TSS bars + time, 🏆 new bests per week, ★ biggest week, this week vs 4-week average, note that TSS is just a number – how you feel matters more) · v0.20 phone layout: ☰ menu (Workouts, Profile & zones, History, Builder, About stacked vertically, shows current page), short connect labels · v0.21 Milano–Sanremo and Il Lombardia added to Iconic races (races now in calendar order) · v0.22 GPX routes → ERG session (25 m resampling, smoothed gradient, climbs by gradient band, hairpins as short easier dips, descents to recover; duration slider condenses flats first, then climbs; optional rider+bike weight under Profile, default 80 kg for the real-length estimate; elevation profile in the preview; drag & drop files anywhere onto the app) · v0.23 course profile on the ride screen (⛰ Profile toggle, on by default): routes use the GPX elevation, Famous climbs/Iconic races a guesstimate from the efforts (races: only named climbs go up; % in the label used when given); dot + gradient, distance/time/metres to the top or the next climb; also in TV mode · v0.24 route map (🗺 Map toggle): 2D outline from the GPX (points every 100 m stored with the route, metres from the start), zone colours, ridden part greyed, dot for your position, start dot / finish square, north up; also in the route preview and TV mode; not in the mini window (keep focus on the stream). No tiles, no outside requests. · v0.25 (experimental – Erg-trainer only, not on the website yet) “Liquid sweat” surfaces under Appearance → Surface: Plain (default) / Dew / Beads / Mist / Rivulets. Texture on a ::before layer behind content (text, buttons, zone patterns untouched), static seeded SVG tiles, one CSS variable --sw (0–1) rising above ~72% FTP and clearing in recovery, no backdrop-filter or per-frame animation; off with reduced transparency/motion; not in the mini window. PARKED: static textures read as repeating patterns/gradients, not as a living material – what makes Liquid Glass work is movement and interaction. Code stays in, hidden behind SURFACE_UI=false. Revisit with an idea where the liquid reacts to the ride itself (see screenshots/liquid-sweat-*.png for the first try) · v0.26 Home dashboard (default view: last/favourite/next-in-plan sessions, quick ± on FTP/10 s/2 min/6 min, this week vs last, best efforts last 6 wks vs previous 6, what's new with ‘New’ since last visit, share buttons); ± watts now apply from that interval to the end (ride.offs list); paste box + OnlyWatts text format (FORMAT.md) + JSON + .zwo/.erg text, AI replies picked out of ``` blocks; ‘Copy prompt’ with profile, zones and optional 4-week summary; session/plan links (#s=…, deflate-raw + base64url, % of FTP, never sent to a server) with an ‘incoming’ confirmation screen; plans as their own group under Workouts (share / delete plan); training summary text + CSV; ftpLog for FTP change; rides now store wid; all imported names/labels sanitised · v0.27 beep volume setting (whisper = old soft sine, talk = triangle ~3× louder, shout = two-tone square ~5× RMS, through a limiter; smooth envelope, no clicks; test beep on choosing; default talk) · v0.28 logo in the header (favicon mark + Carbon wordmark, follows light/dark), favicons, apple-touch-icon, manifest.webmanifest (installable PWA; icons 192/512 + maskable), sw cache v2; brand pack in brand/ (SVG + @2x PNG, white versions transparent, social preview); product page: favicon, og:image = social preview, icon next to title; site build.js copies app/ binary-safe incl. subfolders · v0.29 app icon next to the greeting on Home, About: big icon + wordmark hero and a footer (mark, wordmark, version, by Ivar Brouwer, GitHub, MIT licence, Contact); inline logos get unique ids per copy · v0.30 Workouts as an accordion (My sessions + plans always open, one other section open, remembered in openGroup); 'Training' split into 5 sections (Recovery 7, Endurance 8, Aerobic 9, 6- & 2-min blocks 13, Sprints 10 = 47) – 33 new sessions; pd(t) power-curve interpolation from p10/p2/p6/FTP for short-effort targets; sprints ≤ 20 s free (ERG released) unless sprintErg; z2t() keeps 'high Z2' inside Z2; GROUP_ORDER sorts easy → hard · v0.31 section badges = the logo's icon shape (clipPath owShape from the brand SVG) filled with the zone colour + zone pattern and a fat white number; themes grey with their own pattern; 3 extra over-unders in Aerobic (intro 3/1 at 90/102, long 2.5/0.5 at 93/112, hard 1/1 at 95/112) → 50 training sessions · v0.32 theme badges get their own colours outside the zone palette (Watch along pink, Iconic races salmon, Famous climbs brown, Race themes teal, Test ochre); 20/40s (softer: 6% higher target, twice the rest) and 40/20s (harder: target between 6-min power and the 30/30 target, 20 s rest) → 52 sessions · v0.33 virtual shifting: 24 gears (r 0.55→1.7, ~5 % apart, gear 13 ≈ real gear), FTMS 0x11 with grade×r, Crr×r, Cw×r³ (exact equivalent of a gear change for the trainer's road model); on-screen ±, keys ] [ + − = PageUp/PageDown (clickers), ↑/↓ shift when the current interval is free; gear remembered; Free ride session (My sessions, starts with ERG off); GPX routes with ERG off send the route gradient (manual ± is an offset). No voice (would need Google's speech servers). v0.34 shift gestures when the interval is free: touch swipe on .metrics/#rideCv/.crs (60 px per gear, max 3 per swipe, touch-action:none only then), trackpad/wheel one gear per swipe (momentum ignored), big gear flash overlay, vibrate on Android, larger gear buttons on touch screens. v0.35 ride controls in one row of four: Adjust (watts and intensity merged, W / % switch remembered as adjUnit; secondary value shown small), Virtual gear, Mode · grade (stacked ERG/ON button), Workout (stacked ▶ Start / +30 sec / ▸▸ Skip); no overflow at 1440, 1180, 1024, 820 and 390 px. v0.36 low-battery warning (Battery Status API: 20/10/5 % when not charging → banner, toast, beep, extra save point; Safari has no API), clock as a Seiko/Casio-style LCD with SVG seven-segment digits (unlit segments faintly visible; grey-green by day, backlit by night), shortcut line as key-cap blocks, ride header wraps on phones. Ideas parked: riding together in one room (pulls, draft −25–35 %, two trainers on one laptop), darkroom/exposure timeline style, radial 'squircle' gauges · About: ‘Your own OnlyWatts?’ pitch for branded/customised versions (Let’s talk → pre-fills the feedback form) Races: punchy-climb factor based on the whole named climb, not per interval

## Still to do
- [x] Logo (OnlyWatts_art.ai – symbols are the source; exports in `brand/`, app icons in `icons/`). Still to do by hand: GitHub → Settings → Social preview → upload `brand/social-preview.png`
- Final name check (repo, domain, trademark registers)
- [x] GitHub repository (IvarBrewer/OnlyWatts) + GitHub Pages – links filled in
- [ ] Upload latest files to GitHub: `index.html`, `README.md`, `FORMAT.md`
- [ ] Upload `dist/onlywatts/` to Hostnet (SFTP: ssh.ccv554jd8.service.one, port 22)
- [ ] Test with a friend (link shared) · test power meter once the crank battery is replaced

---

# Launch & promotion (separate from the product)

Not part of the app – the things that help people find it. Keep it light: no tracking, no ads, just showing what it is.

## First: publish & announce
- [ ] Everything live (GitHub, GitHub Pages, ivarbrouwer.nl/onlywatts)
- [ ] **LinkedIn post** – the designer angle: built a product end-to-end, principles (minimal, private, no AI inside), link to the product page
- [ ] Then back to the **MARSROVER board game** 🚀 – the list below can wait

## Low-hanging fruit (roughly least → most effort)
- [ ] **Case study on ivarbrouwer.nl** – "How I made OnlyWatts": the TrainerRoad itch, principles, design choices (colour-blind patterns, effort gauge/course profile, route map without map tiles), the parked "liquid sweat" experiment, what I learned. Strongest piece for the portfolio.
- [ ] **Post where riders are** – Reddit r/cycling, r/velo, r/wahoo, r/indoorcycling; Dutch cycling forums/Facebook groups; a Strava club; NCNB network. Tone: "I built a free ERG app because…", screenshot/GIF, not an ad.
- [ ] **Show HN (Hacker News) + Product Hunt** – angle: no account, no tracking, one HTML file, Web Bluetooth. ~30 min each.
- [ ] **Instagram account** – ride screen screenshots, course profile on famous climbs, sketches/before-after, "session of the week"; Reels cut from the video.
- [ ] **YouTube video** – start small: 60–90 s demo (screen recording with QuickTime + phone on the bike), ending with the link. Later maybe a longer "why I made this".
  - Script first: problem → app → 3 moments (ERG on a climb, course profile, sharing a session) → link
  - One filming day; cut 1 main video + 3–4 vertical clips for Reels/Shorts

## Branded / custom versions (if people ask – possible income)
The About page now invites this ("Your own OnlyWatts?"). Likely fits:
- Sportive / gran fondo organisers (event route as a session + build-up plan) · tourism boards & cycling regions (their famous climbs)
- Coaches & coaching businesses (their plans via session links) · bike shops & fitters (give-away with a trainer or fitting)
- Indoor cycling studios · smart-trainer & bike brands · charity rides · triathlon/running clubs with a cycling section
- Physios / rehab clinics (privacy-first is a plus; medical use needs extra care) · corporate wellness · cycling media/podcasts/YouTubers · teams (fan versions)

## Measuring (without tracking)
GitHub stars, messages via the form, mentions on Reddit/socials, optionally Hostnet's anonymous server statistics.

## Help available
Claude can draft: video script + shot list, case study text, Reddit / Show HN / Product Hunt posts, LinkedIn post, Instagram captions.
