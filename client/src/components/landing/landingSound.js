/**
 * Optional subtle sound for landing explainer.
 * Disabled by default. Never autoplays.
 * Gate behind flag (e.g. user preference).
 */

const STORAGE_KEY = "landing-sound-enabled";

let clickBuffer = null;
let snapBuffer = null;
let enabled = false;

function getEnabled() {
  try {
    return localStorage.getItem(STORAGE_KEY) === "true";
  } catch {
    return false;
  }
}

function setEnabled(value) {
  enabled = value;
  try {
    localStorage.setItem(STORAGE_KEY, value ? "true" : "false");
  } catch {}
}

/**
 * Create a short tone via Web Audio (no external files).
 * Very quiet, short click/chime.
 */
function createTone(type) {
  if (typeof window === "undefined" || !window.AudioContext && !window.webkitAudioContext) return null;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  const ctx = new Ctx();
  const gain = ctx.createGain();
  gain.gain.value = type === "snap" ? 0.06 : 0.04;
  gain.connect(ctx.destination);
  const osc = ctx.createOscillator();
  osc.type = "sine";
  osc.frequency.value = type === "snap" ? 520 : 640;
  osc.connect(gain);
  osc.start(ctx.currentTime);
  osc.stop(ctx.currentTime + 0.04);
  return ctx;
}

export function initLandingSound() {
  enabled = getEnabled();
}

export function setLandingSoundEnabled(value) {
  setEnabled(!!value);
}

export function isLandingSoundEnabled() {
  return getEnabled();
}

/**
 * Play subtle click (e.g. CTA hover/click). No-op if disabled.
 */
export function playLandingClick() {
  if (!getEnabled()) return;
  try {
    createTone("click");
  } catch {}
}

/**
 * Play subtle chime (e.g. section snap). No-op if disabled.
 */
export function playLandingSnap() {
  if (!getEnabled()) return;
  try {
    createTone("snap");
  } catch {}
}
