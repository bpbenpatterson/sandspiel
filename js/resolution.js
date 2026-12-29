const STORAGE_KEY = "sandspiel.resolution";

export const PRESETS = {
  coarse: 60000,
  standard: 90000,
  fine: 180000,
};

export const DEFAULT_PRESET = "standard";

export function getResolution() {
  let preset = null;
  try {
    preset = window.localStorage.getItem(STORAGE_KEY);
  } catch (e) {
    // localStorage may be unavailable in private mode
  }
  if (!PRESETS[preset]) preset = DEFAULT_PRESET;
  const targetCells = PRESETS[preset];
  return { preset, targetCells, cellScale: Math.sqrt(targetCells / 90000) };
}

export function setPreset(preset) {
  if (!PRESETS[preset]) return;
  try {
    window.localStorage.setItem(STORAGE_KEY, preset);
  } catch (e) {
    // ignore storage errors; reload still applies the default
  }
  window.location.reload();
}
