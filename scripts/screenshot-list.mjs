// The README screenshots (PNG) and animations (GIF) rendered by scripts/screenshots.mjs.
// Every capture has a twin in the other theme ("-dark" for a light capture) that shows exactly the same state: only
// the theme differs (checked by test/screenshots.test.mjs). `variant` picks the mock data (scripts/mock-states.mjs).
const twins = (list) => list.flatMap((s) => [{ ...s, theme: "light" }, { ...s, file: `${s.file}-dark`, theme: "dark" }]);

export const shots = twins([
  { file: "card", type: "immich-card", width: 460, config: {} },
  { file: "card-update", type: "immich-card", width: 460, config: { show_stats: false }, variant: "update" },
  { file: "mini-card", type: "immich-mini-card", width: 380, config: {} },
  { file: "mini-card-full", type: "immich-mini-card", width: 380, config: {}, variant: "full" },
  { file: "mini-card-offline", type: "immich-mini-card", width: 380, config: {}, variant: "offline" },
  { file: "mini-card-zoom", type: "immich-mini-card", width: 460, config: {}, clicks: [".zoom"] },
  // Narrow cards: the full card at 6 columns of a phone's Sections view and the mini card at its minimum width.
  { file: "card-narrow", type: "immich-card", width: 238, config: {} },
  { file: "mini-card-narrow", type: "immich-mini-card", width: 170, config: {} },
]);

// One looping GIF per distinct animated state:
//   slideshow — online: the big frame of the header changes picture (a mountain, the sea, a flower)
export const gifs = twins([{ file: "slideshow", type: "immich-card", width: 460, config: {}, variant: "default", seconds: 3.6 }]);
