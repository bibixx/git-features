export const isString = (v) => typeof v === 'string';
export const isNumber = (v) => typeof v === 'number' && !isNaN(v);
export const isArray = (v) => Array.isArray(v);

export const isObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
export const isFunction = (v) => typeof v === 'function';
