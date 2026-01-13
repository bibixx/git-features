/**
 * Simple Cache Module
 * In-memory caching with TTL support
 */

const store = new Map();

export function set(key, value, ttlMs = 60000) {
  const expires = Date.now() + ttlMs;
  store.set(key, { value, expires });
}

export function get(key) {
  const item = store.get(key);
  if (!item) return undefined;
  if (Date.now() > item.expires) {
    store.delete(key);
    return undefined;
  }
  return item.value;
}

export function clear() {
  store.clear();
}

