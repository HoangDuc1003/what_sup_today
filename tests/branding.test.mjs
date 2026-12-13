import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(new URL('../' + path, import.meta.url));
const text = path => read(path).toString('utf8');

test('NVIDIA header and iOS home-screen icon share the app branding', () => {
  const html = text('index.html');
  assert.match(html, /<img class="brand-icon" src="favicon\.svg\?v=2"/);
  assert.doesNotMatch(html, /<span class="brand-icon">/);
  for (const page of [html, text('skill-universe.html')]) {
    assert.match(page, /rel="apple-touch-icon" sizes="180x180" href="apple-touch-icon\.png\?v=2"/);
    assert.match(page, /rel="icon" type="image\/svg\+xml" href="favicon\.svg\?v=2"/);
  }
  assert.match(text('favicon.svg'), /fill="#76B900"/);
  assert.match(text('favicon.svg'), /fill="#080c09"/);
});

test('PNG icons have the correct dimensions and are declared in the manifest', () => {
  const manifest = JSON.parse(text('manifest.json'));
  for (const [name, size] of [['apple-touch-icon.png', 180], ['icon-192.png', 192], ['icon-512.png', 512]]) {
    const png = read(name);
    assert.equal(png.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
    assert.equal(png.readUInt32BE(16), size);
    assert.equal(png.readUInt32BE(20), size);
    if (size !== 180) assert.ok(manifest.icons.some(icon => icon.src.split('?')[0] === name && icon.sizes === size + 'x' + size && icon.type === 'image/png'));
  }
});
