# Full-Bleed Local Layout Design

## Intent

Make the local Sandspiel canvas fill the whole browser window (minus the tool sidebar) and remove the blank AdSense box on the left that appears because ads do not load locally.

## Goals

- Both stacked canvases (`sand-canvas`, `fluid-canvas`) fill the full viewport area to the left of the 200px UI sidebar, with no ad column or empty box.
- Simulation cells stay square (no stretched pixels) on both landscape and portrait viewports.
- Performance stays comparable to the original 300×300 grid.

## Non-goals

- No new elements, brushes, or simulation rule changes.
- No responsive grid rebuild on window resize (the canvas CSS preserves the grid's aspect ratio and centers itself if the window aspect changes; reload to recompute the grid).
- No change to Undo, Reset, upload/browse, or community features.

## Constraints

- Rust core indexes cells as `x * height + y` (`crate/src/lib.rs`), so non-square `Universe.new(width, height)` is supported.
- `js/fluid.js`, `js/render.js`, `js/boot.js`, `js/paint.js`, and `js/components/ui.js` all derive dimensions from `universe.width()` / `universe.height()` or passed `width`/`height`.
- Removing the AdSense script from `index.html` also requires removing the `(adsbygoogle = ...).push({})` line at the end of `js/index.js` (ES module strict mode would throw otherwise).

## Approaches

1. **Maximize a square, delete the ad (rejected).** Keeps 300×300 untouched but leaves letterbox margins on wide screens.
2. **Full-bleed canvas with aspect-matched grid (chosen).** Canvas fills all space left of the sidebar; grid dimensions are derived from that area's aspect ratio with ~90,000 cells total (same workload as 300×300). Square pixels, no ad box, no FPS regression.

## Decisions

- Sidebar stays 200px on the right; `#fps` stays in the bottom-right corner.
- Grid size at load: `aspect = availW / availH`, `height = round(sqrt(90000 / aspect))`, `width = round(height * aspect)`, clamped to at least 1.
- Remove `.adslot_1` `<ins>`, its inline `<style>` block, the `adsbygoogle` script/config, and the `adsbygoogle.push` in `js/index.js`. Google Analytics is left alone.
- `js/layout.js` sets canvas and UI inline positions/sizes on load and on `resize`.

## Verification

Headless Chromium via CDP at 1280×900 and 1600×900: no ad slot in DOM, canvas bounding box fills `innerWidth - 200` × `innerHeight`, `universe.width()/height()` aspect matches canvas aspect, painting works and simulation advances with no JS exceptions.
