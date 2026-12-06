// ---------------------------------------------------------------------------
// Cards
// ---------------------------------------------------------------------------
import { DISK_CRITICAL, DISK_WARNING } from "./core.js";
import { ICONS, clamp, esc, moreInfo, svgIcon } from "./helpers.js";
import { BASE_STYLE, MINI_STYLE } from "./styles.js";
import { CardBase, withMini } from "./card-base.js";
import { CLS, fmtCount, fmtSize, resolve, serverState } from "./discovery.js";
import { IMMICH_STYLE, art } from "./styles-2.js";
import { IM_BANNER_STYLE, IM_PETALS, imIsNight, imSceneSvg } from "./illustrated-header.js";

export let imUid = 0;
// The Immich logo, in its colors, as a small white badge on the header icon (the brand of the integration).
export const imBrandBadge = () =>
  `<span class="im-brand" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false">${IM_PETALS.map(([d, c]) => `<path d="${d}" fill="${c}"/>`).join("")}</svg></span>`;
// Only web addresses become links: an http(s) URL from the configuration, the device or the update entity.
export const imSafeUrl = (u) => (/^https?:\/\//i.test(String(u || "")) ? String(u) : "");

export class ImmichCard extends CardBase {
  static getConfigElement() {
    return document.createElement("immich-card-editor");
  }

  getCardSize() {
    return 5;
  }

  _build() {
    return resolve(this._hass, this._config);
  }

  _entityIds(m) {
    return Object.values(m.parts).filter(Boolean);
  }

  _emptyKey(m) {
    return m ? null : "no_data";
  }

  // The model may be null (no server): the base card names the message.
  _ready() {
    if (!this._hass?.entities || !this._hass?.devices) return { error: this._errorCard("no_registry") };
    const m = this._resolve();
    return m ? { m } : { error: this._errorCard("no_data") };
  }

  _resolve() {
    const h = this._hass;
    if (!h?.entities || !h?.devices) return null;
    return super._resolve();
  }

  _now(m) {
    const c = this._config;
    return serverState(this._hass, m, { warning: Number(c.disk_warning) || DISK_WARNING, critical: Number(c.disk_critical) || DISK_CRITICAL });
  }

  _size(b) {
    return b === null || b === undefined ? "–" : fmtSize(b, this._locale());
  }

  _count(n) {
    return n === null || n === undefined ? "–" : fmtCount(n, this._locale());
  }

  _pct(v) {
    return new Intl.NumberFormat(this._locale(), { style: "percent", maximumFractionDigits: 0 }).format(v / 100);
  }

  _statusText(s) {
    if (s.status === "update") return this._t("update_to", { version: s.latest });
    return this._t(`st_${s.status}`);
  }

  // The subtitle: how many photos and videos, and the version (or nothing while offline).
  _sub(s) {
    if (s.status === "offline") return this._t("unreachable");
    const total = (s.photos || 0) + (s.videos || 0);
    return [s.photos !== null || s.videos !== null ? this._t("n_items", { n: this._count(total) }) : "", s.installed].filter(Boolean).join(" · ");
  }

  // The illustrated banner (`illustration: false`: the classic header, with the status chip). The round icon opens the
  // Immich web interface (`url`, else the device's configuration URL), the pill the entity it is about.
  _head(m, s, sub) {
    const c = this._config;
    const title = c.title || m.name || "Immich";
    const cls = CLS[s.status];
    const chipEntity = s.status === "update" ? m.parts.update : s.status === "high" || s.status === "full" ? m.parts.usage || m.parts.avail : m.parts.photos;
    const chip = { cls, text: this._statusText(s), entity: chipEntity };
    const url = imSafeUrl(c.url || m.url);
    const iconAttrs = url ? ` role="button" tabindex="0" data-action="open" title="${esc(this._t("open_web"))}" aria-label="${esc(this._t("open_web"))}"` : "";
    if (c.illustration === false) {
      const head = this._header({ icon: ICONS.photos, cls, title, sub, chip }).replace(/(<div class="type-icon[^>]*>[\s\S]*?<\/svg>)/, `$1${imBrandBadge()}`);
      return url ? head.replace('<div class="type-icon', `<div${iconAttrs} class="clickable type-icon`) : head;
    }
    this._uid ??= ++imUid;
    const pill = `<span class="chip ${cls}${chip.entity ? " clickable" : ""}"${moreInfo(chip.entity)} title="${esc(chip.text)}" aria-label="${esc(chip.text)}"><span class="dot"></span><span class="chip-text">${esc(chip.text)}</span></span>`;
    return `<div class="banner${imIsNight(this._hass, c) ? " night" : ""}">${imSceneSvg(s.status, s.usage, this._uid)}<div class="im-ground" aria-hidden="true"></div>
      <div class="htext"><div class="type-icon ${cls}${url ? " clickable" : ""}"${iconAttrs}>${svgIcon(ICONS.photos)}${imBrandBadge()}</div>
        <div class="titles"><div class="tline"><div class="name">${esc(title)}</div>${pill}</div>${sub ? `<div class="sub">${esc(sub)}</div>` : ""}</div></div>${this._zoomButton()}</div>`;
  }

  _bannerStyle() {
    return this._config.illustration === false ? "" : IM_BANNER_STYLE;
  }

  _diskCls(s) {
    return s.status === "full" || s.status === "high" ? CLS[s.status] : "accent";
  }

  // The disk line: "3.3 TiB of 7 TiB used · 47 %".
  _diskText(s) {
    if (s.used === null && s.usage === null) return this._t("disk_unknown");
    const parts = [];
    if (s.used !== null && s.size !== null) parts.push(this._t("used_of", { used: this._size(s.used), size: this._size(s.size) }));
    if (s.usage !== null) parts.push(this._pct(s.usage));
    return parts.join(" · ");
  }

  _hero(m, s) {
    const line = (cls, icon, text, entity) => `<div class="line ${cls}${entity ? " clickable" : ""}"${moreInfo(entity)}>${svgIcon(icon)}<span>${esc(text)}</span></div>`;
    const total = s.photos === null && s.videos === null ? null : (s.photos || 0) + (s.videos || 0);
    const big =
      s.status === "offline"
        ? `<div class="big crit">${svgIcon(ICONS.offline)}<b>${esc(this._t("st_offline"))}</b></div>`
        : `<div class="big ok">${svgIcon(ICONS.photos)}<b>${esc(this._count(total))}</b><span>${esc(this._t("memories"))}</span></div>`;
    const lines = [
      line("", ICONS.photo, this._t("n_photos", { n: this._count(s.photos) }), m.parts.photos),
      line("", ICONS.video, this._t("n_videos", { n: this._count(s.videos) }), m.parts.videos),
      line(this._diskCls(s) === "accent" ? "" : this._diskCls(s), ICONS.disk, this._diskText(s), m.parts.usage || m.parts.used),
    ];
    if (s.update) lines.push(line("active", ICONS.upgrade, this._t("update_to", { version: s.latest }), m.parts.update));
    return `<div class="hero"><div class="hero-art">${art(s.status)}</div><div class="hero-body">${big}${lines.join("")}</div></div>`;
  }

  // The disk: one bar (photos, videos and the rest when the integration gives them, else the used space), its legend.
  _storage(m, s) {
    if (s.size === null && s.usage === null) return `<div class="empty">${esc(this._t("disk_unknown"))}</div>`;
    const size = s.size || 0;
    const w = (b) => (size ? clamp((b / size) * 100, 0, 100) : 0);
    let segs;
    const legend = [];
    const sw = (color) => `<i class="sw" style="background:${color}"></i>`;
    if (size && s.used !== null && (s.byPhotos !== null || s.byVideos !== null)) {
      const other = Math.max(0, s.used - (s.byPhotos || 0) - (s.byVideos || 0));
      segs = `<i class="seg-photos" style="width:${w(s.byPhotos || 0).toFixed(2)}%"></i><i class="seg-videos" style="width:${w(s.byVideos || 0).toFixed(2)}%"></i><i class="seg-other" style="width:${w(other).toFixed(2)}%"></i>`;
      if (s.byPhotos !== null) legend.push(`<span>${sw("var(--im-accent)")}${esc(this._t("photos"))} <b>${esc(this._size(s.byPhotos))}</b></span>`);
      if (s.byVideos !== null) legend.push(`<span>${sw("color-mix(in srgb, var(--im-accent) 55%, #fff)")}${esc(this._t("videos"))} <b>${esc(this._size(s.byVideos))}</b></span>`);
      legend.push(`<span>${sw("color-mix(in srgb, var(--primary-text-color) 30%, transparent)")}${esc(this._t("other"))} <b>${esc(this._size(other))}</b></span>`);
    } else {
      const pct = s.usage !== null ? s.usage : w(s.used || 0);
      segs = `<i class="seg-used ${this._diskCls(s)}" style="width:${clamp(pct, 0, 100).toFixed(2)}%"></i>`;
      if (s.used !== null) legend.push(`<span>${sw("var(--c, var(--im-accent))")}${esc(this._t("used"))} <b>${esc(this._size(s.used))}</b></span>`);
    }
    if (s.avail !== null) legend.push(`<span>${sw("color-mix(in srgb, var(--primary-text-color) 10%, transparent)")}${esc(this._t("free"))} <b>${esc(this._size(s.avail))}</b></span>`);
    const target = m.parts.usage || m.parts.used || m.parts.size;
    return `<div class="${this._diskCls(s)}"><div class="bar clickable"${moreInfo(target)} role="img" aria-label="${esc(this._diskText(s))}">${segs}</div><div class="legend">${legend.join("")}</div></div>`;
  }

  // The server: its version, up to date or with the update waiting, and what can be done about it.
  _server(m, s) {
    const c = this._config;
    let btn = "";
    if (s.update && c.show_update !== false) {
      if (s.canInstall) {
        const label = s.installing ? this._t("installing") : this._t("install");
        btn = `<button class="btn${s.installing ? " active" : " primary"}" data-action="install"${s.installing ? " disabled" : ""} title="${esc(label)}" aria-label="${esc(label)}">${svgIcon(
          ICONS.upgrade,
          s.installing ? "turn" : "",
        )}<span>${esc(label)}</span></button>`;
      } else if (imSafeUrl(s.releaseUrl)) {
        btn = `<a class="btn" href="${esc(imSafeUrl(s.releaseUrl))}" target="_blank" rel="noopener noreferrer">${svgIcon(ICONS.open)}<span>${esc(this._t("release_notes"))}</span></a>`;
      }
    }
    const cls = s.update ? "active" : s.status === "offline" ? "crit" : "ok";
    const state = s.status === "offline" ? this._t("st_offline") : s.update ? this._t("update_to", { version: s.latest }) : this._t("up_to_date");
    const rows = [
      `<div class="row"><div class="row-icon ${cls}">${svgIcon(ICONS.tag)}</div><div class="row-text clickable"${moreInfo(m.parts.update)}><div class="row-name">${esc(
        s.installed ? this._t("version", { version: s.installed }) : this._t("version_unknown"),
      )}</div><div class="row-state ${cls}">${esc(state)}</div></div>${btn}</div>`,
    ];
    const url = imSafeUrl(c.url || m.url);
    if (url) {
      rows.push(
        `<div class="row"><div class="row-icon idle">${svgIcon(ICONS.immich)}</div><div class="row-text"><div class="row-name">${esc(this._t("web_ui"))}</div><div class="row-state">${esc(
          url.replace(/^https?:\/\//, "").replace(/\/$/, ""),
        )}</div></div><a class="btn" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${svgIcon(ICONS.open)}<span>${esc(this._t("open"))}</span></a></div>`,
      );
    }
    return `<div class="rows">${rows.join("")}</div>`;
  }

  _render() {
    const { m, error } = this._ready();
    if (error) return error;
    const c = this._config;
    const s = this._now(m);
    const parts = [];
    if (c.show_stats !== false) parts.push(this._hero(m, s));
    if (c.show_storage !== false) parts.push(this._section("storage", ICONS.disk, this._t("storage"), s.usage !== null ? this._pct(s.usage) : "", this._storage(m, s)));
    if (c.show_server !== false) parts.push(this._section("server", ICONS.server, this._t("server"), "", this._server(m, s)));
    return `<style>${BASE_STYLE}${IMMICH_STYLE}${this._bannerStyle()}</style>
      <ha-card>
        ${this._head(m, s, this._sub(s))}
        ${parts.length ? `<div class="content">${parts.join("")}</div>` : ""}
      </ha-card>`;
  }

  _action(action) {
    const m = this._resolve();
    if (!m) return false;
    if (action === "open") {
      const url = imSafeUrl(this._config.url || m.url);
      if (url) window.open(url, "_blank", "noopener");
      return true;
    }
    if (action === "install" && m.parts.update) {
      this._call("update", "install", { entity_id: m.parts.update });
      return true;
    }
    return false;
  }
}

export class ImmichMiniCard extends withMini(ImmichCard) {
  static getConfigElement() {
    return document.createElement("immich-mini-card-editor");
  }

  _renderMini() {
    const { m, error } = this._ready();
    if (error) return error;
    const s = this._now(m);
    const line = (cls, icon, label, value, entity) =>
      `<div class="line ${cls}${entity ? " clickable" : ""}"${moreInfo(entity)}>${svgIcon(icon)}<span>${esc(label)}</span><span class="num">${esc(value)}</span></div>`;
    const dcls = this._diskCls(s);
    const lines = [
      line("", ICONS.photo, this._t("photos"), this._count(s.photos), m.parts.photos),
      line("", ICONS.video, this._t("videos"), this._count(s.videos), m.parts.videos),
      line(dcls === "accent" ? "" : dcls, ICONS.disk, s.avail !== null ? this._t("free_of", { free: this._size(s.avail) }) : this._t("storage"), s.usage !== null ? this._pct(s.usage) : "–", m.parts.usage || m.parts.avail),
    ].join("");
    const bar = s.usage !== null ? `<div class="${dcls}"><div class="bar"><i class="seg-used" style="width:${clamp(s.usage, 0, 100).toFixed(2)}%"></i></div></div>` : "";
    return `<style>${BASE_STYLE}${IMMICH_STYLE}${MINI_STYLE}${this._bannerStyle()}</style>
      <ha-card>
        ${this._head(m, s, "")}
        <div class="content mini">
          <div class="mini-art">${art(s.status)}</div>
          <div class="info">${lines}${bar}</div>
        </div>
      </ha-card>`;
  }
}
