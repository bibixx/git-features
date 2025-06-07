#!/usr/bin/env node
/**
 * Test Runner for DataFlow Toolkit
 */

import { sum, average, fibonacci, isPrime } from '../src/math/index.js';
import { capitalize, slugify, isEmail } from '../src/string/index.js';
import { chunk, unique, groupBy } from '../src/array/index.js';

let passed = 0, failed = 0;

function test(name, fn) {
  try { fn(); console.log(`✓ ${name}`); passed++; }
  catch (e) { console.error(`✗ ${name}\n  Error: ${e.message}`); failed++; }
}

function assertEqual(actual, expected) {
  if (JSON.stringify(actual) !== JSON.stringify(expected))
    throw new Error(`Expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`);
}

console.log('🧪 DataFlow Toolkit Test Suite\n');

console.log('--- Math ---');
test('sum()', () => assertEqual(sum([1,2,3,4,5]), 15));
test('average()', () => assertEqual(average([2,4,6,8,10]), 6));
test('fibonacci(7)', () => assertEqual(fibonacci(7), [0,1,1,2,3,5,8]));
test('isPrime(17)', () => assertEqual(isPrime(17), true));

console.log('\n--- String ---');
test('capitalize()', () => assertEqual(capitalize('hello'), 'Hello'));
test('slugify()', () => assertEqual(slugify('Hello World!'), 'hello-world'));
test('isEmail()', () => assertEqual(isEmail('test@example.com'), true));

console.log('\n--- Array ---');
test('chunk()', () => assertEqual(chunk([1,2,3,4,5], 2), [[1,2],[3,4],[5]]));
test('unique()', () => assertEqual(unique([1,2,2,3,3,3]), [1,2,3]));

console.log('\n' + '='.repeat(30));
console.log(`Results: ${passed} passed, ${failed} failed`);
process.exit(failed > 0 ? 1 : 0);
