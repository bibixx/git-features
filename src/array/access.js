/**
 * Array Access Functions
 */

export function first(arr, n = 1) {
  if (!Array.isArray(arr) || !arr.length) return n === 1 ? undefined : [];
  return n === 1 ? arr[0] : arr.slice(0, n);
}

export function last(arr, n = 1) {
  if (!Array.isArray(arr) || !arr.length) return n === 1 ? undefined : [];
  return n === 1 ? arr[arr.length - 1] : arr.slice(-n);
}

export function sample(arr, n = 1) {
  if (!Array.isArray(arr) || !arr.length) return n === 1 ? undefined : [];
  if (n === 1) return arr[Math.floor(Math.random() * arr.length)];
  return [...arr].sort(() => Math.random() - 0.5).slice(0, n);
}
