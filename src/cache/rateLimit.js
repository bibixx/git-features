/**
 * Rate Limiting Utility
 * Prevents function from being called too frequently
 */

export function rateLimit(fn, limitMs = 1000) {
  let lastCall = 0;

  return function (...args) {
    const now = Date.now();
    if (now - lastCall < limitMs) {
      throw new Error(`Rate limited. Try again in ${limitMs - (now - lastCall)}ms`);
    }
    lastCall = now;
    return fn.apply(this, args);
  };
}

export function debounce(fn, delayMs = 300) {
  let timeoutId;

  return function (...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn.apply(this, args), delayMs);
  };
}

export function throttle(fn, intervalMs = 1000) {
  let lastCall = 0;

  return function (...args) {
    const now = Date.now();
    if (now - lastCall >= intervalMs) {
      lastCall = now;
      return fn.apply(this, args);
    }
  };
}

