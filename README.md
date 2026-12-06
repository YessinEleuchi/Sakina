# Sakina · سكينة

*A little peace in your digital world.*

![Version](https://img.shields.io/badge/version-0.1.0-173D32)
![Status](https://img.shields.io/badge/status-beta-C6AD7B)
![License](https://img.shields.io/badge/license-MIT-849B85)

## About

Sakina is a free, open-source Muslim companion for your browser.

It brings a moment of peace into your digital environment by helping you stay connected to your daily prayers through a simple, elegant, and privacy-conscious experience.

No accounts. No advertisements. No distractions.

## Features

### Salat

- Daily prayer time calculations.
- Automatic location detection.
- Manual city search.
- Customizable prayer calculation methods.
- Standard and Hanafi Asr calculations.
- Individual prayer time adjustments.
- Countdown to the next prayer.
- Customizable prayer reminders.
- Native browser notifications.
- Offline Adhan playback.
- Dedicated Fajr Adhan.
- Audio volume control.
- Light and dark themes.
- Local preference storage.

## Supported browsers

Sakina targets:

- Google Chrome
- Opera
- Mozilla Firefox

The project is currently in beta. Cross-browser compatibility and background reminder reliability are being evaluated.

## Installation

Browser store distribution is being prepared.

For local development, follow the instructions below.

## Getting started

### Prerequisites

- Node.js compatible with the project's dependencies.
- npm.
- Git.

### Install dependencies

```bash
npm install
```

### Development

```bash
npm run dev
```

### Type checking

```bash
npx tsc --noEmit
```

### Run tests

```bash
npm test
```

### Production build

```bash
npm run build
```

### Firefox build

```bash
npm run build:firefox
```

### Generate distribution packages

```bash
npx wxt zip
npx wxt zip -b firefox
```

Generated builds and packages are available in the `.output` directory.

## Technology stack

- WXT
- React
- TypeScript
- Tailwind CSS
- Adhan.js
- Lucide React
- Vitest
- WebExtensions APIs

## Project structure

```text
Sakina/
├── components/
├── constants/
├── entrypoints/
│   ├── popup/
│   ├── offscreen/
│   └── background.ts
├── features/
│   ├── salat/
│   ├── location/
│   ├── settings/
│   ├── quran/
│   └── adhkar/
├── hooks/
├── lib/
│   └── storage/
├── public/
├── types/
└── wxt.config.ts
```

## Privacy

Sakina operates primarily on your device.

Location services are used only for city search and optional reverse geocoding.

No user account, advertising, or tracking is required.

Read our [Privacy Policy](PRIVACY.md) for more information.

## Location data attribution

City search is powered by Open-Meteo using GeoNames location data.

Optional reverse geocoding is provided by BigDataCloud.

## Important notes

Prayer times are calculated using configurable astronomical methods. They may differ from schedules published by local religious authorities.

Prayer reminders depend on the availability of the browser and the operating system. They may be delayed or missed when the browser is closed or the device is suspended.

## Roadmap

- [x] Prayer calculation engine
- [x] Location management
- [x] Prayer reminder engine
- [x] Native notifications
- [x] Adhan audio engine
- [x] Prayer settings
- [ ] Real-world beta testing
- [ ] Cross-browser validation
- [ ] Internationalization — Arabic, English, French
- [ ] Quran module
- [ ] Adhkar module
- [ ] Stable browser store release

## Contributing

Contributions are welcome.

You can help improve Sakina by reporting bugs, suggesting improvements, contributing translations, or submitting pull requests.

Please keep contributions aligned with the project's core principles: simplicity, privacy, accessibility, and spiritual mindfulness.

## License

The project's original source code is licensed under the MIT License.

Third-party dependencies and resources remain subject to their respective licenses.

See [LICENSE](LICENSE) and [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

---

Built with care, for a more peaceful digital experience.

**سكينة — Sakina**