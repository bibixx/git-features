/**
 * Math Helper Functions
 */

export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

export function lerp(start, end, t) {
  return start + (end - start) * clamp(t, 0, 1);
}

export function round(value, decimals = 0) {
  const mult = Math.pow(10, decimals);
  return Math.round(value * mult) / mult;
}
