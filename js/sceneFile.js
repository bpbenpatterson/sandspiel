import * as wasm from "../crate/pkg/sandtable_bg.wasm";

const FORMAT = "sandspiel-scene";
const VERSION = 1;

function cellsView(universe) {
  const width = universe.width();
  const height = universe.height();
  return new Uint8Array(wasm.memory.buffer, universe.cells(), width * height * 4);
}

function bytesToBase64(bytes) {
  let binary = "";
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

function base64ToBytes(b64) {
  const binary = atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

export function serializeScene(universe) {
  const width = universe.width();
  const height = universe.height();
  return JSON.stringify({
    format: FORMAT,
    version: VERSION,
    width,
    height,
    cells: bytesToBase64(cellsView(universe)),
  });
}

export function saveScene(universe) {
  const blob = new Blob([serializeScene(universe)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const now = new Date();
  const stamp = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
    "-",
    String(now.getHours()).padStart(2, "0"),
    String(now.getMinutes()).padStart(2, "0"),
  ].join("");
  const filename = `sandspiel-${stamp}.sandspiel`;
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  return filename;
}

export function loadScene(universe, text) {
  const data = JSON.parse(text);
  if (data.format !== FORMAT || data.version !== VERSION) {
    throw new Error("Not a supported Sandspiel scene file");
  }
  const width = universe.width();
  const height = universe.height();
  const bytes = base64ToBytes(data.cells);
  if (data.width < 1 || data.height < 1 || bytes.length !== data.width * data.height * 4) {
    throw new Error("Scene file is corrupted");
  }
  const copiedW = Math.min(width, data.width);
  const copiedH = Math.min(height, data.height);
  const resized = data.width !== width || data.height !== height;

  universe.flush_undos();
  universe.push_undo();
  universe.reset();
  const dest = cellsView(universe);
  for (let y = 0; y < copiedH; y++) {
    const srcStart = y * data.width * 4;
    const dstStart = y * width * 4;
    dest.set(bytes.subarray(srcStart, srcStart + copiedW * 4), dstStart);
  }
  return { width: data.width, height: data.height, copiedW, copiedH, resized };
}
