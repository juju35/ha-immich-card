// ---------------------------------------------------------------------------
// Discovery
// ---------------------------------------------------------------------------
import { DISK_CRITICAL, DISK_WARNING, PART_KEYS, PART_NAMES, PLATFORM, UPDATE_INSTALL } from "./core.js";
import { byDevice, devName, domainOf, keyText, valid } from "./helpers.js";

// A size in bytes from a value and its unit (the integration's sensors are in GiB; any data size is read).
export const UNIT_BYTES = { b: 1, kb: 1e3, mb: 1e6, gb: 1e9, tb: 1e12, kib: 1024, mib: 1024 ** 2, gib: 1024 ** 3, tib: 1024 ** 4 };
export const toBytes = (v, unit) => {
  const n = parseFloat(String(v ?? "").replace(",", "."));
  if (!Number.isFinite(n)) return null;
  const m = /([kmgt]?i?b)\b/i.exec(unit || "");
  return n * (UNIT_BYTES[(m?.[1] || "gib").toLowerCase()] ?? 1);
};

// The parts of a server among the registry entries of its device: by translation key first, else by name.
export const findParts = (hass, list) => {
  const parts = {};
  for (const [part, key] of Object.entries(PART_KEYS)) {
    const sensors = list.filter((e) => domainOf(e.entity_id) === "sensor");
    parts[part] = (sensors.find((e) => e.translation_key === key) || sensors.find((e) => !e.translation_key && PART_NAMES[part].test(keyText(e, hass))))?.entity_id;
  }
  parts.update = list.find((e) => domainOf(e.entity_id) === "update")?.entity_id;
  return parts;
};

// The devices of the Immich integration, one per server: the integration adds an entry (and a device) per user
// account, so two accounts on the same server share its address and only the first device is kept.
export const imServerDevices = (hass, devices = byDevice(hass)) => {
  const out = [];
  const seen = new Set();
  const addresses = new Set();
  for (const e of Object.values(hass.entities || {})) {
    if (e.platform !== PLATFORM || !e.device_id || seen.has(e.device_id)) continue;
    seen.add(e.device_id);
    const d = hass.devices?.[e.device_id];
    const address = String(d?.configuration_url || "").replace(/\/+$/, "").toLowerCase();
    if (address && addresses.has(address)) continue;
    if (address) addresses.add(address);
    out.push({ device_id: e.device_id, d, list: (devices.get(e.device_id) || []).filter((x) => x.platform === PLATFORM) });
  }
  return out;
};

// The Immich servers: one per device of the integration, in the order of the registry, and the one `server` names
// (its device name or id) first. `entities` (a map of part → entity id) replaces or completes what was found, and
// makes a server of its own when no device is found.
export const _cache = new WeakMap();
export const resolve = (hass, config) => {
  const key = JSON.stringify([config.server || "", config.entities || {}]);
  // The cache follows both registries: a renamed device or a new address is seen at once.
  let slot = _cache.get(hass.entities);
  if (!slot || slot.devices !== hass.devices) {
    slot = { devices: hass.devices, map: new Map() };
    _cache.set(hass.entities, slot);
  }
  const cached = slot.map.get(key);
  if (cached) return cached;
  const devices = byDevice(hass);
  const servers = [];
  for (const { device_id, d, list } of imServerDevices(hass, devices)) {
    servers.push({ id: device_id, name: devName(d) || "Immich", url: d?.configuration_url || "", version: d?.sw_version || "", parts: findParts(hass, list) });
  }
  const want = String(config.server || "").toLowerCase();
  let picked = want ? servers.find((s) => s.id === config.server || s.name.toLowerCase() === want) : servers[0];
  const own = Object.fromEntries(Object.entries(config.entities || {}).filter(([k, v]) => (k in PART_KEYS || k === "update") && typeof v === "string" && v));
  if (Object.keys(own).length) picked = { id: picked?.id || "custom", name: picked?.name || "Immich", url: picked?.url || "", version: picked?.version || "", parts: { ...(picked?.parts || {}), ...own } };
  const out = picked || null;
  slot.map.set(key, out);
  return out;
};

const num = (s) => {
  const n = parseFloat(s?.state);
  return valid(s) && Number.isFinite(n) ? n : null;
};
const bytes = (s) => (valid(s) ? toBytes(s.state, s.attributes?.unit_of_measurement) : null);

// The server now: counts, disk, version and status. Status: offline (no sensor answers), full (disk use at the
// critical level), high (at the warning level), update (a new version waits), ok.
export const serverState = (hass, srv, { warning = DISK_WARNING, critical: crit = DISK_CRITICAL } = {}) => {
  const critical = Math.max(crit, warning);
  const st = (part) => (srv.parts[part] ? hass.states[srv.parts[part]] : undefined);
  const photos = num(st("photos"));
  const videos = num(st("videos"));
  let size = bytes(st("size"));
  let avail = bytes(st("avail"));
  let used = bytes(st("used"));
  if (used === null && size !== null && avail !== null) used = Math.max(0, size - avail);
  if (avail === null && size !== null && used !== null) avail = Math.max(0, size - used);
  if (size === null && used !== null && avail !== null) size = used + avail;
  let usage = num(st("usage"));
  if (usage === null && size && used !== null) usage = (used / size) * 100;
  const byPhotos = bytes(st("by_photos"));
  const byVideos = bytes(st("by_videos"));
  const up = srv.parts.update ? hass.states[srv.parts.update] : undefined;
  const update = up?.state === "on";
  const installed = up?.attributes?.installed_version || srv.version || "";
  const latest = up?.attributes?.latest_version || "";
  const installing = !!up?.attributes?.in_progress;
  const canInstall = !!up && ((Number(up.attributes?.supported_features) || 0) & UPDATE_INSTALL) !== 0;
  const answered = Object.keys(PART_KEYS).some((p) => valid(st(p)));
  const status = !answered ? "offline" : usage !== null && usage >= critical ? "full" : usage !== null && usage >= warning ? "high" : update ? "update" : "ok";
  return { status, photos, videos, size, avail, used, usage, byPhotos, byVideos, update, installed, latest, installing, canInstall, releaseUrl: up?.attributes?.release_url || "" };
};

export const SIZE_UNITS = ["B", "KiB", "MiB", "GiB", "TiB", "PiB"];
export const fmtSize = (bytes, locale) => {
  let i = 0;
  let v = bytes;
  while (v >= 1024 && i < SIZE_UNITS.length - 1) {
    v /= 1024;
    i++;
  }
  const digits = i === 0 || v >= 100 ? 0 : v >= 10 ? 1 : 2;
  return `${new Intl.NumberFormat(locale, { maximumFractionDigits: digits }).format(v)} ${SIZE_UNITS[i]}`;
};
export const fmtCount = (n, locale) => new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(n);
export const CLS = { offline: "crit", full: "crit", high: "warn", update: "active", ok: "ok" };
