import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(new URL('../' + path, import.meta.url));
const text = path => read(path).toString('utf8');

test('PayAI uses local Google icons while the legacy skills page keeps its own assets', () => {
  const html = text('index.html');
  assert.match(html, /<img class="brand-icon" src="payai\/brand\/google-32\.png"/);
  assert.ok(html.includes('rel="apple-touch-icon" sizes="180x180" href="payai/brand/google-180.png"'));
  assert.ok(html.includes('rel="icon" type="image/png" href="payai/brand/google-32.png"'));
  assert.ok(text("skill-universe.html").includes('href="favicon.svg?v=2"'));
  assert.match(text("favicon.svg"),/fill="#76B900"/);
});

test('PNG icons have the correct dimensions and are declared in the manifest', () => {
  const manifest = JSON.parse(text('manifest.json'));
  for (const size of [32, 128, 180, 192, 512]) {
    const name = 'payai/brand/google-'+size+'.png';
    const png = read(name);
    assert.equal(png.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
    assert.equal(png.readUInt32BE(16), size);
    assert.equal(png.readUInt32BE(20), size);
    if (size !== 180 && size !== 128) assert.ok(manifest.icons.some(icon => icon.src.split('?')[0] === name && icon.sizes === size + 'x' + size && icon.type === 'image/png'));
  }
});
