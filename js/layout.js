const UI_WIDTH = 200;

let resize = () => {
  const canvas = document.getElementById("sand-canvas");
  const canvas2 = document.getElementById("fluid-canvas");
  const ui = document.getElementById("ui");

  if (!canvas || !canvas2 || !ui) return;

  const availWidth = Math.max(1, window.innerWidth - UI_WIDTH);
  const availHeight = Math.max(1, window.innerHeight);
  const dpr = Math.ceil(window.devicePixelRatio);
  const gridAspect = canvas.width / dpr / (canvas.height / dpr);

  // Fill the viewport at initial load; keep cells square if the window is resized.
  let width = availWidth;
  let height = width / gridAspect;
  if (height > availHeight) {
    height = availHeight;
    width = height * gridAspect;
  }
  const left = (availWidth - width) / 2;
  const top = (availHeight - height) / 2;

  const canvasStyle = `position: absolute; top: ${top}px; left: ${left}px; width: ${width}px; height: ${height}px; margin: 0px; box-shadow: none;`;
  const uiStyle = `position: absolute; top: 0px; right: 0px; width: ${UI_WIDTH}px; height: 100vh; margin: 0px;`;

  ui.style = uiStyle;
  canvas.style = canvasStyle;
  canvas2.style = canvasStyle;
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", resize);
} else {
  resize();
}
window.addEventListener("deviceorientation", resize, true);
window.addEventListener("resize", resize);
