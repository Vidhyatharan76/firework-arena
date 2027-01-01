# 🎆 Firework Arena

[![Live Demo](https://img.shields.io/badge/demo-live-brightgreen?style=for-the-badge&logo=vercel)](https://firework-arena.vercel.app/)
[![Deploy](https://img.shields.io/badge/deploy-Vercel-000000?style=for-the-badge&logo=vercel)](https://firework-arena.vercel.app/)
[![Firebase](https://img.shields.io/badge/backend-Firebase%20Realtime%20DB-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)](https://firebase.google.com/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES%20Modules-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/docs/Web/JavaScript)
[![HTML5](https://img.shields.io/badge/HTML5-Canvas-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-Poppins-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/docs/Web/CSS)
[![Dependencies](https://img.shields.io/badge/dependencies-CDN%20only-blue?style=for-the-badge)](#-tech-stack)
[![Build](https://img.shields.io/badge/build-none%20required-success?style=for-the-badge)](#-getting-started)
[![License](https://img.shields.io/badge/license-unspecified-lightgrey?style=for-the-badge)](#-license)

> A shared, real-time fireworks show. Anyone who opens the page can launch a skyshot that appears on every connected screen, with its own colour, size, gravity and particle count.

**🔗 Live:** [firework-arena.vercel.app](https://firework-arena.vercel.app/)

---

## 📑 Table of Contents

- [Features](#-features)
- [How It Works](#-how-it-works)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Configuration](#-configuration)
- [Controls Reference](#-controls-reference)
- [Deployment](#-deployment)
- [Known Issues](#-known-issues)
- [Roadmap](#-roadmap)
- [Contributing](#-contributing)
- [License](#-license)

---

## ✨ Features

| | Feature | Description |
|---|---|---|
| 🌐 | **Real-time shared show** | Every launch is written to Firebase and rendered on all connected clients. |
| 🎨 | **Custom colour** | Hue slider (0–360°) sets the colour of your firework. |
| 💥 | **Tunable explosions** | Control explosion size, particle count (50–500), gravity (0.1–3) and friction. |
| ✏️ | **Line styles** | Round, square or butt trail caps. |
| 🚀 | **Speed control** | Adjust how fast the rocket climbs (1–10). |
| 🏷️ | **Attribution** | Each launch shows a toast: *"Launched by <name>"*. |
| 🌌 | **Animated night sky** | Starfield background with a mountain silhouette overlay (Starback). |
| 🔊 | **Optional audio** | Background music loops at 60% volume, after the visitor opts in. Each launch plays a firework sound. |
| 🧹 | **Self-cleaning** | Your own launches are removed from the database after their animation ends. |

---

## ⚙️ How It Works

```
┌──────────────┐   push()   ┌───────────────────────┐   onChildAdded   ┌──────────────────┐
│ Visitor's    │ ─────────▶ │ Firebase Realtime DB  │ ───────────────▶ │ Every open       │
│ control panel│            │ node: /skyShot        │                  │ browser tab      │
└──────────────┘            └───────────────────────┘                  │ renders firework │
        ▲                                   ▲                          └──────────────────┘
        │                                   │ remove() after lifetime
        └───────────────────────────────────┘   (only the sender removes its own entry)
```

1. A visitor fills in their name and tunes the firework in the control panel.
2. On **Launch**, the settings are pushed to `skyShot` in Firebase.
3. Every connected client receives the new child and calls `fireworks-js` with those settings.
4. The sender schedules a cleanup: `lifetime = 2000 + explosion × 150 + gravity × 400` ms.

---

## 🧰 Tech Stack

| Layer | Technology |
|---|---|
| Markup | HTML5 (`canvas`, `audio`, `select`, `range` inputs) |
| Styling | CSS3, Google Font **Poppins** |
| Logic | Vanilla JavaScript (ES modules), no framework |
| Realtime backend | Firebase 11 Realtime Database (`firebase-app`, `firebase-database`) |
| Fireworks engine | [fireworks-js](https://github.com/crashmax-dev/fireworks-js) `2.x` |
| Night-sky background | [Starback](https://www.npmjs.com/package/starback) `2.1.1` |
| Alerts | [SweetAlert2](https://sweetalert2.github.io/) v11 |
| Toasts | [Toastify-js](https://github.com/apvarun/toastify-js) |
| Audio player | [MediaElement.js](https://github.com/mediaelement/mediaelement) 4.2.16 (loaded; native `<audio>` is used for playback) |
| Hosting | [Vercel](https://vercel.com/) |

---

## 🗂️ Project Structure

```
firework-arena/
├── index.html        # Layout: control panel, toggle button, two canvases, audio element
├── script.js         # Firebase init, fireworks launch logic, realtime listener, UI wiring
├── style.css         # Dark-night theme, control panel and toast styling
├── audio/
│   ├── music.mp3     # Looping background track
│   └── firework.mp3  # Sound played on each launch
└── images/
    └── mountain.png  # Silhouette drawn over the starfield
```

Key modules in `script.js`:

| Symbol | Purpose |
|---|---|
| `firebaseConfig` | Firebase web-app configuration |
| `skyShot` | Realtime DB reference to the shared launch queue |
| `userId` | Random per-tab ID used to detect the sender's own launches |
| `launch(...)` | Creates a `Fireworks` instance and fires one shell |
| `launchButton` handler | Validates inputs, then `push`es the launch |
| `onChildAdded(skyShot, …)` | Realtime listener that renders every launch |

---

## 🚀 Getting Started

There is no build step: the site is static HTML/CSS/JS and pulls its libraries from CDNs.

### Prerequisites

- A modern browser (Chrome, Edge, Firefox, Safari)
- Any static file server, e.g. Python's built-in server or VS Code Live Server

### Run locally

```bash
# 1. Clone
git clone https://github.com/<your-username>/firework-arena.git
cd firework-arena

# 2. Serve the folder (any static server works)
python3 -m http.server 8080

# 3. Open
open http://localhost:8080
```

## 🎛️ Controls Reference

| Control | ID | Range / Options | Default | Effect |
|---|---|---|---|---|
| Name | `#name` | text, required | — | Shown in the "Launched by" toast |
| Hue | `#hue` | 0 – 360 | 0 | Firework colour |
| Friction | `#friction` | 0 – 1 (step 0.01) | 0.95 | Air drag on particles |
| Line Style | `#lineStyle` | round / square / butt | round | Trail cap style |
| Speed | `#speed` | 1 – 10 | 5 | Rocket trace speed |
| Explosion Size | `#explosion` | 1 – 10 | 5 | Burst radius |
| Gravity | `#gravity` | 0.1 – 3 (step 0.1) | 1.5 | Downward pull on particles |
| Particles | `#particles` | 50 – 500 | 200 | Particles per burst |
| Launch | `#launch` | button | — | Sends the launch to everyone |
| Launch skyshot | `#toggleButton` | button | — | Opens/closes the control panel |

---

<p align="center">Made with 🎆 and a lot of <code>push()</code></p>
