# Running Sandspiel locally

This is a local fork of [MaxBittker/sandspiel](https://github.com/MaxBittker/sandspiel) (MIT, commit `9936e06`).

## Hosted

Live at **https://bpbenpatterson.github.io/sandspiel/** (GitHub Pages, free, hosted on GitHub — not this PC). `.github/workflows/deploy-pages.yml` builds the optimized release WASM + static bundle and deploys on every push to `master`.

## Run

```bash
cd /mnt/data/projects/falling_sand_game
source "$HOME/.cargo/env"

# Once per machine (already installed here):
# rustup target add wasm32-unknown-unknown
# cargo install wasm-pack --locked
# npm install --legacy-peer-deps --no-audit --no-fund

# Build WASM and start the dev server:
./scripts/run-local.sh
```

Then open **http://localhost:8080/**.

## Toolchain pins / local build quirks

- `crate/Cargo.lock` (generated, gitignored) pins `wasm-bindgen 0.2.88`, `js-sys 0.3.65`, `web-sys 0.3.65`. Rust 1.101 rejects older `wasm-bindgen` (< 0.2.88), and 0.2.131's `WasmRefCell` borrow checks conflict with upstream's reentrant calls into `Universe`.
- `CARGO_PROFILE_DEV_OVERFLOW_CHECKS=false CARGO_PROFILE_DEV_DEBUG_ASSERTIONS=false` is required for the dev WASM build: upstream's `tick()` overflows a `u8` in debug mode, causing a WASM panic on the first frame.
- `npm install --legacy-peer-deps` is needed because `react-firebaseui@4.1.0` declares a peer dependency on `firebase <8` while upstream depends on `firebase ^8.2.8`.
- Release builds (`wasm-pack build`) trigger a `wasm-opt` binaryen download that hangs in this environment; use `--dev` with the env vars above.

## Local changes

- **Full-bleed layout**: removed the blank AdSense column (`index.html`) and made both canvases fill the viewport beside the 200px sidebar (`js/layout.js`). The simulation grid is computed from the viewport aspect ratio with ~90,000 cells (`js/index.js`), so cells stay square; resizing the window preserves their aspect ratio instead of stretching them.
- **Row-major grid**: `crate/src/lib.rs` indexes cells as `y * width + x` (upstream used `x * height + y`), with matching changes in `js/glsl/sand.glsl`, `js/glsl/gradientSubtract.glsl`, and `js/components/ui.js`. This makes non-square grids render and simulate without texture shearing and removes upstream's transpose hacks.
- **Local scene Save / Load**: `Save` downloads a `.sandspiel` JSON file containing exact cell bytes; `Load` restores it (with undo support and cropping if the window size changed). Upstream Upload/Browse still require Firebase.
- **Selectable resolution**: a Coarse / Standard / Fine dropdown (`js/resolution.js`) sets ~60k / 90k / 180k cells via `localStorage` and reloads the page to rebuild the grid. Brush sizes (`sizeMap`) and initial seeding (`js/boot.js`) scale with `sqrt(cells / 90000)` so the feel stays consistent.

## Known offline limitations

- Served assets for ads, analytics, Google Fonts, and `/service-worker.js` produce harmless 404/network errors in the console; gameplay is unaffected.
- Upload/Browse (community sharing) require upstream's hosted Firebase backend and are not available locally.
- Paint, elements, wind/fluid simulation, undo (Ctrl+Z), Reset, and Info all work offline.
