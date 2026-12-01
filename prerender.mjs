import fs from 'node:fs';
import { render, jsonld } from './dist-ssr/entry-server.js';
const file = 'dist/index.html';
let html = fs.readFileSync(file, 'utf8');
html = html.replace('<!--app-->', render()).replace('__JSONLD__', JSON.stringify(jsonld));
fs.writeFileSync(file, html);
fs.rmSync('dist-ssr', { recursive: true, force: true });
console.log('prerendered', html.length, 'bytes');
