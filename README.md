# ✂️ Kutout – AI Background Remover & Poster Studio

**Kutout** removes image backgrounds automatically with AI. It is free, needs no sign-up, and your photos never leave your device. It is also a bilingual (**English / नेपाली**) poster and passport photo studio, made by **Kart Production**.

## Get Kutout

| Platform | How to get it |
| --- | --- |
| 🌐 **Website** | [AI Background Remover (online)](https://kartproduction.github.io/kutout/) |
| 📱 **Android** | [Download the latest APK](https://github.com/kartproduction/kutout/releases/latest/download/Kutout.apk) |
| 🍎 **iPhone** | Open the website in Safari → Share → Add to Home Screen |
| 💻 **Windows** | [Download the latest EXE](https://github.com/kartproduction/kutout/releases/latest/download/Kutout-Windows.exe) |
| 🗂️ **Web app file** | Use the **Web** option in the site's "Get the app" section to save Kutout as a single HTML file |

## Features

- **Simple Home screen**: pick a tool card (Touch-up, Background, Text, Shapes, Passport, Export) and work on one tool at a time, with no clutter.
- **Batch mode**: remove backgrounds from many photos at once and download them as one ZIP.
- **Social sizes**: one-tap Instagram, TikTok, WhatsApp Status and Facebook sizes.
- **More Nepali templates**: Holi, Teej, Chhath and a Bikram Sambat greeting, plus a **Nepali date stamp** (today's date or any date you pick, in Bikram Sambat or the English date in Nepali script). Bikram Sambat dates work from 1943 to 13 April 2032.
- **More ID sizes**: citizenship, license and visa sizes, with quick file-size limits (50, 100, 200, 500 KB) for online forms.
- **Brand logo and watermark**: save your logo once, then place it in a corner or as a faint watermark in one tap.
- **Share**: send your image to WhatsApp or Messenger from the share menu.
- **Recent projects**: save your work and continue from the Home screen.
- **AI background removal**: pick a photo and the background is removed automatically. It runs fully on your device, and falls back to simple color-based removal if the AI model can't load.
- **Touch-up studio**: Erase and Restore brush with Undo/Redo, Before ↔ After slider, smooth edges, shadow and sticker outline.
- **New backgrounds**: transparent, solid colors, gradients, patterns, your own photo, or a blurred copy of the original.
- **Poster tools**: templates, text (including text behind the subject), shapes, stickers, emojis, filters and a brand kit.
- **Nepali support**: instant नेपाली / English switch, Devanagari templates (*दशैं, तिहार, जन्मदिन, नयाँ वर्ष*), quick phrase chips and Nepali fonts (*Noto Sans Devanagari, Mukta, Hind, Tiro Devanagari Nepali*).
- **Passport photos**: `35×45 mm`, `2×2 in`, `33×48 mm`, with single photo, `4×6 in` and `A4` print sheets.
- **Export**: `PNG`, `JPG`, `WebP`, `PDF`, `Word (.docx)`, `SVG` and `Text (.txt)`, with size presets and file-size limits.
- Works in any modern browser, as an installable web app, on Android and on Windows.

## Install

**Android**
1. Download `Kutout.apk` from the link above.
2. Open it and allow "Install from unknown sources" if Android asks.

**Windows**
1. Download `Kutout-Windows.exe` from the link above.
2. Double-click it. If Windows warns about an unknown publisher, choose **More info → Run anyway**.
3. No installation is needed. The first start can take a little while.

## For developers

1. Push to `main`. The **Deploy site** workflow publishes the website to GitHub Pages, and the **Build APK** workflow publishes the Android and Windows apps to Releases.
2. Settings → Pages → Source must be **GitHub Actions**.
3. Optional signing secrets for the APK: `KEYSTORE_BASE64`, `KEYSTORE_PASSWORD`, `KEY_ALIAS`.

Built with [Capacitor](https://capacitorjs.com) and [@imgly/background-removal](https://github.com/imgly/background-removal-js).

## Official source

The only official Kutout is this repository (**github.com/kartproduction/kutout**) and the website at https://kartproduction.github.io/kutout/. Any copy found elsewhere is not authorized and is not connected to Kart Production.

## License

Copyright © 2026 Kart Production. The code is licensed under the **GNU AGPL-3.0** (see `LICENSE`). Any copy or modified version must stay open source under the same license, keep this copyright notice, and link to the source. See `NOTICE.txt` for the full terms.

The names **Kutout**, **Kart Production**, **Kasign**, **Kartory**, **Kalendar by Kasign**, **Kauncher**, **The Change Voice** and **Hope For A Change**, and their logos, may not be used for other projects without written permission. Forks must use a different name and branding.

Background removal powered by @imgly/background-removal (AGPL-3.0, © IMG.LY GmbH).
