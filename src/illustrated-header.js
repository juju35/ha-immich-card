// ---------------------------------------------------------------------------
// Illustrated header
// ---------------------------------------------------------------------------

// The banner: the title on the left, over the wall of a living room; on the right (a 230 × 80 picture drawn from the
// right edge, fading in after the text) a gallery wall: framed photos, one of them a slideshow (a mountain, the sea, a
// flower), a video, prints pegged on a string, and on the sideboard a camera, a plant and the Immich server, its four
// petals on the front and its disk gauge at the bottom. Its state: online (the slideshow runs, a green light), update (a
// blue arrow over the server), high or full disk (an amber or red mark, the gauge in that color), offline (the room grey
// and still, a red light blinking). A 10 px floor strip runs edge to edge under it.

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

// `state`: ok, update, high, full or offline; `usage` (0..100 or null) fills the gauge. No ids: the clips are nested
// pictures, so that two cards on a page never share one.
export const imSceneSvg = (state, usage, night) => {
  const k = (day, dark) => (night ? dark : day);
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
  const gauge = (22 * pct) / 100;
  const mark = (cls) => `<g class="im-mark ${cls}" transform="translate(404 33)"><circle r="7"/><path class="im-mark-line" d="M0 -3.4v3.8M0 3v.3"/></g>`;
  const badge =
    {
      update: '<g transform="translate(404 33)"><g class="im-mark active im-bob"><circle r="7"/><path class="im-mark-line" d="M0 3.4V-3.4M-3 -.4L0 -3.4L3 -.4"/></g></g>',
      high: mark("warn"),
      full: mark("crit"),
      offline: mark("crit blink"),
    }[state] || "";
  return `<svg class="im-scene ${state}" viewBox="200 0 230 80" preserveAspectRatio="xMaxYMax slice" aria-hidden="true" focusable="false">
    <g class="im-room"><g class="im-pics"><rect x="227" y="6" width="42" height="32" fill="${k("#8a6038", "#5b4130")}" rx="0.8"/>
    <rect x="228.5" y="7.5" width="39" height="29" fill="#fff"/>
    <svg x="230" y="9" width="36" height="26" viewBox="230 9 36 26"><rect x="230" y="9" width="36" height="26" fill="#9fd4f5"/><path d="M230 35l12.6 -16.12l7.92 7.8l6.48 -5.2l9 13.52Z" fill="#4f9d62"/><circle cx="258.08" cy="15.5" r="3.6" fill="#ffd257"/></svg>
    <rect x="273" y="4" width="26" height="32" fill="#24384f" rx="0.8"/>
    <rect x="274.5" y="5.5" width="23" height="29" fill="#fff"/>
    <svg x="276" y="7" width="20" height="26" viewBox="276 7 20 26"><rect x="276" y="7" width="20" height="26" fill="#ffd9b0"/><circle cx="283.6" cy="18.7" r="3" fill="#f0c09a"/><circle cx="289.2" cy="20" r="2.6" fill="#e0a87a"/><path d="M278.4 33q5.2 -16.12 10.4 0Z" fill="#3f8fd8"/><path d="M285 33q4.4 -13 8.8 0Z" fill="#e2574c"/></svg>
    <rect x="303" y="6" width="36" height="28" fill="${k("#fff", "#aeb8c6")}" rx="0.8"/>
    <rect x="304.5" y="7.5" width="33" height="25" fill="#fff"/>
    <svg x="306" y="9" width="30" height="22" viewBox="105 11 42 32" preserveAspectRatio="xMidYMid slice">${slides}</svg>
    <rect x="229" y="42" width="26" height="26" fill="#24384f" rx="0.8"/>
    <rect x="230.5" y="43.5" width="23" height="23" fill="#fff"/>
    <svg x="232" y="45" width="20" height="20" viewBox="232 45 20 20"><rect x="232" y="45" width="20" height="20" fill="#d9f2de"/><ellipse cx="242" cy="59.4" rx="5.2" ry="6" fill="#b9804a"/><circle cx="242" cy="53" r="3.6" fill="#c98f55"/><circle cx="240.8" cy="52.6" r="0.8" fill="#24384f"/><circle cx="243.2" cy="52.6" r="0.8" fill="#24384f"/></svg>
    <rect x="259" y="40" width="34" height="26" fill="${k("#c9a227", "#8a6f1a")}" rx="0.8"/>
    <rect x="260.5" y="41.5" width="31" height="23" fill="#fff"/>
    <svg x="262" y="43" width="28" height="20" viewBox="262 43 28 20"><rect x="262" y="43" width="28" height="20" fill="#ffd9b0"/><circle cx="272.64" cy="52" r="4.2" fill="#f0c09a"/><circle cx="280.48" cy="53" r="3.64" fill="#e0a87a"/><path d="M265.36 63q7.28 -12.4 14.56 0Z" fill="#3f8fd8"/><path d="M274.6 63q6.16 -10 12.32 0Z" fill="#e2574c"/></svg>
    <circle cx="276" cy="53" r="6" fill="#000" opacity=".45"/><path d="M274.2 49.8L279.4 53L274.2 56.2Z" fill="#fff"/>
    <path d="M342 4Q386 24 430 4" stroke="${k("#8b7a66", "#a5937c")}" stroke-width="1" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <g transform="rotate(-5 357 9)"><rect x="350" y="9" width="16" height="19" fill="#fff" rx="0.6" stroke="#d5dce4" stroke-width=".5"/><svg x="351.5" y="10.5" width="13" height="12.5" viewBox="351.5 10.5 13 12.5"><rect x="351.5" y="10.5" width="13" height="12.5" fill="#ffb27a"/><circle cx="358" cy="17.75" r="2.6" fill="#fff0b0"/><rect x="351.5" y="18" width="13" height="5" fill="#2f7fa0"/></svg><rect x="356.8" y="6.5" width="2.6" height="5" fill="${k("#c98850", "#8a5a34")}" rx="0.6"/></g>
    <g transform="rotate(3 379 14.5)"><rect x="372" y="14.5" width="16" height="19" fill="#fff" rx="0.6" stroke="#d5dce4" stroke-width=".5"/><svg x="373.5" y="16" width="13" height="12.5" viewBox="373.5 16 13 12.5"><rect x="373.5" y="16" width="13" height="12.5" fill="#9fd4f5"/><path d="M373.5 28.5l4.55 -7.75l2.86 3.75l2.34 -2.5l3.25 6.5Z" fill="#4f9d62"/><circle cx="383.64" cy="19.13" r="1.3" fill="#ffd257"/></svg><rect x="378.8" y="12" width="2.6" height="5" fill="${k("#c98850", "#8a5a34")}" rx="0.6"/></g>
    <g transform="rotate(-3 401 14.5)"><rect x="394" y="14.5" width="16" height="19" fill="#fff" rx="0.6" stroke="#d5dce4" stroke-width=".5"/><svg x="395.5" y="16" width="13" height="12.5" viewBox="395.5 16 13 12.5"><rect x="395.5" y="16" width="13" height="12.5" fill="#d9f2de"/><ellipse cx="402" cy="25" rx="3.38" ry="3.75" fill="#b9804a"/><circle cx="402" cy="21" r="2.34" fill="#c98f55"/><circle cx="401.22" cy="20.75" r="0.8" fill="#24384f"/><circle cx="402.78" cy="20.75" r="0.8" fill="#24384f"/></svg><rect x="400.8" y="12" width="2.6" height="5" fill="${k("#c98850", "#8a5a34")}" rx="0.6"/></g>
    <g transform="rotate(5 421 9.5)"><rect x="414" y="9.5" width="16" height="19" fill="#fff" rx="0.6" stroke="#d5dce4" stroke-width=".5"/><svg x="415.5" y="11" width="13" height="12.5" viewBox="415.5 11 13 12.5"><rect x="415.5" y="11" width="13" height="12.5" fill="#ffd9b0"/><circle cx="420.44" cy="16.63" r="1.95" fill="#f0c09a"/><circle cx="424.08" cy="17.25" r="1.69" fill="#e0a87a"/><path d="M417.06 23.5q3.38 -7.75 6.76 0Z" fill="#3f8fd8"/><path d="M421.35 23.5q2.86 -6.25 5.72 0Z" fill="#e2574c"/></svg><rect x="420.8" y="7" width="2.6" height="5" fill="${k("#c98850", "#8a5a34")}" rx="0.6"/></g></g>
    <rect x="302" y="56" width="122" height="4" fill="${k("#c99a68", "#7a5a40")}" rx="1"/>
    <rect x="306" y="60" width="114" height="17" fill="${k("#b98250", "#6b4d35")}" rx="1"/>
    <path d="M363 60V77" stroke="${k("#94632f", "#4a3524")}" stroke-width="1" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="346" cy="68.5" r="1.5" fill="#ffe27a"/>
    <circle cx="380" cy="68.5" r="1.5" fill="#ffe27a"/>
    <path d="M312 77v3M414 77v3" stroke="${k("#94632f", "#4a3524")}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="338" y="38" width="36" height="18" fill="#2c3642" rx="3"/>
    <path d="M348 38l2.5 -4.5h11l2.5 4.5Z" fill="#2c3642"/>
    <rect x="338" y="43" width="36" height="7" fill="#59636f"/>
    <circle cx="356" cy="47" r="8.3" fill="#14191f" stroke="#8b98a8" stroke-width="1.6"/>
    <circle cx="356" cy="47" r="4.5" fill="#2f5f9a"/>
    <circle cx="354.5" cy="45.5" r="1.4" fill="#cfe6fb"/>
    <rect x="341" y="39.8" width="5" height="2.5" fill="#ffd257" rx="0.5"/>
    <rect x="312" y="46" width="18" height="3.3" fill="#e2574c" rx="0.6"/>
    <rect x="311" y="49.5" width="20" height="3.2" fill="#4f86c6" rx="0.6"/>
    <rect x="312" y="52.7" width="18" height="3.3" fill="#6bb04f" rx="0.6"/>
    <g transform="translate(417 56) scale(0.75)"><path d="M0 -10Q-9 -16 -10 -27Q-1 -22 0 -10M0 -10Q9 -15 11 -25Q2 -21 0 -10M0 -10Q-3 -22 1 -33Q5 -22 0 -10M0 -10Q-10 -10 -14 -17Q-5 -18 0 -10M0 -10Q9 -9 14 -15Q6 -17 0 -10" fill="${k("#4aa564", "#2f7a4e")}"/><path d="M0 -10Q-5 -18 -9 -25M0 -10Q5 -17 10 -24M0 -10Q0 -22 1 -31" stroke="${k("#2f8048", "#235e3b")}" stroke-width=".8" fill="none"/><path d="M-7 -11H7L5 0H-5Z" fill="${k("#d0744a", "#8a4a2c")}"/><rect x="-8" y="-13" width="16" height="3.2" rx="1" fill="${k("#e08a5e", "#9b5635")}"/></g></g>
    <rect class="im-server" x="376" y="32" width="28" height="24" rx="2.5"/>
    <rect class="im-face" x="379" y="35" width="22" height="14" rx="1.5"/>
    ${imFlower(381, 36, 0.5, "im-logo")}
    <circle class="im-led" cx="397.5" cy="38.5" r="1.4"/>
    <rect class="im-gauge-track" x="379" y="51.4" width="22" height="2.6" rx="1.3"/><rect class="im-gauge ${state}" x="379" y="51.4" width="${gauge.toFixed(1)}" height="2.6" rx="1.3"/>
    ${badge}
  </svg>`;
};

// The picture fades in right of the header's text, whatever its length and the card's width: --sf0 and --sf1 are where
// the fade starts and ends in the picture. `limit`: the share of the picture the text may cover at most.
export const fitScene = (root, text, limit) => {
  const banner = root?.querySelector?.(".banner");
  const box = banner?.querySelector?.(".im-scene")?.getBoundingClientRect?.();
  if (!box?.width || !banner.style?.setProperty) return;
  let end = 0;
  for (const n of banner.querySelectorAll(text)) {
    const range = document.createRange();
    range.selectNodeContents(n);
    end = Math.max(end, Math.min(n.getBoundingClientRect().right, range.getBoundingClientRect().right));
  }
  const from = Math.round(Math.min(Math.max(end - box.left - 4, 0), box.width * limit));
  banner.style.setProperty("--sf0", `${from}px`);
  banner.style.setProperty("--sf1", `${from + Math.round(box.width * 0.15)}px`);
};

export const IM_BANNER_STYLE = `
  .banner { position: relative; overflow: hidden; height: 90px; --g: 10px; --sw: min(200px, max(104px, 42%));
            background: linear-gradient(#fff, #fff) 0 calc(100% - 10px) / 100% 6px no-repeat, linear-gradient(#f7efe6, #e6d6c3); color: #2a2118; }
  .banner.night { background: linear-gradient(#4a4750, #4a4750) 0 calc(100% - 10px) / 100% 6px no-repeat, linear-gradient(#332b26, #443931); color: #fff; }
  /* --sw is the width the text leaves the picture. */
  .im-scene { position: absolute; right: 0; bottom: var(--g); width: 230px; height: 80px; overflow: hidden;
              -webkit-mask-image: linear-gradient(90deg, transparent var(--sf0, 0px), #000 var(--sf1, 34px), #000 calc(100% - var(--sf2, 0px)), transparent); mask-image: linear-gradient(90deg, transparent var(--sf0, 0px), #000 var(--sf1, 34px), #000 calc(100% - var(--sf2, 0px)), transparent); }
  .banner:has(.zoom) .im-scene { right: 26px; --sf2: 14px; }
  .im-ground { position: absolute; left: 0; right: 0; bottom: 0; height: var(--g); background: linear-gradient(#b98a5c, #b98a5c) 0 0 / 100% 1px no-repeat, repeating-linear-gradient(90deg, #dcb077 0 40px, #c79a5f 40px 41px); }
  .night .im-ground { background: linear-gradient(#6b5335, #6b5335) 0 0 / 100% 1px no-repeat, repeating-linear-gradient(90deg, #5b4630 0 40px, #4a3825 40px 41px); }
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
  .night .im-pics { filter: brightness(.82); }
  .offline .im-room { filter: grayscale(1) brightness(.92); }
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
  @keyframes im-bob { 50% { transform: translateY(-2px); } }
  /* Still: the first picture of the slideshow stays. */
  @media (prefers-reduced-motion: reduce) { .im-slide:first-child { opacity: 1; } }
  @container (max-width: 340px) { .im-scene { width: 172px; height: 60px; } }
  /* Too narrow for the picture beside the title and the status pill: the wall alone stays. */
  @container (max-width: 260px) { .im-scene { display: none; } .htext { right: 36px; } }
`;
