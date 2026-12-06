/*
 * Immich Card for Home Assistant
 * https://github.com/juju35/ha-immich-card
 *
 * Lovelace cards for an Immich photo and video server: how many photos and videos it keeps, the disk they fill
 * against its size, the server version with the update waiting, and whether it is online. The servers come from
 * Home Assistant's Immich integration, found through the entity and device registries (whatever the entity ids or
 * the language); any sensor can also be set in the configuration.
 */

export const VERSION = "__VERSION__";

export const CARD_ICONS = {
  // Immich's own mark, drawn as four petals turning round the centre.
  immich:
    "M12,2.2C13.9,2.2 15.3,3.8 15.3,5.6C15.3,7.3 14.3,9 12,11.2C9.7,9 8.7,7.3 8.7,5.6C8.7,3.8 10.1,2.2 12,2.2M21.8,12C21.8,13.9 20.2,15.3 18.4,15.3C16.7,15.3 15,14.3 12.8,12C15,9.7 16.7,8.7 18.4,8.7C20.2,8.7 21.8,10.1 21.8,12M12,21.8C10.1,21.8 8.7,20.2 8.7,18.4C8.7,16.7 9.7,15 12,12.8C14.3,15 15.3,16.7 15.3,18.4C15.3,20.2 13.9,21.8 12,21.8M2.2,12C2.2,10.1 3.8,8.7 5.6,8.7C7.3,8.7 9,9.7 11.2,12C9,14.3 7.3,15.3 5.6,15.3C3.8,15.3 2.2,13.9 2.2,12Z",
  photos: "M22,16V4A2,2 0 0,0 20,2H8A2,2 0 0,0 6,4V16A2,2 0 0,0 8,18H20A2,2 0 0,0 22,16M11,12L13.03,14.71L16,11L20,16H8M2,6V20A2,2 0 0,0 4,22H18V20H4V6",
  photo: "M8.5,13.5L11,16.5L14.5,12L19,18H5M21,19V5C21,3.89 20.1,3 19,3H5A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19Z",
  video: "M17,10.5V7A1,1 0 0,0 16,6H4A1,1 0 0,0 3,7V17A1,1 0 0,0 4,18H16A1,1 0 0,0 17,17V13.5L21,17.5V6.5L17,10.5Z",
  disk: "M6,2H18A2,2 0 0,1 20,4V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V4A2,2 0 0,1 6,2M12,4A6,6 0 0,0 6,10C6,13.31 8.69,16 12.1,16L11.22,13.77C10.95,13.29 11.11,12.68 11.59,12.4L12.45,11.9C12.93,11.63 13.54,11.79 13.82,12.27L15.74,14.69C17.12,13.59 18,11.9 18,10A6,6 0 0,0 12,4M12,9A1,1 0 0,1 13,10A1,1 0 0,1 12,11A1,1 0 0,1 11,10A1,1 0 0,1 12,9M7,18A1,1 0 0,0 6,19A1,1 0 0,0 7,20A1,1 0 0,0 8,19A1,1 0 0,0 7,18M12.09,13.27L14.58,19.58L17.17,18.08L12.95,12.77L12.09,13.27Z",
  server:
    "M4,1H20A1,1 0 0,1 21,2V6A1,1 0 0,1 20,7H4A1,1 0 0,1 3,6V2A1,1 0 0,1 4,1M4,9H20A1,1 0 0,1 21,10V14A1,1 0 0,1 20,15H4A1,1 0 0,1 3,14V10A1,1 0 0,1 4,9M4,17H20A1,1 0 0,1 21,18V22A1,1 0 0,1 20,23H4A1,1 0 0,1 3,22V18A1,1 0 0,1 4,17M9,5H10V3H9V5M9,13H10V11H9V13M9,21H10V19H9V21M5,3V5H7V3H5M5,11V13H7V11H5M5,19V21H7V19H5Z",
  tag: "M5.5,7A1.5,1.5 0 0,1 4,5.5A1.5,1.5 0 0,1 5.5,4A1.5,1.5 0 0,1 7,5.5A1.5,1.5 0 0,1 5.5,7M21.41,11.58L12.41,2.58C12.05,2.22 11.55,2 11,2H4C2.89,2 2,2.89 2,4V11C2,11.55 2.22,12.05 2.59,12.42L11.58,21.42C11.95,21.78 12.45,22 13,22C13.55,22 14.05,21.78 14.41,21.41L21.41,14.41C21.78,14.05 22,13.55 22,13C22,12.44 21.77,11.94 21.41,11.58Z",
  upgrade: "M12,22A10,10 0 0,1 2,12A10,10 0 0,1 12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22M12,7L7,12H10V16H14V12H17L12,7Z",
  open: "M14,3V5H17.59L7.76,14.83L9.17,16.24L19,6.41V10H21V3M19,19H5V5H12V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V12H19V19Z",
  offline: "M17,3A2,2 0 0,1 19,5V15A2,2 0 0,1 17,17H13V19H14A1,1 0 0,1 15,20H22V22H15A1,1 0 0,1 14,23H10A1,1 0 0,1 9,22H2V20H9A1,1 0 0,1 10,19H11V17H7C5.89,17 5,16.1 5,15V5A2,2 0 0,1 7,3H17M7,5V15H17V5H7M9.41,6.5L12,9.09L14.59,6.5L16,7.91L13.41,10.5L16,13.09L14.59,14.5L12,11.91L9.41,14.5L8,13.09L10.59,10.5L8,7.91L9.41,6.5Z",
};

// The Immich integration (Home Assistant 2025.6 and later): its platform, and the translation key of each part.
export const PLATFORM = "immich";
export const PART_KEYS = {
  size: "disk_size",
  avail: "disk_avail",
  used: "disk_use",
  usage: "disk_usage",
  photos: "photos_count",
  videos: "videos_count",
  by_photos: "usage_by_photos",
  by_videos: "usage_by_videos",
};
// When the translation key is missing (an older release, a sensor set by hand), the part is told by its name.
export const PART_NAMES = {
  size: /disk_size|taille_du_disque/,
  avail: /disk_avail|disk_available|disque_disponible/,
  used: /disk_use(d)?$|disk_use(d)?_|disque_utilise$/,
  usage: /disk_usage|utilisation_du_disque/,
  photos: /photos_count|number_of_photos|nombre_de_photos/,
  videos: /videos_count|number_of_videos|nombre_de_videos/,
  by_photos: /usage_by_photos|par_les_photos/,
  by_videos: /usage_by_videos|par_les_videos/,
};
// Disk use (%) from which the storage turns orange, then red.
export const DISK_WARNING = 80;
export const DISK_CRITICAL = 90;
// update.install is offered when the update entity supports it (UpdateEntityFeature.INSTALL).
export const UPDATE_INSTALL = 1;
