// ---------------------------------------------------------------------------
// Styles
// ---------------------------------------------------------------------------
import { imFlower } from "./illustrated-header.js";

// The illustration of the hero: three prints fanned out, the top one with Immich's flower, and a badge with the
// status. Colors come from the theme so that it reads in light and dark modes.
export const art = (status) => {
  const badge =
    {
      offline: '<circle cx="100" cy="82" r="11" fill="var(--im-crit)"/><path d="M100 76 v7 M100 87 v.5" stroke="#fff" stroke-width="3" stroke-linecap="round"/>',
      full: '<circle cx="100" cy="82" r="11" fill="var(--im-crit)"/><path d="M100 76 v7 M100 87 v.5" stroke="#fff" stroke-width="3" stroke-linecap="round"/>',
      high: '<circle cx="100" cy="82" r="11" fill="var(--im-warn)"/><path d="M100 76 v7 M100 87 v.5" stroke="#fff" stroke-width="3" stroke-linecap="round"/>',
      update: '<circle cx="100" cy="82" r="11" fill="var(--im-active)"/><path d="M100 87 v-10 M95.5 81.5 l4.5 -4.5 l4.5 4.5" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
      ok: '<circle cx="100" cy="82" r="11" fill="var(--im-ok)"/><path d="M95 82 l3.5 3.5 l6.5 -7" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    }[status] || "";
  const print = (rot, x, y, inner) =>
    `<g transform="rotate(${rot} ${x + 26} ${y + 30})"><rect x="${x}" y="${y}" width="52" height="60" rx="3" fill="var(--im-paper)" stroke="var(--im-paper-line)" stroke-width="1.5"/>${inner}</g>`;
  const off = status === "offline" ? ' class="off"' : "";
  return `<svg viewBox="0 0 120 100" aria-hidden="true"><g${off}>
    ${print(-14, 14, 22, '<rect x="19" y="27" width="42" height="38" rx="1.5" fill="color-mix(in srgb, var(--im-ok) 35%, var(--im-paper))"/><path d="M19 65 L32 48 L40 56 L47 50 L61 65Z" fill="var(--im-ok)"/>')}
    ${print(10, 52, 20, '<rect x="57" y="25" width="42" height="38" rx="1.5" fill="color-mix(in srgb, var(--im-active) 30%, var(--im-paper))"/><path d="M72 37 L82 44 L72 51Z" fill="var(--im-active)"/>')}
    ${print(-2, 32, 14, `<rect x="37" y="19" width="42" height="38" rx="1.5" fill="var(--im-photo-bg)"/>${imFlower(46, 26, 1)}`)}
    </g>${badge}</svg>`;
};

export const IMMICH_STYLE = `
  :host { --im-paper: var(--card-background-color, #fff); --im-paper-line: color-mix(in srgb, var(--primary-text-color) 22%, transparent);
          --im-photo-bg: color-mix(in srgb, var(--primary-text-color) 6%, var(--card-background-color, #fff)); }
  svg .off { filter: grayscale(1); opacity: .6; }
  .type-icon .im-brand { position: absolute; right: -3px; bottom: -3px; width: 18px; height: 18px; border-radius: 50%; background: #fff;
          display: grid; place-items: center; box-shadow: 0 0 0 1px rgba(0,0,0,.08); }
  .type-icon .im-brand svg { width: 12px; height: 12px; }
  .big b { letter-spacing: -.01em; }
  /* The disk bar: photos, videos and the rest of the used space, then the free space. */
  .bar { position: relative; display: flex; height: 10px; border-radius: 5px; overflow: hidden; background: color-mix(in srgb, var(--primary-text-color) 10%, transparent); }
  .bar > i { display: block; height: 100%; }
  .bar .seg-photos { background: var(--im-accent); } .bar .seg-videos { background: color-mix(in srgb, var(--im-accent) 55%, #fff); }
  .bar .seg-used { background: var(--c, var(--im-accent)); }
  .bar .seg-other { background: color-mix(in srgb, var(--primary-text-color) 30%, transparent); }
  .legend { display: flex; flex-wrap: wrap; gap: 4px 14px; margin-top: 8px; font-size: 12px; color: var(--secondary-text-color); }
  .legend span { display: inline-flex; align-items: center; gap: 5px; white-space: nowrap; }
  .legend .sw { width: 8px; height: 8px; border-radius: 2px; flex: none; }
  .legend b { font-weight: 500; color: var(--primary-text-color); font-variant-numeric: tabular-nums; }
  .row .btn { flex: none; }
  a.btn { text-decoration: none; }
  .mini-art { flex: none; width: 84px; }
  .mini-art svg { width: 84px; height: auto; display: block; }
  .mini .line .num { flex: none; margin-left: auto; }
  .mini .bar { height: 6px; margin-top: 2px; }
  .btn .icon.turn { animation: im-spin 1.2s linear infinite; }
  @keyframes im-spin { to { transform: rotate(360deg); } }
  @container (max-width: 300px) {
    .hero-art { width: 64px; }
    .big { flex-wrap: wrap; row-gap: 2px; }
    .big b { font-size: 24px; }
    .big span { white-space: normal; flex-basis: 100%; }
    .row { gap: 8px; }
    .row .btn span { display: none; }
    .row .btn { width: 36px; height: 36px; padding: 0; border-radius: 50%; }
  }
  @container (max-width: 200px) {
    .hero-art, .mini-art { display: none; }
  }
`;
