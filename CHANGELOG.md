# Changelog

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
