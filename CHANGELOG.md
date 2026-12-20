# Changelog

## v1.2.1 — 2026-12-20

### Improvements
- **Full-screen widget placement:** Drag and place widgets anywhere on the screen, including down the bottom corners beside the dock and Keep watching.
- **App shortcut widget (`customapp`):** Pin any app from your dock (or any custom link) as a standalone `2×2` or `4×2` shortcut card with optional subtitle.
- **Hide preinstalled wallpapers:** Remove built-in wallpapers from the picker and auto-rotation, with a **Restore hidden** button under **Settings → Wallpaper**.

## v1.2.0 — 2026-12-20

### Recently Closed Fixes
- **Exact tab screenshots:** `background.js` now captures throttled JPEG previews via `chrome.tabs.captureVisibleTab()` and seeds already-open tabs on startup/reload.
- **Crisp icon fallback:** Never stretches small favicons across 16:9 cards (`.wc-thumb.is-icon`), and replaces the video play icon with a clean globe fallback.
- **Single-card dismiss:** Clicking `×` now removes only that closed tab instead of clearing the whole list.

## v1.1.0 — 2026-12-20

### Calm & Visual Polish
- **Clock font presets:** Added `Oswald`, `Clean` (Inter), `Serif`, and `Mono` under **Settings → Clock → Font**.
- **Clock polish:** Added **Show seconds**, **Subtle breathing fade**, and optional **Greeting** (`Good morning` / `Good afternoon` / `Good evening` + optional name).
- **Wallpaper auto-rotation:** Cycle built-in and custom wallpapers (`Off` / `New tab` / `Hourly` / `Daily`) while preserving per-wallpaper clock positioning. Press `Alt + W` to cycle instantly.
- **Weather atmosphere tint:** Optional faint vignette driven by Open-Meteo conditions (`sunny`, `rain`, `cloudy`, `snow`, `night`).
- **Widget opacity slider:** Adjust widget glass opacity (`40–100%`) under **Settings → Wallpaper → Advanced**.

### Speed, Focus & Productivity
- **Ambient Focus mode (`Alt + F`):** Hides widgets, dock, and mode pills, revealing a quiet glass pill with local Web Audio **Rain**, **Warm noise**, and **Wind** + volume slider (`Esc` to exit).
- **Time-of-day auto-switching:** Schedule automatic `Work` / `Chill` mode switching (custom start/end hours) plus **Auto night mode** (`21:00–06:00`), respecting manual overrides.
- **Quick switcher (`⌘/Ctrl + K`):** Grouped search for **Actions**, **Apps**, and **Open tabs** with arrow-key navigation.
- **Open-tab search:** Matching open tabs now appear directly inside the main search bar.
- **Notes upgrades:** Added tags + sidebar filter chips, safe plain-JS Markdown preview, and one-click `.md` export.

### New Widgets (100% Local)
- **Bookmarks** — browse folders, search titles/URLs, local `_favicon/` icons (`bookmarks` permission).
- **Top sites** — automatic most-visited list (`topSites` permission).
- **Recently closed** — live-synced with `background.js`.
- **Habits** — daily check-off with 7-day dots and automatic streak counting.
- **Countdown** — days until trips, launches, exams, or milestones.
- **Reading list** — lightweight read-later link inbox.
- **Daily quote** — curated offline quotes plus custom quotes.
- **Ambient sound** — standalone Web Audio tile for Rain, Warm noise, and Wind.
- **Calculator** — CSP-safe inline math, percentages, temperature, and unit conversions.
- **Breathing** — guided `4-4-4-4` box or `4-7-8` calm breathing ring.
- **Scratchpad** — zero-chrome plain-text pad.
- **Time progress** — minimal Day / Month / Year progress bars.
- **Device status** — battery %, charging state, and online/offline indicator.
- **Color picker** — native `EyeDropper` API picker with click-to-copy hex swatches.

### Apps Catalog & Portability
- **Expanded Popular apps:** 26 Chill and 49 Work picks covering streaming, social/messaging, AI tools, developer tools, and productivity/design — using official company logos via `resolveIcon()`.
- **Full backup with wallpapers:** Optional **Export with wallpapers** saves custom IndexedDB wallpapers alongside settings (secrets/tokens stay excluded).
- **Shareable theme bundles:** Export/import a single JSON bundle with wallpaper + clock styling.
- **Cross-browser shim:** Added `js/browser-compat.js` for future Firefox/Safari packaging.

### Performance & Reliability
- Clock `tick()` now pauses when the tab is hidden and wakes only once per minute when seconds are off.
- Weather polling, Time progress updates, and CSS animations pause while the tab is in the background.
- Released Add-sheet `popIcons` cache when closed and added `loading="lazy" decoding="async"` for icons and wallpaper decoding.
- Reduced Web Audio noise buffer from `3s` to `2s`.
- Added GPU compositing hints, `contain: layout style` on widgets, and `content-visibility: auto` on scrollable widget lists.
- Bumped `manifest.json` from `1.0.1` to `1.1.0` and synced `README.md` permissions and streaming adapters.
