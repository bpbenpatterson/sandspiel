# Full-Bleed Local Layout Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Remove the blank ad column and make the canvas fill the viewport beside the sidebar with square, aspect-matched cells.

**Architecture:** Compute a ~90,000-cell non-square grid at load from the available canvas area; CSS positions both canvases across the full area left of the fixed 200px sidebar.

**Tech Stack:** Vanilla JS, React UI, webpack-dev-server, Chromium CDP for verification.

**Spec:** `docs/superpowers/specs/2026-12-28-fullscreen-layout-design.md`

## Global Constraints

- No changes to Rust simulation rules or `crate/`.
- Canvas cells remain square; total cells ~90,000 at initial viewport.
- No `adsbygoogle` references remain.

## Tasks

### Task 1: Remove ad slot and ads scripts

**Files:** Modify `index.html`, `js/index.js`.

- [ ] **Step 1:** Remove the `.adslot_1` `<style>` block, `<ins class="adsbygoogle adslot_1">`, and the `adsbygoogle` `<script>` + config block from `index.html`. Leave gtag/analytics and the `<div id="background">` intact.
- [ ] **Step 2:** Remove `(adsbygoogle = window.adsbygoogle || []).push({});` from the end of `js/index.js`.
- [ ] **Step 3:** Verify `grep -rn adsbygoogle index.html js/` returns no matches.

### Task 2: Aspect-matched grid and full-bleed CSS

**Files:** Modify `js/index.js`, `js/layout.js`.

- [ ] **Step 1:** In `js/index.js`, replace `let n = 300; const universe = isBench ? window.u : Universe.new(n, n); let width = n; let height = n;` with a computed pair `width`/`height` using `availW = window.innerWidth - 200`, `availH = window.innerHeight`, `aspect = availW / availH`, `height = Math.max(1, Math.round(Math.sqrt(90000 / aspect)))`, `width = Math.max(1, Math.round(height * aspect))`; create `Universe.new(width, height)` when not in bench mode, and size `sand-canvas` to `width * Math.ceil(window.devicePixelRatio)` × `height * Math.ceil(window.devicePixelRatio)`.
- [ ] **Step 2:** In `js/layout.js`, replace the landscape/portrait/ad branches with a single layout: canvases `top:0; left:0; width: calc(100% - 200px); height: 100%; margin:0;` and `#ui` `position:absolute; top:0; right:0; width:200px; height:100%;`. Keep the `resize` listener and `deviceorientation` listener.
- [ ] **Step 3:** Verify webpack compiles cleanly (`tail /tmp/sandspiel-dev.log`).

### Task 3: Browser verification

- [ ] **Step 1:** Load `http://localhost:8080/` in headless Chromium via CDP at 1280×900 and 1600×900.
- [ ] **Step 2:** Assert no `.adslot_1` element exists, `sand-canvas` bounding rect is `innerWidth - 200` × `innerHeight` at `(0,0)`, and `universe.width() / universe.height()` is within 2% of the canvas aspect ratio.
- [ ] **Step 3:** Assert no page JS exceptions; paint Sand via CDP mouse events and assert before/after screenshots differ.
- [ ] **Step 4:** Commit changes with a descriptive message.
