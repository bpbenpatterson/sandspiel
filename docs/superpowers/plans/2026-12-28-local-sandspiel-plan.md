# Local Sandspiel (Unmodified) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Clone, build, serve, and browser-verify an unmodified local copy of Sandspiel.

**Architecture:** Upstream Rust/WASM cellular-automata core + WebGL fluid simulation + webpack/React JS UI, served by webpack-dev-server on localhost.

**Tech Stack:** Rust (wasm32-unknown-unknown), wasm-pack, Node 24 / npm, webpack 5, Chromium.

**Spec:** `docs/superpowers/specs/2026-12-28-local-sandspiel-design.md`

## Global Constraints

- Upstream source under `crate/`, `js/`, `index.html`, `webpack.config.js`, `package.json` is kept unmodified.
- No credentials or hosted backend required for play.
- Confirmed working when Chromium loads the local page, shows the material palette and canvas, and particles move after painting.

## Review Focus

- Old pinned npm dependencies failing under Node 24 / modern npm (peer deps, removed loaders).
- Rust toolchain missing `wasm32-unknown-unknown` target or wasm-pack.
- `WasmPackPlugin` invoking wasm-pack during webpack build and failing on binaryen / network.
- Upstream Firebase/ads/analytics scripts throwing errors in a local origin and blocking canvas init.
- Canvas/WebGL unavailable in headless Chromium without GPU flags, giving a false negative on smoke test.

## Tasks

### Task 1: Clone upstream and install toolchains

**Files:** Create `README.local.md` with setup notes; upstream files cloned at repo root.

- [ ] **Step 1:** Clone `https://github.com/MaxBittker/sandspiel.git` into this directory without overwriting `docs/` (clone to temp dir and move, or `git init` + fetch; keep `.git` of upstream for easy diffing).
- [ ] **Step 2:** Install rustup non-interactively (`curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh -s -- -y --profile minimal`), add `wasm32-unknown-unknown` target, install `wasm-pack`.
- [ ] **Step 3:** Verify `rustc --version`, `cargo --version`, `rustup target list --installed` includes `wasm32-unknown-unknown`, `wasm-pack --version`.
- [ ] **Step 4:** Commit baseline clone + local docs (`git status` shows clean upstream tree plus `README.local.md` and `docs/`).

### Task 2: Build WASM and JS bundle

- [ ] **Step 1:** Run `cd crate && wasm-pack build --dev` and confirm `crate/pkg/sandtable_bg.wasm` exists.
- [ ] **Step 2:** Run `npm install` (add `--legacy-peer-deps` only if npm peer resolution blocks install).
- [ ] **Step 3:** Run `npm run start` in background and confirm webpack compiles without errors and serves on port 8080.
- [ ] **Step 4:** Record any unavoidable upstream source patch in `README.local.md` (minimize; prefer config/env fixes).

### Task 3: Browser verification

- [ ] **Step 1:** Load `http://localhost:8080` in headless Chromium with WebGL enabled; capture console errors and a screenshot.
- [ ] **Step 2:** Confirm the material palette (Sand, Water, Fire, ...) and canvas render, and that the WASM module initializes (no uncaught errors).
- [ ] **Step 3:** Simulate painting/pointer input (or use upstream's own state via DevTools) and confirm particle simulation advances (FPS > 0 / pixel changes between two frames).
- [ ] **Step 4:** Write final run instructions (build + start commands, local URL, known offline limitations) into `README.local.md`.
