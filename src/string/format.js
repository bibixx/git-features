/**
 * String Formatting Functions
 */

export function slugify(str) {
  if (!str) return '';
  return str.toLowerCase().trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function truncate(str, length, suffix = '...') {
  if (!str || str.length <= length) return str || '';
  return str.slice(0, length - suffix.length) + suffix;
}

export function pad(str, length, char = ' ', position = 'start') {
  str = String(str || '');
  if (str.length >= length) return str;
  const padding = char.repeat(length - str.length);
  return position === 'start' ? padding + str : str + padding;
}
// Security patch applied
