# Local Sandspiel (Unmodified) Design

## Intent

Run an exact local copy of Sandspiel (sandspiel.club) in the browser as the baseline for later extensions. The user explicitly chose "get it working unmodified first" before deciding how to extend it.

## Goals

- Clone the upstream MIT-licensed source into this workspace with no source modifications.
- Install the required Rust/WASM and Node toolchains locally.
- Build the WebAssembly core and serve the game locally.
- Verify the game actually renders and simulates (paint sand/water, see particles move) in a browser.

## Non-goals

- No new elements, UI changes, or refactoring yet.
- No removal of upstream ads/analytics/Firebase code in this step.
- No community/upload/save features (they depend on upstream hosted services).

## Constraints

- Upstream: `https://github.com/MaxBittker/sandspiel.git`, MIT license, HEAD `9936e06`.
- Build sequence from upstream README: `cd crate && wasm-pack build && cd ..; npm install; npm run start` (webpack also invokes `WasmPackPlugin` with `--target bundler`).
- Host has Node 24 / npm / git / Chromium; Rust, cargo, and wasm-pack are not installed and must be installed via rustup.
- Must work fully offline after build; no credentials required to play.

## Approaches

1. **Fork upstream and run unmodified (chosen).** Exact fidelity: all 20 materials, WebGL fluid/wind solver, and upstream Rust cellular-automata rules. Toolchain cost: rustup + wasm32 target + wasm-pack.
2. **Clean-room TypeScript engine (deferred).** Easier extension surface, but not a faithful replica; unnecessary for the baseline step.

## Decisions

- Source lives at repo root so upstream build commands work verbatim.
- Dev build (`webpack serve` / `npm run start`) is used first; the release profile's `wasm-opt = ['-O4']` needs binaryen and is not required to play.
- Keep upstream source untouched; record local setup notes only in `docs/`.

## What's left to the builder

Toolchain installation, dependency install with modern npm, resolving any build incompatibilities with pinned 2019-era dependencies without editing upstream source where possible, and browser verification.
