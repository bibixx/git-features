/**
 * Array Transformation Functions
 */

export function chunk(arr, size) {
  if (!Array.isArray(arr) || size < 1) return [];
  const chunks = [];
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size));
  }
  return chunks;
}

export function flatten(arr, depth = 1) {
  if (!Array.isArray(arr)) return [];
  return depth > 0
    ? arr.reduce((acc, val) => acc.concat(Array.isArray(val) ? flatten(val, depth - 1) : val), [])
    : arr.slice();
}

export function unique(arr) {
  if (!Array.isArray(arr)) return [];
  return [...new Set(arr)];
}
