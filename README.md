<p align="center"><img src="assets/logo.png" width="112" height="112" alt="coretab logo"></p>

<h1 align="center">coretab</h1>

<p align="center"><b>A new tab that feels like a quiet place, not another to-do list.</b></p>

<p align="center">
  <a href="https://github.com/shantanusharma-22/core-tab/releases/latest"><img src="https://img.shields.io/github/v/release/shantanusharma-22/core-tab?label=release&color=7a86ff" alt="Latest release"></a>
  <img src="https://img.shields.io/badge/Chrome-Manifest%20V3-4285F4?logo=googlechrome&logoColor=white" alt="Chrome Manifest V3">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-green" alt="MIT license"></a>
  <img src="https://img.shields.io/badge/PRs-welcome-ff7aa8" alt="Pull requests welcome">
</p>

<p align="center"><img src="assets/screenshot.jpg" width="820" alt="coretab: a large clock sitting behind rolling hills at dusk, with a search bar and a small dock of apps below"></p>

<p align="center">
  <a href="https://github.com/shantanusharma-22/core-tab/releases/latest/download/Coretab.zip"><img src="https://img.shields.io/badge/Download-Coretab-7a86ff?style=for-the-badge&logo=googlechrome&logoColor=white" height="44" alt="Download Coretab"></a>
</p>

<p align="center"><b>Set up in about a minute:</b></p>

<p align="center">
  1. Unzip the download and keep the <code>coretab</code> folder somewhere it can stay<br>
  2. Open <code>chrome://extensions</code> and turn on <b>Developer mode</b> (top right)<br>
  3. Click <b>Load unpacked</b> and choose the <code>coretab</code> folder<br>
  4. Open a new tab and choose <b>Keep it</b> if Chrome asks
</p>

<p align="center"><sub>Full steps, other browsers and updating: <a href="#install-in-chrome">Install in Chrome</a></sub></p>

---

## Why coretab

You open a new tab dozens of times a day. Most of the time it's for a split second, on the way to somewhere else. But that split second sets the mood. A wall of tiles, news headlines and notification counts makes you feel busy before you've even started. A blank white page feels like nothing at all.

coretab tries to make that moment feel calm. It's built like the home screen of a good TV: a beautiful picture, a big clock tucked *behind* the landscape so it feels part of the scene, and only the few things you actually reach for, waiting quietly at the bottom. Nothing blinks, nothing asks for your attention, nothing tries to sell you anything.

A few ideas guide every decision:

- **Calm first.** The page should feel like looking out of a window, not at a dashboard. Everything that isn't the picture and the time stays small, soft and out of the way until you need it.
- **Yours, not ours.** Your apps, your wallpapers, your layout. Chill and Work modes let the same browser feel different at 11 pm on a Sunday and 10 am on a Monday.
- **Private by default.** There's no account, no server and no tracking. Your settings, notes and watch history live in your browser and never leave it. Even the 3D wallpaper engine runs entirely on your own computer.
- **Fast and light.** It's plain HTML, CSS and JavaScript with no framework and no build step, so a new tab opens instantly.

## Features

**The home screen**
- A large clock that sits behind hills, trees and mountains, with a date above it and optional quiet greeting (`Good morning` / `Good evening` + optional name)
- Four built-in wallpapers (Dusk, Glen, Mist and Mountains), each with its own clock position and fade
- Wallpaper auto-rotation (Off, New tab, Hourly or Daily) that preserves each wallpaper’s saved clock position, plus `Alt` + `W` to cycle immediately
- Clock font presets (`Oswald`, `Clean`, `Serif`, `Mono`), colours picked from your wallpaper, plus Default, Dark and a colour picker of your own
- Clock size, weight, fade, position, optional seconds, subtle breathing fade, wallpaper blur, live weather atmosphere tint, small clock in the top bar, 12/24-hour time
- Text turns dark automatically on light wallpapers so it stays readable
- Night mode (manual or auto 21:00–06:00) that dims everything for late evenings
- Ambient Focus mode (`Alt` + `F`) with local Web Audio **Rain**, **Warm noise** and **Wind** (zero audio downloads)

**3D Wallpaper Engine**
- Turn any photo into a wallpaper with the clock behind the subject
- Uses an on-device depth model (an optional ~27 MB download); your photo never leaves your computer
- Fine-tune the depth, edge softness and clock height, or paint the cut-out by hand

**Apps and search**
- A dock of your own apps: paste a link and the name and icon are found for you
- Expanded Popular apps catalog (26 Chill + 49 Work picks across streaming, social, AI, developer, and productivity tools) using real official company logos via the icon pipeline
- Bar or Drawer style, drag to reorder, keyboard navigation
- One search box for your apps, open tabs and the web, with Google, Claude, ChatGPT, Perplexity and more
- Quick switcher (`⌘/Ctrl` + `K`) to search apps, jump to open tabs, or run quick actions
- Start typing anywhere on the page to search

**Modes**
- Chill and Work (and more), each with its own apps, wallpaper and clock
- Time-of-day auto-switching (custom Work & Chill hours) with smart manual override
- Optional fully separate setups per mode

**Widgets**
- To-do, Notes, Sticky note, Scratchpad, Pomodoro, Breathing, World clock, Weather, Calendar, Events, App folder
- Bookmarks, Top sites, Recently closed tabs, Reading list
- Habits / streak tracker, Countdown, Time progress, Daily quote, Ambient sound, Calculator, Device status, Color picker
- Gmail accounts: every Gmail account signed in on your browser, one click to each inbox
- App folders that grow with your apps, or stay a compact square with the rest one click away
- GitHub contributions, GitLab, Jira and Pinterest
- Snap to a grid or move freely; several sizes; each has its own small settings menu

**Notes**
- A built-in notes app that opens over the page, with starred notes pinned to the top
- Tags with sidebar filter chips, safe plain-JS Markdown preview, and one-click `.md` export

**Backup & Themes**
- Export/import settings and apps, or an optional full backup including custom wallpapers
- Shareable single-file theme bundles (wallpaper + clock position, font, weight, size, fade and colour)
- Sign-in tokens and secret calendar links stay on this computer and are excluded from backups

**Keep watching**
- Pick up where you left off on Prime Video, Netflix, JioHotstar, YouTube and Disney+
- Only what you watch in this browser, saved only on this computer

## Install in Chrome

coretab isn't on the Chrome Web Store yet, so you load it yourself. It takes about a minute.

1. **Download it.** Click **[Download Coretab](https://github.com/shantanusharma-22/core-tab/releases/latest/download/Coretab.zip)**, or get `Coretab.zip` from the [latest release](https://github.com/shantanusharma-22/core-tab/releases/latest).
2. **Unzip it** somewhere it can stay, for example your Documents folder. You get a folder called `coretab`. Chrome loads the extension from this folder, so don't delete or move it afterwards.
3. **Open the extensions page.** Type `chrome://extensions` in the address bar and press Enter.
4. **Turn on Developer mode** with the switch in the top-right corner.
5. **Click "Load unpacked"** (top left) and choose the unzipped folder: the one that contains `manifest.json`.
6. **Open a new tab.** If Chrome asks whether to keep the changed new tab page, choose **Keep it**.

That's it. The coretab icon now appears in your extensions list.

> **Works in other Chromium browsers too.** Edge (`edge://extensions`), Brave (`brave://extensions`), Arc, Opera and Vivaldi all support "Load unpacked" in the same way.

### Updating

coretab tells you when a new release is out: a small notice appears in the corner of the new tab.

**One click:** press **Update now**. The first time, your browser asks you to pick your `coretab` folder and allow coretab to edit it (it remembers the folder after that). coretab then downloads the release from GitHub, puts the new files in that folder and restarts itself. You can also start it from **Settings → About → Update now**.

**By hand:** download the new release, unzip it over the old folder, then press the **↻ reload** button on coretab's card in `chrome://extensions`.

Either way your settings, notes and wallpapers are kept, because they live in the browser, not in the folder.

If you cloned the repository instead, just `git pull` and press reload.

### Uninstalling

Click **Remove** on coretab's card in `chrome://extensions`. This also deletes everything coretab saved in your browser. If you want to keep your apps, modes and settings, use **Settings → Backup → Export** first (wallpapers you made aren't included in the backup).

## Getting started

- **Add an app:** press **+** in the dock and paste a link. The name and icon fill in by themselves.
- **Edit an app:** right-click it to rename, change its icon, move it to another mode or remove it. Drag to reorder.
- **Switch modes:** use the Chill / Work pills in the top-left corner.
- **Add a widget:** press **+**, open the Widgets tab and pick one. Right-click a widget, or use its gear, for its settings.
- **Change the wallpaper:** open **Settings → Wallpaper**.
- **Change the clock:** open **Settings → Clock** for its position, size and 12/24-hour time. Turn on **Advanced settings** for colour, fade, weight and more.
- **Make your own 3D wallpaper:** **Settings → Wallpaper → 3D Wallpaper Engine → Download**, then **Open**.

### Keyboard shortcuts

| Key | What it does |
| --- | --- |
| `/` or just start typing | Search |
| `Enter` | Open the top match |
| `Shift` + `Enter` | Search the web |
| `←` `→` | Move between apps in the dock |
| `↑` | Open the app drawer (Drawer style) |
| `Esc` | Close the drawer, a menu or Notes |
| `Alt` + `F` | Toggle ambient Focus mode |
| `Alt` + `W` | Cycle to the next wallpaper |
| `⌘/Ctrl` + `K` | Quick switcher (apps, open tabs, actions) |
| `⌘/Ctrl` + `N` | New note (in Notes) |
| `⌘/Ctrl` + `D` | Star the note (in Notes) |

## Privacy

coretab has no backend. It doesn't collect analytics, doesn't use cookies and doesn't send your data anywhere.

- **Settings, apps, notes, widgets and wallpapers** are stored in your browser (`chrome.storage` and IndexedDB).
- **Keep watching** reads only the title, episode, poster and progress from the video player on Prime Video, Netflix, JioHotstar, YouTube and Disney+, and saves them on this computer. Turning it off deletes what was saved.
- **Gmail accounts** reads Gmail's own inbox feed (`mail.google.com/mail/u/0/feed/atom`, `/u/1`, …) with your browser's existing Gmail sign-in, to learn which email is at each number. Nothing else is used, and the list is kept on this computer and left out of backups.
- **Update check:** once a day coretab asks GitHub (`api.github.com`) for the latest release, to tell you when a new version is out. It sends nothing about you, and you can turn it off in **Settings → About**.
- **Network requests** are made only for what you use: app icons (from the sites themselves, the App Store, or Brandfetch if you add a key), weather from [Open-Meteo](https://open-meteo.com/), the depth model from Hugging Face when you choose to download it, and the services you connect in widgets (Google Calendar, GitHub, GitLab, Jira, Pinterest). Tokens for those stay on this computer and are left out of backups.

### Why it asks for these permissions

| Permission | Why |
| --- | --- |
| `storage`, `unlimitedStorage` | Save your settings, notes and wallpapers locally |
| `favicon` | Show site icons for your apps |
| `geolocation` | Local weather, only if you allow it (you can type a city instead) |
| `tabs` | Track recently closed tabs and jump to open tabs in search |
| `bookmarks` | Show and search your browser bookmarks in the Bookmarks widget |
| `topSites` | Show your most visited sites in the Top sites widget |
| Access to all sites | Find app icons from any site you add, and read watch progress on streaming sites |

## Project structure

```
coretab/
├── manifest.json        Chrome extension manifest (MV3)
├── newtab.html          The new tab page
├── styles.css           All styles for the new tab
├── engine.html/.css     The 3D Wallpaper Engine page
├── js/
│   ├── app.js           Boot, settings, dock, wallpapers, clock, modes
│   ├── widgets*.js      The widget layer and every widget type
│   ├── notes.js         The Notes app
│   ├── search.js        Search bar and engines
│   ├── engine.js        3D Wallpaper Engine (depth model + cut-out)
│   ├── palette.js       Clock colours picked from a picture
│   ├── watch-*.js       Keep watching content scripts
│   └── ...              Storage, weather, motion, dialogs and helpers
├── assets/              Icons, fonts and built-in wallpapers
└── vendor/ort/          ONNX Runtime Web (runs the depth model)
```

There's no build step. Edit a file, press **↻ reload** on the extension card, and open a new tab.

## Contributing

coretab is open source, and contributions of every size are welcome: a bug report, a typo fix, a new widget, a wallpaper, or a whole new idea.

1. **Fork** this repository and clone your fork.
2. **Load it in Chrome** with *Load unpacked* (see [Install](#install-in-chrome)).
3. **Create a branch:** `git checkout -b my-change`
4. **Make your change**, then reload the extension and check it in a new tab.
5. **Open a pull request** describing what you changed and why. Screenshots or a short clip help a lot for anything visual.

A few things that keep the project feeling like itself:

- **Keep it calm.** New things should be quiet by default and stay out of the way until needed.
- **Keep it private.** No tracking, no accounts, no sending data to servers unless the user connects a service themselves.
- **Keep it light.** Plain JavaScript modules, no frameworks, no build tools.
- **Respect reduced motion.** Animations should be skipped when the system asks for less motion.
- **Cross-browser friendly.** `js/browser-compat.js` provides a lightweight `browser` / `chrome` API shim for future Firefox/Safari support.

Not sure where to start? Open an [issue](https://github.com/shantanusharma-22/core-tab/issues) to report a bug, suggest a feature, or ask a question.

## Roadmap

- Publish on the Chrome Web Store
- More built-in wallpapers
- Firefox support
- Sync settings across your computers (optional)

Have an idea? [Open an issue](https://github.com/shantanusharma-22/core-tab/issues/new).

## Acknowledgements

- [ONNX Runtime Web](https://github.com/microsoft/onnxruntime) (MIT) runs the depth model in the browser
- [Depth Anything V2 Small](https://huggingface.co/onnx-community/depth-anything-v2-small) (Apache-2.0) powers the 3D Wallpaper Engine
- [Open-Meteo](https://open-meteo.com/) for free weather data
- [Oswald](https://fonts.google.com/specimen/Oswald) and [Inter](https://rsms.me/inter/) fonts (SIL Open Font License)

## License

coretab is released under the [MIT License](LICENSE). You're free to use, change and share it.

<p align="center">Made with care by the coretab community. If coretab makes your new tab a little nicer, a ⭐ on GitHub means a lot.</p>
