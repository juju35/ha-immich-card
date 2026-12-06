import assert from "node:assert/strict";
import { test } from "node:test";
import { mockData } from "../scripts/mock-states.mjs";
import { load } from "./load.mjs";

const im = load({ names: ["toBytes", "fmtSize", "resolve", "serverState", "imServerDevices", "STRINGS", "LANGUAGES"] });
const ImmichCard = im.element("immich-card");
const ImmichMiniCard = im.element("immich-mini-card");
const same = (a, b, msg) => assert.deepEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)), msg);

const makeHass = (variant = "default", { language = "en" } = {}) => {
  const d = mockData(variant);
  const calls = [];
  return { calls, ...d, language, locale: { language }, callService: (...a) => calls.push(a) };
};

const mount = async (config = {}, variant = "default", Card = ImmichCard, opts = {}) => {
  const card = new Card();
  card._connected = true;
  card.setConfig(config);
  const hass = makeHass(variant, opts);
  card.hass = hass;
  card.connectedCallback();
  await new Promise((r) => setTimeout(r, 0));
  return { card, hass, html: () => card.shadowRoot.innerHTML.replace(/[   ]/g, " ") };
};

const click = (card, dataset) => card._onClick({ composedPath: () => [{ dataset }], stopPropagation() {}, detail: 1 });

test("sizes: GiB sensors to bytes, and back in the largest unit", () => {
  assert.equal(im.toBytes("2", "GiB"), 2 * 1024 ** 3);
  assert.equal(im.toBytes("3725.29", "GiB"), 3725.29 * 1024 ** 3);
  assert.equal(im.toBytes("12,5", "kB"), 12500);
  assert.equal(im.toBytes("n/a", "GiB"), null);
  assert.equal(im.fmtSize(3725.29 * 1024 ** 3, "en"), "3.64 TiB");
  assert.equal(im.fmtSize(612.4 * 1024 ** 3, "fr"), "612 GiB");
});

test("the server and its parts are found from the registries, by translation key", () => {
  const m = im.resolve(makeHass(), {});
  assert.equal(m.name, "Family photos");
  assert.equal(m.url, "https://photos.example.com");
  same(m.parts, {
    size: "sensor.photos_taille_du_disque",
    avail: "sensor.photos_disque_disponible",
    used: "sensor.photos_disque_utilise",
    usage: "sensor.photos_utilisation_du_disque",
    photos: "sensor.photos_nombre_de_photos",
    videos: "sensor.photos_nombre_de_videos",
    by_photos: "sensor.photos_disque_photos",
    by_videos: "sensor.photos_disque_videos",
    update: "update.photos_version",
  });
});

test("no Immich entity: no server, and the card says so", async () => {
  const hass = makeHass();
  hass.entities = {};
  assert.equal(im.resolve(hass, {}), null);
  const card = new ImmichCard();
  card.setConfig({});
  card.hass = hass;
  assert.match(card.shadowRoot.innerHTML, /no Immich server found/);
});

test("`entities` replaces a part found", () => {
  const m = im.resolve(makeHass(), { entities: { photos: "sensor.other" } });
  assert.equal(m.parts.photos, "sensor.other");
  assert.equal(m.parts.videos, "sensor.photos_nombre_de_videos");
});

test("status: ok, update, full disk, offline", () => {
  const st = (v, o) => im.serverState(makeHass(v), im.resolve(makeHass(v), {}), o).status;
  assert.equal(st("default"), "ok");
  assert.equal(st("update"), "update");
  assert.equal(st("full"), "full");
  assert.equal(st("default", { warning: 40, critical: 90 }), "high");
  assert.equal(st("offline"), "offline");
});

test("the disk is completed from what the integration gives", () => {
  const hass = makeHass();
  delete hass.states["sensor.photos_disque_utilise"];
  delete hass.states["sensor.photos_utilisation_du_disque"];
  const s = im.serverState(hass, im.resolve(hass, {}));
  assert.ok(Math.abs(s.used / 1024 ** 3 - 1584.69) < 0.01);
  assert.ok(Math.abs(s.usage - 42.54) < 0.01);
});

test("a disk known only by its size has no usage: no 0 %, no status from it", () => {
  const hass = makeHass("full");
  for (const id of ["sensor.photos_disque_utilise", "sensor.photos_disque_disponible", "sensor.photos_utilisation_du_disque"]) delete hass.states[id];
  const s = im.serverState(hass, im.resolve(hass, {}));
  assert.equal(s.usage, null);
  assert.equal(s.status, "ok");
});

test("the critical level is never below the warning level", () => {
  const hass = makeHass("full");
  assert.equal(im.serverState(hass, im.resolve(hass, {}), { warning: 95, critical: 50 }).status, "ok");
});

test("two user accounts on the same server make one server", () => {
  const hass = makeHass();
  const [devId] = Object.keys(hass.devices);
  hass.devices = { ...hass.devices, other: { ...hass.devices[devId], id: "other", configuration_url: `${hass.devices[devId].configuration_url}/` } };
  const extra = Object.fromEntries(Object.entries(hass.entities).filter(([, e]) => e.device_id === devId).map(([id, e]) => [`${id}_2`, { ...e, entity_id: `${id}_2`, device_id: "other" }]));
  hass.entities = { ...hass.entities, ...extra };
  assert.equal(im.imServerDevices(hass).length, 1);
});

test("full card: counts, disk, version", async () => {
  const { html } = await mount();
  const h = html();
  assert.match(h, /Family photos/);
  assert.match(h, /51,340/);
  assert.match(h, /48,213 photos/);
  assert.match(h, /3,127 videos/);
  assert.match(h, /1.55 TiB of 3.64 TiB used · 43%/);
  assert.match(h, /Version v3.4.2/);
  assert.match(h, /Up to date/);
  assert.match(h, /https:\/\/photos.example.com/);
});

test("in French", async () => {
  const { html } = await mount({}, "default", ImmichCard, { language: "fr" });
  assert.match(html(), /48 213 photos/);
  assert.match(html(), /En ligne/);
});

test("update: the pill, and the release notes when the entity cannot install", async () => {
  const { html } = await mount({}, "update");
  assert.match(html(), /v3.5.0 available/);
  assert.match(html(), /releases\/tag\/v3.5.0/);
  assert.doesNotMatch(html(), /data-action="install"/);
});

test("only http(s) addresses become links", async () => {
  const { card, hass, html } = await mount({ url: "javascript:alert(1)" }, "update");
  hass.states["update.photos_version"].attributes.release_url = "javascript:alert(2)";
  card.hass = { ...hass };
  await new Promise((r) => setTimeout(r, 0));
  assert.doesNotMatch(html(), /javascript:/);
  assert.doesNotMatch(html(), /data-action="open"/);
});

test("update: an entity that can install gets the button, which calls update.install", async () => {
  const { card, hass } = await mount({}, "update");
  hass.states["update.photos_version"] = { ...hass.states["update.photos_version"], attributes: { ...hass.states["update.photos_version"].attributes, supported_features: 1 } };
  card._lastDeps = null;
  card.hass = { ...hass };
  assert.match(card.shadowRoot.innerHTML, /data-action="install"/);
  click(card, { action: "install" });
  same(hass.calls, [["update", "install", { entity_id: "update.photos_version" }]]);
});

test("offline: the card still draws, grey", async () => {
  const { html } = await mount({}, "offline");
  assert.match(html(), /Offline/);
  assert.match(html(), /Server unreachable/);
});

test("options hide the sections", async () => {
  const { html } = await mount({ show_stats: false, show_storage: false, show_server: false, illustration: false });
  assert.doesNotMatch(html(), /class="hero"/);
  assert.doesNotMatch(html(), /class="bar/);
  assert.doesNotMatch(html(), /Version/);
  assert.doesNotMatch(html(), /class="banner/);
});

test("mini card: photos, videos, free space; the zoom shows the full card", async () => {
  const { card, html } = await mount({}, "default", ImmichMiniCard);
  assert.match(html(), /48,213/);
  assert.match(html(), /2.09 TiB free/);
  assert.doesNotMatch(html(), /Version/);
  click(card, { action: "zoom" });
  assert.match(card.shadowRoot.innerHTML, /Version v3.4.2/);
});

test("every language has the English keys and placeholders", () => {
  const en = im.STRINGS.en;
  for (const [lang, table] of Object.entries(im.STRINGS)) {
    same(Object.keys(table), Object.keys(en), `${lang}: keys`);
    for (const [k, v] of Object.entries(en)) {
      const ph = (s) => (String(s).match(/\{\w+\}/g) || []).sort();
      same(ph(table[k]), ph(v), `${lang}.${k}: placeholders`);
    }
  }
  assert.equal(im.LANGUAGES.length, Object.keys(im.STRINGS).length);
});
