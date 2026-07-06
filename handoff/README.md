# Handoff: Chanting — Mobile App (v1, all screens)

## Overview
"chanting" is a mantra-chanting counter app for iOS and Android. Users sign in with email/password, tap a large button to count each chant, complete malas (rounds of 108), track streaks and totals, follow practices (goals like "10,000 Chants" or "One Mala a Day"), and manage their profile/settings. The design canvas in this bundle contains **all 21 screens of v1**, arranged in user-flow order.

## About the Design Files
The files in this bundle are **design references created in HTML** — hi-fi mockups showing intended look and behavior, NOT production code to copy directly. Your task is to **recreate these designs in a mobile app codebase** (e.g. React Native, Flutter, or native SwiftUI + Jetpack Compose — choose the most appropriate cross-platform framework if none exists yet, React Native or Flutter recommended since both iOS and Android are required) using that framework's idiomatic patterns and components.

- `Chanting App — Design Canvas.html` — **open this in any browser** — self-contained, works offline, shows every screen at iPhone scale in flow order.
- `Chanting App.dc.html` — HTML source of all screens (inline styles carry every exact value; search by screen id like `1a`, `2a`).
- `ios-frame.jsx`, `support.js` — scaffolding for the canvas; ignore for implementation.

## Fidelity
**High-fidelity.** Colors, typography, spacing, radii, and copy are final. Recreate pixel-perfectly, adapting only to platform conventions (safe areas, native navigation transitions, system fonts for the lock-screen mock).

## Design Tokens
Colors:
- Background (app): `#F7F4EE` · Canvas/ivory darker: `#EFEBE3`
- Ink (primary text, dark buttons, dark surfaces): `#1A1714` · Focus-mode background: `#0F0D0B`
- Card surface: `#FFFFFF` with 1px border `#E4DED2`; inner hairline dividers `#EDE8DC` (0.5px)
- Secondary text: `#8A8377` · Tertiary/disabled: `#B7AF9F` · Muted body: `#6E6558`
- Accent (saffron): `#C2571B` · Accent light: `#C98E5F` · Tint fills: `#F3E9DB`, `#E8C9AC`, `#DE9A66` (heatmap ramp light→dark ends at `#C2571B`)
- Success/green: `#3E7C4F` (bg `#EEF3EC`, border `#CBDCC9`)
- Danger/destructive: `#A8433B` (too-noisy bg `#FBF1EC`, border `#E8C4B2`)
- Dashed borders: `#C9BFA9` · Toggle-off/border circles: `#D8D1C2`

Typography:
- Display serif: **Instrument Serif** (400) — headings, big numerals, mantra names. Sizes used: 20/26/28/36 (headings), 44 (login logo), 64 (session count), 96–112 (complete/focus counts), 22–26 (stat numbers).
- UI sans: **Albert Sans** — 400/500/600/700. Body 15–16px, secondary 12.5–13.5px, overline labels 11–12px semibold, uppercase, letter-spacing .05–.12em.

Spacing & shape:
- Screen padding: 24–28px horizontal. Section gaps 18–30px.
- Radii: inputs/list rows 14px, cards 16–20px, buttons 16px, sheets 28px top corners, pills 99px.
- Primary button: height 54px, bg `#1A1714`, white text 16px/600. Secondary: text-only `#8A8377`.
- Inputs: height 52px, white bg, 1px `#E4DED2` border; focused: 2px `#1A1714` border.
- Toggles: 46×28 pill, on = `#3E7C4F` with white 24px knob.
- Bottom nav: 82px tall, translucent blur (`rgba(247,244,238,.82)` + backdrop-blur 18px), top hairline, 3 icons (Home / Practices compass / Profile); active icon = filled, inactive = 1.7px stroke outline. Instagram-iOS style — no labels.

## Screens (in flow order — ids match badges on the canvas)
1. **1a Login** — logo block (52px dark rounded square with ॐ), serif "chanting" title, email + password inputs, "Forgot password?" link (accent), dark Sign-in button, footer link to sign-up.
2. **1b Sign up** — back chevron, name/email/password, helper "At least 8 characters", footer link to login.
3. **1c Forgot password** — email input, "Send reset link" button, info card (`#F3E9DB`) explaining the emailed link expires in 30 min.
4. **4a First-launch onboarding** — one-time after signup: pick mantra (radio list), daily target chips (27/54/108/216, 108 preselected, "108 = one full mala"), reminder toggle w/ time, "Begin practice".
5. **4f Daily reminder** — iOS lock-screen notification mock: app icon ॐ, copy "Time for your morning practice. 108 chants today keeps your 12-day streak alive. 🪷".
6. **1d Tab 1 · Dashboard** — greeting + date, 3 stat cards (Today / Streak / All time), current-session details, large circular card (272px, white, dashed inner ring) with mantra name and a dark "Continue chanting" pill (navigates to session screen), "Previous chanting" list (mantra, date · duration, count). Bottom nav, Home active.
7. **2a Chanting session** — back, "Session · 18:24" timer, End (danger). Mala label, huge count `76 / 108` with progress bar, 280px dark circular **tap-to-count button** (every tap increments; haptic per tap), ambient-noise meter card at bottom (mic level bars; green "Quiet — good to chant"). Mic is used ONLY for the noise meter, never for counting.
8. **6a Focus mode** — near-black screen, giant count, bead dots per mala, tap **anywhere** to count, volume buttons also count, screen dims after 10s, haptic each tap. Entered from session screen.
9. **4b Too-noisy state** — same session screen; meter card turns red/amber (`#FBF1EC` card, `#A8433B` text) with guidance copy.
10. **6b Mala complete** — at 108: soft bell + long haptic; bottom sheet "Mala complete" with "Begin mala 3" / "Finish session". Floating "−1" undo pill available throughout every session.
11. **4c Session complete** — after End: big count, chips row (Time / Mala / Today), green "12-day streak kept" pill, Done + "Chant one more mala".
12. **4d Milestone** — full-screen dark celebration at milestones (first mala, 1K, 10K, streak marks): glowing medal, serif title, date + days, "Keep going" / Share.
13. **4e History** — month navigation, calendar heatmap (4-step saffron ramp + legend, dashed = future), selected-day session list (time · duration · noise note · count). Rows open 6c.
14. **5a Weekly insights** — week range, total + %-vs-last-week, 7-bar chart (best day full saffron), 4 insight cards (Best time of day / Avg session / Quietest sessions / Days practiced), one-line narrative insight.
15. **1e Tab 2 · Practices** — active practice card (dark, progress bar, day X of Y), practice list (10,000 Chants / One Mala a Day / 21-Day Streak), dashed "Create your own" card.
16. **3a Create practice** — name input, mantra select, goal-type segmented control (Total count / Daily count / Streak), target + duration selects, reminder toggle, computed helper ("That's about 112 chants a day"), Create button.
17. **3b Mantra picker** — bottom sheet over form: search, radio list w/ Devanagari subtitles, dashed "Add your own mantra".
18. **3c Practice created** — confirmation: check medal, summary chips (Target / Days / Per day), "Start chanting now" / "Back to practices".
19. **1f Tab 3 · Profile** — identity card (avatar initials, name, email, member-since, Edit), 3 lifetime stat cards, settings list (Edit profile / Language / Chanting effects / Daily reminder toggle / Log out in danger color), version footer.
20. **1g Edit profile** — avatar with camera badge, name/email, preferred mantra + daily target selects, Save (top-right), "Change password" (danger, bottom).
21. **1h Preferences** — language radio list (English / हिन्दी Hindi / संस्कृतम् Sanskrit / தமிழ் Tamil), chanting effects: background sound chips (Temple bell / Tanpura / Silence), haptic toggle, ripple-animation toggle; footnote "Effects play only during a session. Sound respects the silent switch."
22. **5b Mantra audio guide** — opened via listen icon before a session: Devanagari + syllable transliteration + meaning card, dark player (waveform, 0.75×/1× speed, play, "Recited by a temple priest · loops"), "Start chanting".
23. **5c Grace day** — bottom sheet over dashboard after a missed day: lotus-flame icon, "your streak is safe", rule: **1 grace day earned per 7 days practiced, max 3 banked**, dots showing remaining, "Use a grace day" / "Let the streak reset".
24. **5d Offline dashboard** — dark "You're offline — chanting still counts" pill, "2 sessions waiting to sync" card, everything else functional. Counting/streaks/grace days work fully offline; only backup + multi-device sync need internet.
25. **6c Edit / log session** — sheet from a history row: mantra select (shows "Changed from …"), count stepper, time picker, note that edits update totals/streak, "Log a session" path for physical-mala chanting, "Delete this session" (danger).

## Interactions & Behavior
- Chant counting: tap button (or anywhere in focus mode, or volume keys) → +1, optional haptic + ripple animation + background sound per settings. Undo (−1) always available in session.
- Mala = 108 counts → bell + long haptic + mala-complete sheet.
- Noise meter: request mic permission on first session; show live level bars; three states: quiet (green), moderate, too noisy (red card + guidance). Never records or uploads audio.
- Streak: a day counts when ≥1 chant logged. Missed day → grace-day sheet on next open (if any banked), else reset.
- Reminder: local notification at user-chosen time.
- Offline-first: all counting local (e.g. SQLite/local store), background sync when online; show pending-sync card.
- Sheets slide up over a dimmed, slightly blurred backdrop (`rgba(26,23,20,.32)`).

## State Management (suggested)
- `session`: { mantra, count, malaIndex, targetMalas, startedAt, noiseLevel }
- `user`: { name, email, avatar, preferredMantra, dailyTarget, language }
- `settings`: { backgroundSound, hapticOn, rippleOn, reminderTime, reminderOn }
- `stats`: { todayCount, streak, graceDaysBanked, allTime, sessions[] }
- `practices`: active + available + custom definitions { name, mantra, goalType, target, durationDays }

## Assets
- Fonts: Instrument Serif + Albert Sans (Google Fonts).
- Icons: simple 1.7–2px stroke SVGs drawn inline in the mocks — replace with an equivalent icon set (e.g. Lucide/SF Symbols) matching stroke weight.
- No raster images. The ॐ glyph is rendered as text in Instrument Serif.

## Files
- `Chanting App — Design Canvas.html` — standalone visual reference (open in browser)
- `Chanting App.dc.html` — screen source with exact inline styles
- `ios-frame.jsx`, `support.js` — canvas scaffolding only
