#!/usr/bin/env node
/**
 * Creates public/banners and placeholder PNGs if missing.
 * Run automatically before build (prebuild) or after install (postinstall).
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const bannersDir = path.join(root, 'public', 'banners');

const FILES = [
  'betlabel-300x250.png',
  'betlabel-728x90.png',
  'betlabel-160x600.png',
];

const MINIMAL_PNG = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
  'base64'
);

if (!fs.existsSync(bannersDir)) {
  fs.mkdirSync(bannersDir, { recursive: true });
}

for (const name of FILES) {
  const filePath = path.join(bannersDir, name);
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, MINIMAL_PNG);
    console.log('Created placeholder:', name);
  }
}
