# Changelog

## 1.2.0 - 2027-01-01

### Features
- **`animations: false`**: stops everything that moves in one card, its animations and its transitions, and keeps its states and its buttons. In YAML and in the visual editor, for the full card and the mini card. Nothing changes without it, and the reduced motion setting of the system still stops them everywhere.

### Performance
- The JavaScript files of the release are minified: they are about a quarter smaller, so dashboards download and read them faster. Nothing else changes.

## 1.1.2 - 2026-12-27

### Fixes
- With the classic header (`illustration: false`), a page scrolled to its end no longer moves up when the card is drawn again.
- When a value changes, the card is updated in place instead of being written again: hover, focus, scroll and animations are kept.

## 1.1.1 - 2026-12-26

### Fixes
- The dashboard no longer jumps back up when the card is drawn again.
- The keyboard focus stays on its button when the card is drawn again.

## 1.1.0 - 2026-12-22

### Features
- The illustrated header is redrawn as a gallery wall: framed photos, prints pegged on a string, and a sideboard with a camera, books and a plant, day and night.
- The Immich server stands on the sideboard, clear of the text on a narrow card too, with its petals, its light and its disk gauge. The slideshow, the update, high disk, full disk and offline states are kept.
- The picture fades in right of the text, whatever the length of the title and the width of the card.

## 1.0.2 - 2026-12-12

### Fixes
- **The cards no longer stay in English on the first opening of the app**: only English ships in the bundle, every other language is fetched when a card first needs it, and the cards are redrawn once it is in. That redraw only reached the cards attached to the page, while Home Assistant builds a view's cards before attaching them (one by one in the masonry view, and a cached view keeps them detached): a card drawn in English meanwhile kept English until the page was reloaded. Every card and visual editor configured so far is now redrawn, attached or not; the visual editor sets its labels again once the translations are in; the language picked in Home Assistant's profile is fetched at start-up even when the page does not show it yet; and a language file that fails to load is fetched again a few times, with a growing delay.
- **Outlined buttons, as in the other ha-\* cards**: Install, Release notes, Open and the buttons of the popup and its presets are no longer filled — an outline on a see-through face, tinted lightly on hover; the main action is outlined in the accent color and the running install in its blue.

## 1.0.1 - 2026-12-10

### Fixes
- Status pill: placed again whenever the card's width changes, even by a fraction of a pixel. The width was rounded, so a card crossing a CSS breakpoint by a quarter of a pixel kept the old placement, the title cut beside the label.
- Status pill: a title cut by less than a pixel is now seen — the room the title and the pill need is compared with the header's to 0.05 px, not half a pixel.

## 1.0.0 - 2026-12-06

### Features
- First release: **Immich Card** (`custom:immich-card`) and **Immich Mini Card** (`custom:immich-mini-card`) for the core Immich integration, discovered from the registries.
- Summary (photos, videos, disk use, update), storage bar split into photos, videos, other and free space, server version with an **Update** button (`update.install`) or the release notes, web interface row.
- Illustrated header: a gallery wall with a slideshow frame and the Immich server, in the server's status, day and night.
- Disk thresholds (`disk_warning`, `disk_critical`), visual editor, 22 languages.
