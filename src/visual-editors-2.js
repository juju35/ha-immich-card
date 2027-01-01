// ---------------------------------------------------------------------------
// Visual editors
// ---------------------------------------------------------------------------
import { VERSION } from "./core.js";
import { imServerDevices } from "./discovery.js";
import { devName, t } from "./helpers.js";
import { EditorBase } from "./visual-editors.js";
import { register } from "./register.js";
import { ImmichCard, ImmichMiniCard } from "./cards.js";

export class ImmichCardEditor extends EditorBase {
  static get toggles() {
    return [
      ["illustration", true],
      ["animations", true],
      ["show_title", true],
      ["show_subtitle", true],
      ["show_stats", true],
      ["show_storage", true],
      ["show_server", true],
      ["show_update", true],
    ];
  }

  static get sections() {
    return ["storage", "server"];
  }

  static get defaults() {
    return { illustration_theme: "auto", disk_warning: 80, disk_critical: 90 };
  }

  // The Immich servers known to Home Assistant, for the server list (several Immich entries).
  _servers() {
    if (!this._hass?.entities) return [];
    return imServerDevices(this._hass).map(({ device_id, d }) => ({ value: device_id, label: devName(d) || "Immich" }));
  }

  _schemaKey() {
    return this._servers()
      .map((s) => s.value)
      .join(",");
  }

  _fields() {
    const tr = (k) => t(this._hass, this._config, k);
    const servers = this._servers();
    return [
      ...(servers.length > 1 ? [{ name: "server", selector: { select: { mode: "dropdown", options: servers } } }] : []),
      { name: "url", selector: { text: { type: "url" } } },
      { name: "disk_warning", selector: { number: { min: 1, max: 100, mode: "box", unit_of_measurement: "%" } } },
      { name: "disk_critical", selector: { number: { min: 1, max: 100, mode: "box", unit_of_measurement: "%" } } },
      { name: "illustration_theme", selector: { select: { mode: "dropdown", options: ["auto", "day", "night"].map((value) => ({ value, label: tr(`theme_${value}`) })) } } },
    ];
  }
}

// The mini card's detail view is the full card: its editor offers the full card's options, plus the detail button.
export class ImmichMiniCardEditor extends ImmichCardEditor {
  static get toggles() {
    return [...ImmichCardEditor.toggles, ["zoom", true]];
  }
}

register(
  [
    ["immich-card", ImmichCard, { name: "Immich Card", description: "Your Immich photo server: photos and videos, disk space, version and update." }],
    ["immich-mini-card", ImmichMiniCard, { name: "Immich Mini Card", description: "Compact Immich: photos, videos and free space at a glance, with a detail button." }],
    ["immich-card-editor", ImmichCardEditor],
    ["immich-mini-card-editor", ImmichMiniCardEditor],
  ],
  "https://github.com/juju35/ha-immich-card",
);

console.info(`%c IMMICH-CARD %c v${VERSION} `, "color: white; background: #4250af; font-weight: 700;", "color: #4250af; background: white; font-weight: 700;");
