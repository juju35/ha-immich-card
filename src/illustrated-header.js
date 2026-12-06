// ---------------------------------------------------------------------------
// Illustrated header
// ---------------------------------------------------------------------------

// The banner: the title on the left, over the wall of a living room; on the right (a 200 × 80 picture drawn to the
// right edge, its empty left part cropped on a narrow card) a gallery wall — a big frame whose picture changes like a
// slideshow (a mountain, the sea, a flower), a portrait and a video — and the Immich server standing on the floor,
// its four petals on the front and its disk gauge at the bottom. Its state: online (the slideshow runs, a green
// light), update (a blue arrow over the server), high or full disk (an amber or red mark, the gauge in that color),
// offline (the frames grey and still, a red light blinking). A 10 px floor strip runs edge to edge under it.

// Night picture: forced by illustration_theme, else Home Assistant's dark mode alone.
export const imIsNight = (hass, config) => {
  const theme = config?.illustration_theme;
  if (theme === "night") return true;
  if (theme === "day") return false;
  return !!hass?.themes?.darkMode;
};

// The four petals of Immich's mark (24 × 24), each in its own color.
export const IM_PETALS = [
  ["M12,2.2C13.9,2.2 15.3,3.8 15.3,5.6C15.3,7.3 14.3,9 12,11.2C9.7,9 8.7,7.3 8.7,5.6C8.7,3.8 10.1,2.2 12,2.2Z", "#fa2921"],
  ["M21.8,12C21.8,13.9 20.2,15.3 18.4,15.3C16.7,15.3 15,14.3 12.8,12C15,9.7 16.7,8.7 18.4,8.7C20.2,8.7 21.8,10.1 21.8,12Z", "#ffb400"],
  ["M12,21.8C10.1,21.8 8.7,20.2 8.7,18.4C8.7,16.7 9.7,15 12,12.8C14.3,15 15.3,16.7 15.3,18.4C15.3,20.2 13.9,21.8 12,21.8Z", "#18c249"],
  ["M2.2,12C2.2,10.1 3.8,8.7 5.6,8.7C7.3,8.7 9,9.7 11.2,12C9,14.3 7.3,15.3 5.6,15.3C3.8,15.3 2.2,13.9 2.2,12Z", "#1e83f7"],
];
export const imFlower = (x, y, scale, cls = "") =>
  `<g class="im-flower ${cls}" transform="translate(${x} ${y}) scale(${scale})">${IM_PETALS.map(([d, c]) => `<path d="${d}" fill="${c}"/>`).join("")}</g>`;

// `state`: ok, update, high, full or offline; `usage` (0..100 or null) fills the gauge; `uid` keeps each card's ids
// apart on a page with several cards.
export const imSceneSvg = (state, usage, uid) => {
  const slides = [
    // a mountain under the sun
    '<rect x="105" y="11" width="42" height="32" fill="#bfe3f7"/><circle cx="138" cy="18" r="3.4" fill="#ffc940"/><path d="M105 43 L119 24 L127 33 L133 27 L147 43Z" fill="#5c9e6e"/><path d="M119 24 L123 29.5 L116 28Z" fill="#fff"/>',
    // the sea at sunset
    '<rect x="105" y="11" width="42" height="32" fill="#ffd3a8"/><circle cx="126" cy="31" r="6" fill="#ff8a5b"/><rect x="105" y="31" width="42" height="12" fill="#4a90c8"/><path d="M109 35h8M122 38h10M136 35h7" stroke="#cfe6f7" stroke-width="1" stroke-linecap="round"/>',
    // a flower: Immich's own
    `<rect x="105" y="11" width="42" height="32" fill="#f3eee6"/>${imFlower(117, 17, 0.75)}`,
  ]
    .map((s, i) => `<g class="im-slide" style="animation-delay:-${(i * 1.2).toFixed(1)}s">${s}</g>`)
    .join("");
  const pct = usage === null || usage === undefined ? 0 : Math.max(0, Math.min(100, usage));
  const gauge = (24 * pct) / 100;
  const mark = (cls, x, y) => `<g class="im-mark ${cls}" transform="translate(${x} ${y})"><circle r="6.5"/><path class="im-mark-line" d="M0 -3.2v3.6M0 2.8v.3"/></g>`;
  const badge =
    {
      update: '<g class="im-mark active im-bob" transform="translate(184 53)"><circle r="6.5"/><path class="im-mark-line" d="M0 3V-3M-2.6 -.4L0 -3L2.6 -.4"/></g>',
      high: mark("warn", 184, 53),
      full: mark("crit", 184, 53),
      offline: mark("crit blink", 184, 53),
    }[state] || "";
  return `<svg class="im-scene ${state}" viewBox="0 0 200 80" preserveAspectRatio="xMaxYMax slice" aria-hidden="true" focusable="false">
    <defs><clipPath id="im-pic-${uid}"><rect x="105" y="11" width="42" height="32"/></clipPath></defs>
    <path class="im-lamp-light" d="M118 5 L134 5 L150 46 L102 46Z"/>
    <rect class="im-lamp" x="118" y="3" width="16" height="3" rx="1.5"/>
    <rect class="im-frame" x="102" y="8" width="48" height="38" rx="1.5"/>
    <g class="im-pics" clip-path="url(#im-pic-${uid})">${slides}</g>
    <rect class="im-frame" x="156" y="12" width="18" height="22" rx="1.2"/>
    <g class="im-pics"><rect x="158" y="14" width="14" height="18" fill="#d9c7f2"/><circle cx="165" cy="20.5" r="3" fill="#8a6fc4"/><path d="M159 32 a6 5.5 0 0 1 12 0Z" fill="#8a6fc4"/></g>
    <rect class="im-frame" x="178" y="32" width="18" height="14" rx="1.2"/>
    <g class="im-pics"><rect x="180" y="34" width="14" height="10" fill="#3d4a5c"/><path d="M185.5 36.5 L190 39 L185.5 41.5Z" fill="#fff"/></g>
    <rect class="im-server" x="150" y="52" width="34" height="28" rx="3"/>
    <rect class="im-face" x="153" y="55" width="28" height="17" rx="2"/>
    ${imFlower(161, 56.5, 0.5, "im-logo")}
    <circle class="im-led" cx="178" cy="58" r="1.3"/>
    <rect class="im-gauge-track" x="155" y="75" width="24" height="2.4" rx="1.2"/><rect class="im-gauge ${state}" x="155" y="75" width="${gauge.toFixed(1)}" height="2.4" rx="1.2"/>
    ${badge}
  </svg>`;
};

export const IM_BANNER_STYLE = `
  .banner { position: relative; overflow: hidden; height: 90px; --g: 10px; --sw: min(200px, max(104px, 42%));
            background: #efe9e1; color: #2a2118; }
  .banner.night { background: #262430; color: #fff; }
  .im-scene { position: absolute; right: 0; bottom: var(--g); height: calc(100% - var(--g)); width: var(--sw); }
  .im-ground { position: absolute; left: 0; right: 0; bottom: 0; height: var(--g); background: #b08a64; box-shadow: inset 0 2px 0 #c49d77; }
  .night .im-ground { background: #4a3a2c; box-shadow: inset 0 2px 0 #5a4837; }
  .htext { position: absolute; z-index: 1; left: 12px; top: 0; bottom: var(--g); right: calc(var(--sw) + 4px); display: flex; align-items: center; gap: 10px; min-width: 0; }
  .htext .titles { flex: 1 1 0; align-self: stretch; min-width: 0; display: grid; grid-template-columns: minmax(0, 1fr);
                   align-content: center; row-gap: 2px; }
  /* The status pill right after the title, its whole label on one line, while the title stays whole beside it
     (measured by the card, see _fitPill); otherwise on its own line under a one-line subtitle, and with its dot alone
     when even that does not fit the header. */
  .tline { display: flex; align-items: center; gap: 8px; min-width: 0; }
  .tline > .name { flex: 0 1 auto; min-width: 0; }
  .tline > .chip { flex: none; max-width: none; }
  .tline > .chip .chip-text { white-space: nowrap; overflow: visible; }
  .htext .titles.below { display: grid; grid-template-columns: minmax(0, 1fr); align-content: center; }
  .htext .titles.below > .tline { display: contents; }
  .htext .titles.below > .tline > .chip { order: 3; justify-self: start; align-self: start; margin-top: 3px; }
  .htext .titles.below > .sub { order: 2; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .htext .titles.dot-only > .tline { display: flex; }
  .htext .titles.dot-only > .tline > .chip { order: 0; margin-top: 0; align-self: center; padding: 4px; }
  .htext .titles.dot-only > .tline > .chip .chip-text { display: none; }
  .banner .chip { margin: 0; padding: 1px 8px; border-radius: 12px; font-size: 11px; font-weight: 500; line-height: 16px;
                  background: color-mix(in srgb, var(--c) 18%, rgba(255,255,255,.78)); color: color-mix(in srgb, var(--c) 45%, #2a2118); }
  .banner.night .chip { background: color-mix(in srgb, var(--c) 30%, rgba(20,16,30,.55)); color: color-mix(in srgb, var(--c) 35%, #ffffff); }
  .banner .chip .dot { width: 7px; height: 7px; }
  @container im-card (max-width: 200px) { .banner .chip { padding: 4px; } .banner .chip .chip-text { display: none; } }
  .htext .name { font-size: 16px; font-weight: 500; }
  .htext .sub { font-size: 13px; color: #6b5a48; }
  .night .htext .sub { color: rgba(255,255,255,.78); }
  .banner .type-icon { background: rgba(255,255,255,.62); box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--im-tint) 22%, transparent); }
  .banner .type-icon .icon { fill: color-mix(in srgb, var(--im-tint) 82%, #2a2118); }
  .banner.night .type-icon { background: rgba(255,255,255,.12); box-shadow: inset 0 0 0 1px rgba(255,255,255,.14); }
  .banner.night .type-icon .icon { fill: color-mix(in srgb, var(--im-tint) 72%, #fff); }
  .banner .zoom { position: absolute; z-index: 2; top: 5px; right: 5px; margin: 0; width: 24px; height: 24px; color: #5a4837; background: rgba(255,255,255,.55);
                  box-shadow: inset 0 0 0 1px rgba(255,255,255,.7); -webkit-backdrop-filter: blur(4px); backdrop-filter: blur(4px); }
  .banner .zoom:hover { background: rgba(255,255,255,.75); color: #5a4837; }
  .banner.night .zoom { color: #fff; background: rgba(255,255,255,.12); box-shadow: inset 0 0 0 1px rgba(255,255,255,.2); }
  .banner.night .zoom:hover { background: rgba(255,255,255,.22); color: #fff; }
  .im-frame { fill: #fff; stroke: #8a6a4a; stroke-width: 1.4; }
  .night .im-frame { fill: #3a3440; stroke: #6d5a46; }
  .im-lamp { fill: #6d5a46; } .im-lamp-light { fill: #fff6cf; opacity: 0; }
  .night .im-lamp-light { opacity: .16; }
  .night .im-pics { filter: brightness(.82); }
  .offline .im-pics { filter: grayscale(1) brightness(.85); }
  .im-slide { opacity: 0; animation: im-slide 3.6s linear infinite; } .im-slide:first-child { opacity: 1; }
  .offline .im-slide { animation: none; } .offline .im-slide:first-child { opacity: 1; }
  .im-server { fill: #2f3440; } .night .im-server { fill: #1f232b; stroke: #3c4558; stroke-width: .8; }
  .im-face { fill: #f4f5f7; } .night .im-face { fill: #2c313b; }
  .offline .im-logo { filter: grayscale(1); opacity: .5; }
  .im-led { fill: #43c463; animation: im-blink 1.2s steps(2) infinite; } .offline .im-led { fill: var(--im-crit); }
  .im-gauge-track { fill: #4a505c; } .im-gauge { fill: var(--im-ok); }
  .im-gauge.high { fill: var(--im-warn); } .im-gauge.full, .im-gauge.offline { fill: var(--im-crit); }
  .im-mark circle { fill: var(--c); }
  .im-mark-line { fill: none; stroke: #fff; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }
  .im-mark.blink { animation: im-blink 1.2s steps(2) infinite; }
  .im-bob { animation: im-bob 1.2s ease-in-out infinite; }
  @keyframes im-slide { 0%, 30% { opacity: 1; } 33.4%, 96.6% { opacity: 0; } 100% { opacity: 1; } }
  @keyframes im-blink { 50% { opacity: .25; } }
  @keyframes im-bob { 50% { transform: translate(184px, 51px); } }
  /* Still: the first picture of the slideshow stays. */
  @media (prefers-reduced-motion: reduce) { .im-slide:first-child { opacity: 1; } }
  /* Too narrow for the picture beside the title and the status pill: the wall alone stays. */
  @container (max-width: 260px) { .im-scene { display: none; } .htext { right: 36px; } }
`;
