# ha-immich-card

<!-- ha-marketplace:exclude-start -->
[![Marketplace](https://img.shields.io/badge/Marketplace-Custom-41BDF5.svg)](https://www.home-assistant.io/integrations/marketplace/)
[![HACS Validation](https://github.com/juju35/ha-immich-card/actions/workflows/hacs.yml/badge.svg)](https://github.com/juju35/ha-immich-card/actions/workflows/hacs.yml)
[![Validate](https://github.com/juju35/ha-immich-card/actions/workflows/validate.yml/badge.svg)](https://github.com/juju35/ha-immich-card/actions/workflows/validate.yml)
[![Lint](https://github.com/juju35/ha-immich-card/actions/workflows/lint.yml/badge.svg)](https://github.com/juju35/ha-immich-card/actions/workflows/lint.yml)
[![Release](https://img.shields.io/github/v/release/juju35/ha-immich-card)](https://github.com/juju35/ha-immich-card/releases/latest)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://github.com/juju35/ha-immich-card/blob/main/LICENSE)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-FFDD00?logo=buymeacoffee&logoColor=black)](https://buymeacoffee.com/julienstep9)
<!-- ha-marketplace:exclude-end -->

<p align="center"><img src="https://raw.githubusercontent.com/juju35/ha-immich-card/main/images/icon.svg" alt="Immich Card" width="120"></p>

<p align="center">💛 <b>Free and open source.</b> Support my work with a coffee or a <a href="https://github.com/juju35/ha-immich-card">star on GitHub ⭐</a><br>
<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="36"></a></p>

<p align="center">
  <a href="https://immich.app/"><img src="https://raw.githubusercontent.com/juju35/ha-immich-card/main/images/immich.svg" alt="Immich" width="64"></a>
</p>

Lovelace cards for Home Assistant for your **[Immich](https://immich.app/)** photo server: the **number of photos and videos**, the **disk space** (used by photos, by videos, by the rest, and free), the **server version** and a button that **installs the update** when the integration allows it, from the core [Immich integration](https://www.home-assistant.io/integrations/immich/).

The server is **discovered automatically** from the Home Assistant entity and device registries: an empty configuration already shows your server, whatever your Home Assistant language or entity ids.

[![Open your Home Assistant instance and open a repository inside the Marketplace.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-immich-card&category=plugin)

| Immich Card | Immich Mini Card |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-immich-card/main/screenshots/card.png" alt="immich card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-immich-card/main/screenshots/mini-card.png" alt="immich mini card" width="380"><br><img src="https://raw.githubusercontent.com/juju35/ha-immich-card/main/screenshots/mini-card-full.png" alt="immich mini card, disk almost full" width="380"> |

## Features

- Two cards: a full **Immich Card** (`custom:immich-card`) and a compact **Immich Mini Card** (`custom:immich-mini-card`)
- **Status** of the server: **Online**, **Update available**, **Disk filling up** (from `disk_warning`, 80 % by default), **Disk almost full** (from `disk_critical`, 90 %), **Offline**
- **Summary**, as on the other cards: an illustration of fanned prints with the status, the total of photos and videos, each count, the disk use and the update waiting
- **Storage**: one bar split into photos, videos, the rest of the used space and the free space, with its legend
- **Server**: the installed version, up to date or the version waiting, an **Update** button when the update entity can install (`update.install`), the release notes otherwise; a row that opens the web interface
- **Illustrated header** (90 px, full and mini card): a gallery wall with a slideshow frame, portraits, a video and prints on a string, and a sideboard with a camera and the Immich server with its disk gauge, in the server's status: a mark that bobs when an update waits, amber or red when the disk fills, a blinking red mark and a grey room when offline; night version with a dark Home Assistant theme, `illustration: false` for the classic header with its status chip
- Header icon in a round badge, in the colour of the status; it opens Immich (the address known by the integration, or `url`)
- Collapsible sections, folded back to their default by a click elsewhere on the page
- Click a count, the disk or the version to open its Home Assistant history (more-info dialog)
- Detail button on the mini card (top right): it switches the mini card to the full card's content and back; a click anywhere outside the card brings the compact view back
- Visual editor in the dashboard UI for both cards (no YAML needed)
- Light and dark mode, English, French, German, Spanish, Serbian (Cyrillic and Latin), Italian, Dutch, European Portuguese, Polish, Romanian, Danish, Swedish, Bulgarian, Russian, Ukrainian, Hungarian, Slovak, Czech, Slovenian, Latvian and Greek
- Single file, no external dependency

## Supported integrations

| Integration | What the cards use |
|---|---|
| [Immich](https://www.home-assistant.io/integrations/immich/) (core) | Disk size, available, used and usage; photos and videos counts; disk used by photos and by videos; the server's update entity (installed and latest version, release notes, install when supported) |

Several Immich servers: the first is shown, `server` picks another (by name or device id). Any part can be replaced with `entities`.

## Prerequisites

Home Assistant 2024.8 or later, and the Immich integration.

<!-- ha-marketplace:exclude-start -->
## Installation

### Via the Marketplace (recommended)

Click the button below to add the repository directly:

[![Add to the Marketplace](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-immich-card&category=plugin)

Then click **Install**, and reload your browser when the Marketplace asks you to.

Or manually:

1. Open **Settings → Marketplace → Add from link** (top right; this needs a GitHub account connected)
2. Add `https://github.com/juju35/ha-immich-card` — Type: **Dashboard**
3. Open **Immich Card** and click **Install**
4. Clear your browser cache and refresh

The Marketplace adds the resource `/local/community/ha-immich-card/immich-card.js` for you.

### Manual

1. Download `immich-card.js` and the `immich-card.i18n.*.js` translation files from the [latest release](https://github.com/juju35/ha-immich-card/releases/latest)
2. Copy them all to `/config/www/` (without the translation files, the cards show in English)
3. Go to **Settings → Dashboards → ⋮ → Resources** → Add resource:
   - URL: `/local/immich-card.js`
   - Type: **JavaScript Module**
4. Clear your browser cache and refresh
<!-- ha-marketplace:exclude-end -->

## Configuration

### Card types

| Card | Type |
|---|---|
| Immich Card | `custom:immich-card` |
| Immich Mini Card | `custom:immich-mini-card` |

### Visual editor

Edit a dashboard, click **Add card** and search for **Immich Card** or **Immich Mini Card**. Everything is discovered; pick the server when there are several, set the address, the disk thresholds, the parts to show and the language. The preview updates live, and options left at their default are kept out of the generated YAML.

### Minimal

```yaml
type: custom:immich-card
```

```yaml
type: custom:immich-mini-card
```

### Full options

```yaml
type: custom:immich-card
title: Photos
server: Immich
url: https://photos.example.com
disk_warning: 80
disk_critical: 90
illustration: true
illustration_theme: auto
show_title: true
show_subtitle: true
show_stats: true
show_storage: true
show_server: true
show_update: true
collapsed: []
language: en
```

```yaml
type: custom:immich-mini-card
zoom: true
```

### Options reference

| Option | Card | Default | Description |
|---|---|---|---|
| `title` | both | The server's name | Card title |
| `illustration` | both | `true` | Illustrated header (gallery wall and server in the status); `false`: classic header with the status chip |
| `animations` | both | `true` | The animations and the transitions: `false` stops everything that moves in this card, as the reduced motion setting of the system does for all of them |
| `illustration_theme` | both | `auto` | Day or night picture: `auto` (follows the Home Assistant theme: night with a dark theme, day with a light theme), `day` or `night` |
| `show_title` | both | `true` | Show the title in the header |
| `show_subtitle` | both | `true` | Show the subtitle (photos and videos, version) |
| `server` | both | The first | Immich server to show, by its device name or id (the editor lists them when there are several) |
| `entities` | both | Automatic | Replaces a part found: `{ size, avail, used, usage, photos, videos, by_photos, by_videos, update }`, each an entity id (**YAML only**) |
| `url` | both | The integration's | Address opened from the header icon and the web interface row |
| `disk_warning` | both | `80` | Disk use (%) from which the storage turns amber |
| `disk_critical` | both | `90` | Disk use (%) from which the storage turns red |
| `show_stats` | both | `true` | Summary: total, photos, videos, disk use and update |
| `show_storage` | both | `true` | Storage section: the bar and its legend |
| `show_server` | both | `true` | Server section: version, update, web interface |
| `show_update` | both | `true` | Update button (or release notes) when a new version waits |
| `collapsed` | both | `[]` | Sections folded by default: `storage`, `server`. Click a title (or Tab to it and press Enter or Space) to fold or unfold it |
| `zoom` | mini | `true` | Detail button at the top right of the mini card: it shows the full card's content (with the same options, which can be set on the mini card too, in its visual editor as well) and switches back to the compact view; a click outside the card also brings the compact view back. `false` removes the button |
| `language` | both | Auto | Force language: `fr`, `en`, `de`, `es`, `sr`, `sr-Latn`, `it`, `nl`, `pt`, `pl`, `ro`, `da`, `sv`, `bg`, `ru`, `uk`, `hu`, `sk`, `cs`, `sl`, `lv` or `el` (auto-detects from HA settings) |

## Screenshots

### Animations

The slideshow frame of the header goes through its pictures; the animation honours `prefers-reduced-motion`:

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-immich-card/main/screenshots/slideshow.gif" alt="slideshow animation" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-immich-card/main/screenshots/slideshow-dark.gif" alt="slideshow animation dark" width="400"> |

### Full card

A family server, online and up to date, 43 % of its disk used:

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-immich-card/main/screenshots/card.png" alt="immich card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-immich-card/main/screenshots/card-dark.png" alt="immich card dark" width="400"> |

A new version waits:

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-immich-card/main/screenshots/card-update.png" alt="update available" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-immich-card/main/screenshots/card-update-dark.png" alt="update available dark" width="400"> |

### Mini card

Online, the disk 93 % full, and offline:

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-immich-card/main/screenshots/mini-card.png" alt="mini card" width="380"> | <img src="https://raw.githubusercontent.com/juju35/ha-immich-card/main/screenshots/mini-card-dark.png" alt="mini card dark" width="380"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-immich-card/main/screenshots/mini-card-full.png" alt="mini card disk full" width="380"> | <img src="https://raw.githubusercontent.com/juju35/ha-immich-card/main/screenshots/mini-card-full-dark.png" alt="mini card disk full dark" width="380"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-immich-card/main/screenshots/mini-card-offline.png" alt="mini card offline" width="380"> | <img src="https://raw.githubusercontent.com/juju35/ha-immich-card/main/screenshots/mini-card-offline-dark.png" alt="mini card offline dark" width="380"> |

The detail button (top right) shows the full card's content:

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-immich-card/main/screenshots/mini-card-zoom.png" alt="mini card zoomed" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-immich-card/main/screenshots/mini-card-zoom-dark.png" alt="mini card zoomed dark" width="400"> |

### Narrow cards

The full card at 6 columns of a phone's Sections view and the mini card at its minimum width:

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-immich-card/main/screenshots/card-narrow.png" alt="narrow card" width="238"> | <img src="https://raw.githubusercontent.com/juju35/ha-immich-card/main/screenshots/card-narrow-dark.png" alt="narrow card dark" width="238"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-immich-card/main/screenshots/mini-card-narrow.png" alt="narrow mini card" width="170"> | <img src="https://raw.githubusercontent.com/juju35/ha-immich-card/main/screenshots/mini-card-narrow-dark.png" alt="narrow mini card dark" width="170"> |

## How it works

The cards read the Home Assistant entity and device registries instead of relying on entity ids: each Immich server is a device of the `immich` platform, and its parts are its entities, recognised by their translation key (`disk_size`, `disk_avail`, `disk_use`, `disk_usage`, `photos_count`, `videos_count`, `usage_by_photos`, `usage_by_videos`) and its update entity. Entity ids can therefore be in any language or renamed.

- **Disk**: the sensors' sizes are converted from their unit (GiB by default) and shown in the largest unit that fits (base 1024); a missing used, available or total size is computed from the two others, and the usage from them.
- **Status**: offline when no sensor has a value; otherwise disk almost full, disk filling up, update available, online, in that order.
- **Update**: the **Update** button calls `update.install` only when the update entity says it can install; the release notes link otherwise.

## Development

```bash
npm install
npm run build        # bundles src/ into dist/immich-card.js (and its translation files)
npm run check        # builds and checks the card (run in CI)
npm test             # unit tests
npm run screenshots  # renders the cards (and the slideshow GIF, needs ffmpeg) with mock data into screenshots/
```

The source is split into ES modules under `src/` (entry `src/index.js`); `npm run build` assembles them (`scripts/bundle.mjs`) into the single file the Marketplace serves.

`dist/` is not committed: `npm run build` creates it locally, CI builds it on every push, and the release workflow attaches the built files to the release, which is where the Marketplace installs it from. The captures are rendered on a fixed clock with mock data (scripts/mock-states.mjs) and rewritten only when their pixels change, exactly; on a pull request, the **Screenshots** workflow commits them to the pull request's branch.

### Releasing

1. Bump `version` in `package.json` (and `package-lock.json`, with `npm install`)
2. Add a `## <version>` section at the top of [CHANGELOG.md](https://github.com/juju35/ha-immich-card/blob/main/CHANGELOG.md)
3. Merge to `main`, then run the **Release** workflow by hand (`gh workflow run release.yml`): it builds the card, creates the tag and the GitHub release with the changelog section as notes, and attaches `immich-card.js` and its translation files

## Translations

The cards auto-detect the language from your Home Assistant settings. Currently supported:

| Language | Code |
|---|---|
| English | `en` |
| Français | `fr` |
| Deutsch | `de` |
| Español | `es` |
| Српски | `sr` |
| Srpski (latinica) | `sr-Latn` |
| Italiano | `it` |
| Nederlands | `nl` |
| Português (European; also used for `pt-BR`) | `pt` |
| Polski | `pl` |
| Română | `ro` |
| Dansk | `da` |
| Svenska | `sv` |
| Български | `bg` |
| Русский | `ru` |
| Українська | `uk` |
| Magyar | `hu` |
| Slovenčina | `sk` |
| Čeština | `cs` |
| Slovenščina | `sl` |
| Latviešu | `lv` |
| Ελληνικά | `el` |

English is in the card's file; every other language is in its own small file (`immich-card.i18n.<lang>.js`), loaded only when needed. Contributions for additional languages are welcome!

## Credits

Immich is a trademark of its owners. This project is not affiliated with Immich. Icons from [Material Design Icons](https://pictogrammers.com/library/mdi/).

## License

[MIT](https://github.com/juju35/ha-immich-card/blob/main/LICENSE)

## Support

If you find this project useful, you can support its development:

<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="50"></a>
