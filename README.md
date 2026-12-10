# ✂️ Kutout (v38) – Free Background Remover & Poster Studio

Free, no-sign-up bilingual (**English / नेपाली**) cutout, poster, and passport photo studio by **Kart Production**. Your photos never leave your device.

- 🌐 **Use online:** https://kartproduction.github.io/kutout/
- 📱 **Android app:** [Download the latest APK](https://github.com/kartproduction/kutout/releases/latest/download/Kutout.apk)
- 🍎 **iPhone:** open the website in Safari → Share → Add to Home Screen
- 💻 **Windows:** open the website, tap the download button and choose **Windows** to get `Kutout-Studio-v38.hta`, a launcher that opens Kutout in a window
- 🗂️ **Web app file:** the same menu has a **Web** option that saves the app as a single HTML file

## Features

- **AI background removal** that runs fully on your device (falls back to a simple color-based removal if the AI model can't load).
- **Bilingual UI & Nepali typography**: instant **नेपाली / English** toggle, Devanagari templates (*दशैं, तिहार, जन्मदिन, नयाँ वर्ष*), quick phrase chips, and Nepali fonts (*Noto Sans Devanagari, Mukta, Hind, Tiro Devanagari Nepali*).
- **Touch-up & layer studio**: Erase/Restore mask brush with Undo/Redo, Before ↔ After comparison slider, background swatches/patterns/photo blur, shapes, stickers, emojis, and text behind the subject.
- **Passport photo & print sheets**: `35×45 mm`, `2×2 in`, `33×48 mm`, plus `Single photo`, `Print sheet 4×6 in` and `Print sheet A4` layouts.
- **Multi-format export**: `PNG`, `JPG`, `WebP`, `PDF`, `Word (.docx)`, `SVG` and `Text (.txt)`.
- Works in any modern browser, as an installable web app, and as an Android app.

## Install on Windows

1. On the website, use the download button and choose **Windows**.
2. Double-click the downloaded `.hta` file. Windows may warn about an unknown publisher: choose **More info → Run anyway**.
3. It opens Kutout online, so you need an internet connection.

## Install the APK

1. Download `Kutout.apk` from the link above.
2. Open it and allow "Install from unknown sources" if Android asks.

## For developers

1. Push to `main`. The **Deploy site** workflow publishes the website to GitHub Pages, and the **Build APK** workflow publishes `Kutout.apk` to Releases.
2. Settings → Pages → Source must be **GitHub Actions**.
3. Optional signing secrets for the APK: `KEYSTORE_BASE64`, `KEYSTORE_PASSWORD`, `KEY_ALIAS`.

Built with [Capacitor](https://capacitorjs.com) and [@imgly/background-removal](https://github.com/imgly/background-removal-js).

## License

Copyright © 2026 Kart Production. The code is licensed under the **GNU AGPL-3.0** (see `LICENSE`). Any copy or modified version must stay open source under the same license, keep this copyright notice, and link to the source. See `NOTICE.txt` for the full terms.

The names **Kutout**, **Kart Production**, **Kasign**, **Kartory**, **Kalendar by Kasign**, **Kauncher**, **The Change Voice** and **Hope For A Change**, and their logos, may not be used for other projects without written permission. Forks must use a different name and branding.

Background removal powered by @imgly/background-removal (AGPL-3.0, © IMG.LY GmbH).
