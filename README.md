# 2026 World Cup Simulator (unofficial)

**English** · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Version:** 8.4.1 (previous: v8.3.7) · **Last updated:** 2026-11-22

**Status:** stable · **Offline:** complete (no network needed; all data, including the real-results archive, is inside the single file)

Interface languages: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

A fictional simulator of the 2026 World Cup (48 teams, 104 matches) in a single HTML file, with no server and no account. **It is not affiliated with FIFA and is not a prediction. The simulator's results are invented; the separate “Real archive” tab (v8.1.0) holds the verified real results of the tournament, clearly labelled ✅ REAL.**

**Live app:** https://chiuta.github.io/Cupa-Mondiala-2026/

![Screenshot](screenshot.en.png)

## What it is

A simulation game/experiment: the app randomly generates a complete tournament (groups, third places, round of 32, round of 16, quarter-finals, semi-finals, third-place match and final), with scores, scorers with the minute, cards, suspensions and match statistics. The format (12 groups of 4, the top two plus the best 8 third-placed teams, 32 teams in the knockout stage) and the groups follow the real tournament of 11 June – 19 July 2026; **the results are invented by a simple model** (subjective strengths 1–5 for each team, goals following the Poisson distribution, a seed). The real tournament has ended; nothing in the app reflects what actually happened on the pitch.

## Real archive (v8.1.0)

The real tournament ended on 19 July 2026 (Spain beat Argentina 1–0 after extra time at MetLife Stadium; Ferran Torres, 106'; England beat France 6–4 in the third-place match). The tab **📖 Real archive** shows the real group tables (computed from the 72 group scores), the real round of 32 to the final, the date and sources, labelled ✅ REAL; every other tab stays a FICTIONAL “what-if” simulation, and the archive compares the real champion with your current simulation. Verified on the web on 2026-10-27: group scores and tables from the Wikipedia pages “2026 FIFA World Cup Group A–L” and CBS Sports; knockout results from worldcupmatchtime.com cross-checked with Wikipedia and press reports. **Group F rests on a single source (CBS Sports) and is marked “to be verified”.** Scorers, cards and match statistics of the real tournament are not included. Interface texts of the archive exist in Romanian and English; the other 6 languages show the English text (not natively verified).

Update 8.3.0: **archive mode** — from 20 July 2026 (the real final was on 19 July) the page opens on the “Real archive” tab (real results); a banner offers “Open the simulator” and “Back to the archive”, the choice is remembered, and `?mode=sim` forces the simulator. No results are invented: the archive uses the data already in the page.

Update 8.2.0: group F is now confirmed by several sources (scores and final table by four; match dates and stadiums by 2–3), and its six matches show date and stadium. Dates/stadiums, scorers and cards of the other groups are still not shown (not confirmed by 2+ sources).

## Features

- **Multi-tournament (v8.0.0):** in Batch mode, run 10–5000 tournaments (optional reproducible seed) and see, per team, the percentage of tournaments reaching the round of 32, round of 16, quarter-finals, semi-finals, final and the title, with the 95% sampling margin. Uses default or Strengths-editor values. Explicitly FICTIONAL — not a forecast; CSV export and top-10 copy.
Verified in the code and in the browser (headless Chromium):
- Complete simulation in one click ("Run" button or the R key), with the seed displayed; "Replay" from the history redoes the same simulation (same seed and same strengths).
- "Force": you choose a team that must win the simulated tournament (it receives a strength bonus, and its knockout results are arranged). It is a "what-if" scenario, with no statistical value.
- Summary of the current simulation (champion, runner-up, third place, top scorer) in the banner of "Groups" and "Finals", with the "📋 Copy summary" button: it copies a plain text that states that the simulation is fictional (the page address is added only when the page is served over http/https).
- Groups with standings and tiebreakers (points, head-to-head, goal difference, goals, fair play from the simulated cards, then a draw of lots with the seed), ranking of third places, knockout bracket with the official match numbering (M73–M104) and an SVG diagram.
- Allocation of third places in the round of 32 according to the table of 495 combinations (Annex C of the regulations), transcribed from public sources (see "Limits").
- Scorers with the minute (including extra time, penalty, free kick, own goal), yellow/red cards, suspensions (2 yellows = 1 match; red = 1 match; yellows are cleared after the groups and after the quarter-finals), top scorers ranking.
- Probabilities shown for knockout matches: computed from the same Poisson model used by the simulation (they are not predictions).
- History (maximum 50 simulations, in the browser) with filtering, labels, comparison of 2–4 simulations, aggregate statistics, per-team and head-to-head statistics, per-stadium statistics.
- Batch: 50 / 200 / 500 / 1000 simulations; shows the model's frequencies (not real tournament probabilities).
- Strengths editor (1–5 for each team) with presets and custom presets saved locally.
- JSON export / import of the history; sharing link `#s=…` (the simulation compressed into the address).
- Match times in ET and in Romanian time (ET + 7 hours), compact mode, achievements, printing, keyboard shortcuts (can be disabled from the guide).

## How to use

1. Open the page; on first load a simulation is generated automatically.
2. Press "🎲 Run" (or R) for a new one; optionally choose a team first under "Force".
3. Go through the stages in the tab bar: Groups, 3rd place, R32, Round of 16, Quarter-finals, Semi-finals, Finals.
4. In "History" you can view, redo (Replay), label, share (🔗 Share), compare or delete simulations.
5. In "Batch" choose the number of simulations and read the result frequencies.
6. "🎚️ Strengths" opens the strengths editor; changes affect future simulations.
7. "⬇️ Export" saves the history to a JSON file; "⬆️ Import" reloads it.
8. The "?" key opens the guide with the shortcuts; Esc closes the windows.

## Privacy and network

- There are no network requests: I found no external `fetch`, XHR, WebSocket, scripts, fonts, images or iframes in the code. The page contains a CSP policy (`connect-src 'none'`, `default-src 'none'`) that blocks them; the only URL in the file is the SVG namespace, which is not accessed.
- External hosts contacted: **none**. There is no telemetry, account or cookies.
- Local storage (`localStorage`, keys with the prefix `cupa-mondiala-2026.`): the simulation history, the custom strengths and presets, the tabs visited, the compact mode, the shortcuts setting and a few achievement markers. If `localStorage` is blocked (for example in private mode), the app works, and the history stays only in the session. If the space fills up, the oldest simulations are removed and you are notified.
- Note: on GitHub Pages all `chiuta.github.io/...` pages share the same `localStorage` (same origin); this app's keys are prefixed, but other pages on the same domain could read or modify them.
- `#s=…` links and imported JSON files are treated as untrusted data: limited sizes (including after decompression), strictly validated JSON, fields rebuilt from allowed values and displayed as text (protection against XSS, "zip bombs" and prototype pollution). A received link asks for your confirmation before import.
- It asks for no browser permissions (camera, location, notifications, etc.). Link sharing uses the clipboard only on your action.
- The app is not an installable PWA: it has no service worker; it works offline only if you save the file or the browser keeps it in cache.

## Limits and warnings

- **Fictional simulation.** The scores, goals, cards and statistics are random. They are not the real results of the tournament and are not predictions. The values in "Batch" reflect the subjective strengths chosen, not real probabilities.
- **Real players.** Player names are used only as labels; the goals, cards and suspensions attributed to them are invented. The squads in the app are not the official ones and have not been verified.
- **Simplified model.** Since v7.4 the model's average is ≈2.7 goals per match (measured over 300 simulations: 2.69, including extra time; in recent World Cups ≈2.6–2.8); before it was ≈3.7. Old simulations remain marked in the app and "Replay" reproduces them exactly with their own model. There are no injuries, form or real squads; penalties, free kicks, own goals and extra time have fixed percentages.
- **Calendar.** The groups correspond to the real draw (verified on the tournament's Wikipedia page). The dates, stadiums and times (ET) come from third-party public calendars (one for the groups, another for the round of 32, another for the round of 16 to the final); the times from the round of 16 onward are those from the app's initial version and have not been independently confirmed. There may be errors.
- **Third places (Annex C).** The table of 495 combinations was transcribed from Wikipedia (including a mirror of it) and automatically validated: completeness, eligible groups for each match, agreement with the documented real case (row 67). It has not been compared row by row with the official FIFA PDF.
- **Tiebreakers.** For a complete tie, lots are drawn with the simulation's seed; the FIFA ranking is not used.
- **Seed.** The mulberry32 generator has a 32-bit seed: reproducible, but not cryptographic. An identical replay assumes the same engine; simulations created with earlier versions (marked in the app) used an approximated knockout bracket and do not reproduce exactly.
- Not affiliated with FIFA; "FIFA", "World Cup" and the names of teams, stadiums and players belong to their owners and are used only descriptively.

## Running locally / offline

Download `index.html` and open it in a browser; it needs no server or internet. Sharing links use the address of the opened file (on `file://` they may be long and unusable in other browsers).

## License

Apache-2.0 — see the `LICENSE` file.

## Author

Alexio — Alexandru-Ionuț Chiuță, contact: alexio@trom.tf

## Summary

An unofficial, fictional simulator of the 2026 FIFA World Cup format (48 teams, 104 matches) in one offline HTML file. All scores, scorers, cards and statistics are random output of a simple Poisson model with subjective team strengths; they are not real results or predictions, and player names are mere labels. Group tiebreakers, the official knockout bracket and the third-place allocation (Annex C table, transcribed from public sources) are implemented; imports and shared links are strictly validated. No network requests, no telemetry; data stays in localStorage. Not affiliated with FIFA.

## History / Changelog

### 7.6.6 — 2026-10-23

- Accessibility: the “Copy summary” button no longer has an aria-label that differs from its visible text (WCAG 2.5.3 label in name) in non-Romanian languages; the explanation stays as a title; CSP hash recalculated.

### 7.6.5 — 2026-10-23
- Storage keys now carry the app prefix (`cupa-mondiala-2026.*`); existing data (history, strengths, presets, language, settings) is migrated automatically at startup, and old `.fff.json` copies can still be imported.
- fff-kit 1.2.0: unprefixed-storage fixed
- Native alert/confirm/prompt replaced with accessible, translated FFF.dialog dialogs (fff-kit 1.2.0).

### 7.6.3 — 2026-10-22
- fff-kit 1.1.4: touch targets and minimum text size; touch targets/text fixed

### 7.6.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600,000 iterations, anti-clickjacking protection

### 7.6.1 — 2026-10-22
- Accessibility and mobile: the blocking browser dialogs (alerts, confirmations, text prompts) are replaced by non-blocking notifications and translated modal dialogs (8 languages), including the clipboard fallback for the summary and the share link.
- Mobile: text is at least 12 px on narrow screens and the fiction-notice summary has a larger touch target.
- The technical label now lists the 8 interface languages (static options in the language selector).

### 7.5.0 — 2026-10-14
- Backup and data labelling (fff-kit).

### 12 October 2026 (v7.4.1)
- 7.4.1 — 2026-10-12: the version and the date of the last update are displayed in the app

### 11 October 2026 (v7.4)
- The goal model was recalibrated: the Poisson intensities are scaled by 0.72, from ≈3.7 to ≈2.7 goals/match (the probabilities shown use the same scaling).
- Each simulation now has the `gm` field (goal model); those created earlier (`gm` missing) are displayed with a note and "Replay" reproduces them identically with the old model (verified: same seed, same scores as in v7.3). Export/import preserves `gm`.

### 11 October 2026 (v7.3)
- Copyable summary of the simulation (champion, runner-up, third place, top scorer) in the "Groups" and "Finals" banners.
- CSP: `script-src` on a SHA-256 hash, without `'unsafe-inline'`.

### 11 October 2026 (v7.2)
- The warning bar and the controls panel are now landmarks (`section` with a name): axe 0 violations, including `region`.
- The "Force" list is grouped by groups (A–L) instead of a flat block of 48 entries; without the repeated "⚡" prefix.
- On screens ≤520 px the header and the warning are more compact, and the controls panel is a single horizontally scrollable row (it takes up much less of the screen).
- The knockout bracket diagram is keyboard-focusable; version v7.2.
