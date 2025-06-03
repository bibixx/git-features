/**
 * String Validation Functions
 */

export function isEmail(str) {
  if (!str) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(str);
}

export function isUrl(str) {
  if (!str) return false;
  try { new URL(str); return true; } catch { return false; }
}

export function isEmpty(str) {
  return str === null || str === undefined || String(str).trim().length === 0;
}
