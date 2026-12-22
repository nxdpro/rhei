'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const GifWriter = require('../app/gif.js');
const { random } = require('./helpers.js');

// An independent reader, written from the GIF89a specification.
function readGif(b) {
  assert.equal(String.fromCharCode(...b.slice(0, 6)), 'GIF89a');
  const short = i => b[i] | b[i + 1] << 8, width = short(6), height = short(8), colours = 2 << (b[10] & 7);
  const palette = Array.from({ length: colours }, (_, i) => b[13 + i * 3] << 16 | b[14 + i * 3] << 8 | b[15 + i * 3]);
  let at = 13 + colours * 3, delay = 0, clear = -1;
  const screen = new Array(width * height).fill(null), frames = [];
  const blocks = () => { const out = []; while (b[at]) { out.push(...b.slice(at + 1, at + 1 + b[at])); at += b[at] + 1; } at++; return out; };
  while (b[at] !== 0x3B) {
    if (b[at] === 0x21) { const kind = b[at + 1]; if (kind === 0xF9) { delay = short(at + 4); clear = b[at + 3] & 1 ? b[at + 6] : -1; } at += 2; blocks(); continue; }
    assert.equal(b[at], 0x2C);
    const [x0, y0, w, h] = [1, 3, 5, 7].map(k => short(at + k)), min = b[at + 10];
    at += 11;
    const data = blocks(), pixels = [];
    let table, size, last = null, bit = 0;
    const reset = () => { table = Array.from({ length: (1 << min) + 2 }, (_, i) => [i]); size = min + 1; last = null; };
    reset();
    for (;;) {
      let code = 0;
      for (let k = 0; k < size; k++, bit++) code |= (data[bit >> 3] >> (bit & 7) & 1) << k;
      if (code === 1 << min) { reset(); continue; }
      if (code === (1 << min) + 1) break;
      const entry = code < table.length ? table[code] : last.concat(last[0]);
      if (last && table.length < 4096) { table.push(last.concat(entry[0])); if (table.length === 1 << size && size < 12) size++; }
      for (const v of entry) pixels.push(v);
      last = entry;
    }
    assert.equal(pixels.length, w * h);
    pixels.forEach((k, i) => { if (k !== clear) screen[(y0 + Math.floor(i / w)) * width + x0 + i % w] = palette[k]; });
    frames.push({ delay, pixels: screen.slice() });
  }
  return { width, height, frames };
}

const frame = (w, h, paint) => { const a = new Uint8Array(w * h * 4); for (let i = 0; i < w * h; i++) { const c = paint(i % w, Math.floor(i / w)); a.set([c >> 16, c >> 8 & 255, c & 255, 255], i * 4); } return a; };
const plain = a => Array.from({ length: a.length / 4 }, (_, i) => a[i * 4] << 16 | a[i * 4 + 1] << 8 | a[i * 4 + 2]);

test('pictures with few colours come back exactly', () => {
  const frames = Array.from({ length: 6 }, (_, f) => frame(61, 37, (x, y) => x >= f * 5 && x < f * 5 + 9 && y > 5 && y < 20 ? 0xe0217f : y > 30 ? 0x1f4fd8 : 0xffffff));
  const gif = new GifWriter(61, 37, frames);
  frames.forEach(f => gif.add(f, 4));
  const read = readGif(gif.finish());
  assert.equal(read.frames.length, 6);
  read.frames.forEach((f, i) => { assert.equal(f.delay, 4); assert.deepEqual(f.pixels, plain(frames[i])); });
});

test('noise fills the code table and still comes back', () => {
  const r = random(3), few = Array.from({ length: 200 }, () => r.int(1 << 24));
  const noise = frame(120, 90, () => r.pick(few));
  const gif = new GifWriter(120, 90, [noise]);
  gif.add(noise, 5);
  assert.deepEqual(readGif(gif.finish()).frames[0].pixels, plain(noise));
});

test('a frame where nothing moved only waits longer', () => {
  const a = frame(8, 8, () => 0xffffff), b = frame(8, 8, x => x < 2 ? 0 : 0xffffff), gif = new GifWriter(8, 8, [a, b]);
  [a, a, a, b].forEach(f => gif.add(f, 5));
  assert.deepEqual(readGif(gif.finish()).frames.map(f => f.delay), [15, 5]);
});

test('with too many colours the big areas stay exact', () => {
  const busy = frame(100, 100, (x, y) => y < 60 ? 0xffffff : y < 80 ? 0x0b1f52 : x * 2 << 16 | y * 2 << 8 | (x * y) % 256);
  const gif = new GifWriter(100, 100, [busy]);
  gif.add(busy, 5);
  const read = readGif(gif.finish()).frames[0].pixels, want = plain(busy);
  assert.ok(gif.palette.length <= 255);
  for (let i = 0; i < 8000; i++) assert.equal(read[i], want[i]);
  for (let i = 8000; i < 10000; i++) for (const k of [16, 8, 0]) assert.ok(Math.abs((read[i] >> k & 255) - (want[i] >> k & 255)) < 48);
});
