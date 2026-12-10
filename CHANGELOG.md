# Changelog

## 1.0.1 - 2026-12-10

### Fixes
- - Status pill: placed again whenever the card's width changes, even by a fraction of a pixel. The width was rounded, so a card crossing a CSS breakpoint by a quarter of a pixel kept the old placement, the title cut beside the label.
- Status pill: a title cut by less than a pixel is now seen — the room the title and the pill need is compared with the header's to 0.05 px, not half a pixel.

## 1.0.0 - 2026-12-06

### Features
- First release: **Immich Card** (`custom:immich-card`) and **Immich Mini Card** (`custom:immich-mini-card`) for the core Immich integration, discovered from the registries.
- Summary (photos, videos, disk use, update), storage bar split into photos, videos, other and free space, server version with an **Update** button (`update.install`) or the release notes, web interface row.
- Illustrated header: a gallery wall with a slideshow frame and the Immich server, in the server's status, day and night.
- Disk thresholds (`disk_warning`, `disk_critical`), visual editor, 22 languages.
