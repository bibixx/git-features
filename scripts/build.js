#!/usr/bin/env node
/**
 * Build Script for DataFlow Toolkit
 */

import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = join(__dirname, '..');
const distDir = join(rootDir, 'dist');

console.log('📦 Building DataFlow Toolkit...\n');

if (!existsSync(distDir)) mkdirSync(distDir, { recursive: true });

const pkg = JSON.parse(readFileSync(join(rootDir, 'package.json'), 'utf8'));
writeFileSync(join(distDir, 'build-info.json'), JSON.stringify({
  name: pkg.name, version: pkg.version,
  buildTime: new Date().toISOString(),
  modules: ['math', 'string', 'array', 'date']
}, null, 2));

console.log(`✅ Built ${pkg.name}@${pkg.version}`);
