/**
 * Array Organization Functions
 */

export function groupBy(arr, key) {
  if (!Array.isArray(arr)) return {};
  const keyFn = typeof key === 'function' ? key : item => item[key];
  return arr.reduce((groups, item) => {
    const k = keyFn(item);
    (groups[k] = groups[k] || []).push(item);
    return groups;
  }, {});
}

export function sortBy(arr, key, order = 'asc') {
  if (!Array.isArray(arr)) return [];
  const keyFn = typeof key === 'function' ? key : item => item[key];
  const mod = order === 'desc' ? -1 : 1;
  return [...arr].sort((a, b) => {
    const aVal = keyFn(a), bVal = keyFn(b);
    return aVal < bVal ? -mod : aVal > bVal ? mod : 0;
  });
}

export function partition(arr, predicate) {
  if (!Array.isArray(arr)) return [[], []];
  return arr.reduce(([pass, fail], item) => {
    (predicate(item) ? pass : fail).push(item);
    return [pass, fail];
  }, [[], []]);
}
