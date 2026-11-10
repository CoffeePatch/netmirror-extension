# NetMirror Helper (Browser Extension & Access Guide)

<p align="center">
  <img src="icons/icon128.png" alt="NetMirror Helper Logo" width="96" height="96"><br>
  <b>Unlock full NetMirror mobile streaming web app on desktop browsers with automated User-Agent spoofing and smooth desktop tray navigation.</b>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Manifest-V3-brightgreen.svg" alt="Manifest V3">
  <img src="https://img.shields.io/badge/Platform-Chromium%20%7C%20Brave%20%7C%20Edge%20%7C%20Chrome-blue.svg" alt="Platform">
  <img src="https://img.shields.io/badge/License-MIT-yellow.svg" alt="License">
</p>

---

## 📌 Table of Contents

- [Overview](#-overview)
- [How NetMirror Access Works](#-how-netmirror-access-works)
- [Method 1: Install This Extension (Recommended)](#-method-1-install-this-extension-recommended)
- [Method 2: Use Your Existing User-Agent Switcher](#-method-2-use-your-existing-user-agent-switcher)
- [Method 3: Standalone Desktop Web App (PWA / CLI)](#-method-3-standalone-desktop-web-app-pwa--cli)
- [Features & Controls](#-features--controls)
- [Technical Architecture](#-technical-architecture)
- [Troubleshooting & FAQ](#-troubleshooting--faq)
- [License](#-license)

---

## 📖 Overview

**NetMirror** (`net52.cc`, `net202.cc`, and related mirrors) is a mobile-first streaming interface. Under normal conditions:
1. **Desktop Access Gate:** Browsing with a standard desktop browser User-Agent causes NetMirror to block the user or deny access to the streaming player and content trays. Access requires an Android mobile application signature (`/OS.Gatu v3.0`).
2. **Touch-Only UI:** The interface is engineered for mobile swipe gestures. On desktop browsers, content trays (OTT apps, Top 10, category carousels, audio tracks) do not respond to normal vertical mouse wheel scrolling.

**NetMirror Helper** solves both problems cleanly:
- Automatically injects the required Android app User-Agent signature via native Chromium `declarativeNetRequest` rules without breaking any other website.
- Patches the DOM `navigator` properties (`navigator.userAgent`, `platform`, `maxTouchPoints`) to prevent client-side fingerprinting mismatches.
- Translates desktop mouse wheel scrolling and click-and-drag panning into smooth horizontal scrolling across all mobile trays.

---

## 🔑 How NetMirror Access Works

NetMirror expects clients to connect to its mobile frontend:

- **Target App URL:** `https://net52.cc/mobile/home?app=1`
- **Required Header Token:** 
  ```http
  User-Agent: Mozilla/5.0 (Linux; Android 14; Mobile) /OS.Gatu v3.0
  ```

When this exact User-Agent is present, NetMirror unlocks the full mobile interface including video player modules, catalog carousels, and search filters.

---

## 🚀 Method 1: Install This Extension (Recommended)

This is the all-in-one turnkey solution. It handles both header spoofing and horizontal tray navigation automatically.

### Step-by-Step Installation

1. **Download the Extension:**
   - Clone the repository:
     ```bash
     git clone https://github.com/CoffeePatch/netmirror-extension.git
     ```
   - *Or* download and extract the `netmirror-extension-v1.1.0.zip` package from the [Releases](https://github.com/CoffeePatch/netmirror-extension/releases) tab.

2. **Open Extensions Page in your Browser:**
   - **Brave:** `brave://extensions`
   - **Chrome:** `chrome://extensions`
   - **Edge:** `edge://extensions`
   - **Opera / Vivaldi:** `opera://extensions` or `vivaldi://extensions`

3. **Enable Developer Mode:**
   - Turn on the **Developer mode** toggle in the top-right corner of the Extensions page.

4. **Load the Unpacked Folder:**
   - Click the **"Load unpacked"** button in the top-left.
   - Select the `netmirror-extension` folder (the folder containing `manifest.json`).

5. **Launch NetMirror:**
   - Click the NetMirror Helper icon in your browser toolbar and click **"Launch NetMirror Web App"**, or navigate directly to:
     👉 [https://net52.cc/mobile/home?app=1](https://net52.cc/mobile/home?app=1)

---

## 🔄 Method 2: Use Your Existing User-Agent Switcher

If you already use an extension such as **User-Agent Switcher and Manager**, **Header Editor**, or **ModHeader**, you do not need to install an extra extension. You can simply add a domain-specific rule:

### Configuration:

1. Open your User-Agent Switcher extension settings.
2. Add a custom rule targeting NetMirror domains:
   - **URL Filter / Match:** `*://*.net52.cc/*` (and `*://*.net202.cc/*`)
   - **Target Header:** `User-Agent`
   - **Value:**
     ```
     Mozilla/5.0 (Linux; Android 14; Mobile) /OS.Gatu v3.0
     ```
3. Save the rule and navigate to `https://net52.cc/mobile/home?app=1`.

> [!NOTE]
> If you only use a generic User-Agent Switcher without our extension, mouse wheel scrolling on horizontal trays will not automatically trigger. You can hold `Shift` while using the mouse wheel as a native browser workaround for horizontal scroll.

---

## 🖥️ Method 3: Standalone Desktop Web App (PWA / CLI)

You can run NetMirror as a dedicated desktop application with its own borderless window without installing extensions.

### Linux / macOS
Run the following in your terminal:
```bash
brave \
  --user-data-dir="$HOME/.config/netmirror-app-profile" \
  --no-first-run \
  --no-default-browser-check \
  --user-agent="Mozilla/5.0 (Linux; Android 14; Mobile) /OS.Gatu v3.0" \
  --app="https://net52.cc/mobile/home?app=1" \
  --start-maximized
```
*(Replace `brave` with `google-chrome` or `microsoft-edge` depending on your installed browser).*

### Windows Shortcut
1. Right-click on your Desktop ➔ **New** ➔ **Shortcut**.
2. Set the target location to:
   ```cmd
   "C:\Program Files\BraveSoftware\Brave-Browser\Application\brave.exe" --user-data-dir="%LOCALAPPDATA%\NetMirrorAppProfile" --user-agent="Mozilla/5.0 (Linux; Android 14; Mobile) /OS.Gatu v3.0" --app="https://net52.cc/mobile/home?app=1"
   ```
3. Name it **NetMirror** and launch!

---

## 🎮 Features & Controls

| Feature | Description |
| :--- | :--- |
| **Declarative Header Injection** | Uses Chromium's native `declarativeNetRequest` engine. Zero background memory footprint and zero CPU overhead. |
| **Scoped Domain Rules** | The mobile User-Agent is only injected into NetMirror domains (`net52.cc`, `net202.cc`, `netmirror.*`). All other browsing tabs remain 100% untouched. |
| **DOM Alignment** | Injects at `document_start` into the `MAIN` world to ensure `navigator.userAgent`, `platform`, and `maxTouchPoints` match mobile properties. |
| **Mouse Wheel Scrolling** | Hover over any horizontal media carousel (Top 10, OTT Apps, Audio Tracks, Categories) and scroll your mouse wheel normally. |
| **Click-and-Drag Panning** | Click and hold with your left mouse button on any tray to pan left or right naturally. |
| **Popup Action Panel** | Quick-launch button and one-click copy button for the active User-Agent string. |

---

## 🔬 Technical Architecture

### 1. Declarative Net Request Ruleset (`rules.json`)
```json
{
  "id": 1,
  "priority": 1,
  "action": {
    "type": "modifyHeaders",
    "requestHeaders": [
      {
        "header": "User-Agent",
        "operation": "set",
        "value": "Mozilla/5.0 (Linux; Android 14; Mobile) /OS.Gatu v3.0"
      }
    ]
  },
  "condition": {
    "urlFilter": "||net52.cc",
    "resourceTypes": ["main_frame", "sub_frame", "stylesheet", "script", "image", "font", "xmlhttprequest", "media", "websocket", "other"]
  }
}
```

### 2. Horizontal Scroll Translation (`content.js`)
NetMirror's touch carousels use specific class containers:
```javascript
const TRAY_SELECTORS = '.ott-apps, .inner-mob-tray-container, .top10-posts, .audio_lang_list';
```
The content script listens to vertical wheel deltas (`e.deltaY`) and transfers them into horizontal scroll offsets (`tray.scrollLeft += e.deltaY`) with event suppression.

---

## ❓ Troubleshooting & FAQ

### 1. Why does the screen show a blank page or 403 Forbidden?
Ensure your URL includes `/mobile/home?app=1`:
```text
https://net52.cc/mobile/home?app=1
```
The desktop root `/` or `/home` does not contain the streaming application.

### 2. Cloudflare Turnstile / Bot Verification
NetMirror may occasionally present a Cloudflare challenge. Simply click the verification checkbox in your browser window. Once verified, the site will persist your session cookie and load normally.

### 3. What if NetMirror changes domains?
NetMirror periodically switches mirror domains. You can easily add the new domain:
1. Open `manifest.json` and add the new domain to `host_permissions` and `content_scripts.matches`.
2. Open `rules.json` and add a new rule entry with the new domain in `urlFilter`.
3. Open `chrome://extensions` and click the **Reload** icon on the NetMirror Helper card.

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
