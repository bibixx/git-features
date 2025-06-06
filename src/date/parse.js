/**
 * Date Parsing Functions
 */

export function parse(input) {
  if (input instanceof Date) return input;
  if (typeof input === 'number') return new Date(input);
  if (typeof input !== 'string') return null;
  const date = new Date(input);
  return isNaN(date.getTime()) ? null : date;
}

export function format(date, pattern = 'YYYY-MM-DD') {
  if (!(date instanceof Date) || isNaN(date.getTime())) return '';
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  const h = String(date.getHours()).padStart(2, '0');
  const min = String(date.getMinutes()).padStart(2, '0');
  const s = String(date.getSeconds()).padStart(2, '0');
  return pattern.replace('YYYY', y).replace('MM', m).replace('DD', d)
    .replace('HH', h).replace('mm', min).replace('ss', s);
}

export function isValid(date) {
  return date instanceof Date && !isNaN(date.getTime());
}
