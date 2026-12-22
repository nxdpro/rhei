/*
 * A small GIF writer for flat artwork: exact colours for the big areas, median
 * cut for the soft edges, and only the pixels that changed in each frame.
 * MIT License - part of Rhei.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.GifWriter = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // Picks up to `size` colours that represent the sample frames (arrays of RGBA bytes).
  function buildPalette(frames, size) {
    const seen = new Map();
    for (const data of frames) for (let i = 0; i < data.length; i += 4) {
      const c = data[i] << 16 | data[i + 1] << 8 | data[i + 2];
      seen.set(c, (seen.get(c) || 0) + 1);
    }
    const all = [...seen].sort((a, b) => b[1] - a[1]);
    if (all.length <= size) return all.map(e => e[0]);
    const exact = all.slice(0, Math.floor(size / 3)).map(e => e[0]);
    const channel = (c, k) => c >> k & 255;
    const span = list => {
      let best = { width: -1, k: 0 };
      for (const k of [16, 8, 0]) {
        let low = 255, high = 0;
        for (const [c] of list) { const v = channel(c, k); if (v < low) low = v; if (v > high) high = v; }
        if (high - low > best.width) best = { width: high - low, k };
      }
      return best;
    };
    const boxOf = list => { const s = span(list); return { list, k: s.k, score: s.width * Math.sqrt(list.reduce((n, e) => n + e[1], 0)) }; };
    const boxes = [boxOf(all.slice(exact.length))];
    while (boxes.length < size - exact.length) {
      let at = -1;
      boxes.forEach((b, i) => { if (b.list.length > 1 && (at < 0 || b.score > boxes[at].score)) at = i; });
      if (at < 0) break;
      const { list, k } = boxes[at];
      list.sort((a, b) => channel(a[0], k) - channel(b[0], k));
      const half = list.reduce((n, e) => n + e[1], 0) / 2;
      let cut = 0;
      for (let sum = 0; cut < list.length - 1 && sum < half; cut++) sum += list[cut][1];
      cut = Math.max(1, cut);
      boxes.splice(at, 1, boxOf(list.slice(0, cut)), boxOf(list.slice(cut)));
    }
    const mixed = boxes.map(({ list }) => {
      let n = 0, r = 0, g = 0, b = 0;
      for (const [c, count] of list) { n += count; r += channel(c, 16) * count; g += channel(c, 8) * count; b += channel(c, 0) * count; }
      return Math.round(r / n) << 16 | Math.round(g / n) << 8 | Math.round(b / n);
    });
    return [...new Set(exact.concat(mixed))];
  }

  class GifWriter {
    // `samples` are a few frames that contain every colour the animation uses.
    constructor(width, height, samples) {
      this.width = width; this.height = height;
      this.palette = buildPalette(samples, 255);
      this.clear = this.palette.length; // one extra entry means "same as before"
      this.bits = Math.max(2, Math.ceil(Math.log2(this.palette.length + 1)));
      this.near = new Map(this.palette.map((c, i) => [c, i]));
      this.bytes = new Uint8Array(1 << 18); this.size = 0;
      this.last = null; this.held = 0; this.delayAt = -1;
      this.text('GIF89a'); this.short(width); this.short(height);
      this.byte(0xF0 | this.bits - 1); this.byte(0); this.byte(0);
      for (let i = 0; i < 1 << this.bits; i++) { const c = this.palette[i] || 0; this.byte(c >> 16); this.byte(c >> 8 & 255); this.byte(c & 255); }
      this.byte(0x21); this.byte(0xFF); this.byte(11); this.text('NETSCAPE2.0'); this.byte(3); this.byte(1); this.short(0); this.byte(0);
    }
    byte(v) {
      if (this.size === this.bytes.length) { const more = new Uint8Array(this.size * 2); more.set(this.bytes); this.bytes = more; }
      this.bytes[this.size++] = v;
    }
    short(v) { this.byte(v & 255); this.byte(v >> 8 & 255); }
    text(s) { for (const c of s) this.byte(c.charCodeAt(0)); }

    index(c) {
      let found = this.near.get(c);
      if (found !== undefined) return found;
      let least = Infinity;
      const r = c >> 16, g = c >> 8 & 255, b = c & 255;
      for (let i = 0; i < this.palette.length; i++) {
        const p = this.palette[i], dr = r - (p >> 16), dg = g - (p >> 8 & 255), db = b - (p & 255);
        const d = dr * dr * 3 + dg * dg * 6 + db * db;
        if (d < least) { least = d; found = i; }
      }
      this.near.set(c, found);
      return found;
    }

    // delay is in hundredths of a second
    add(rgba, delay) {
      const { width, height } = this, now = new Uint8Array(width * height);
      for (let i = 0, p = 0, c = -1, k = 0; i < now.length; i++, p += 4) {
        const next = rgba[p] << 16 | rgba[p + 1] << 8 | rgba[p + 2];
        if (next !== c) { c = next; k = this.index(c); }
        now[i] = k;
      }
      let x0 = 0, y0 = 0, x1 = width - 1, y1 = height - 1;
      if (this.last) {
        x0 = width; y0 = height; x1 = y1 = -1;
        for (let y = 0, i = 0; y < height; y++) for (let x = 0; x < width; x++, i++) if (now[i] !== this.last[i]) {
          if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; y1 = y;
        }
        if (x1 < 0 && this.held + delay < 65535) { // nothing moved: hold the previous frame longer
          this.held += delay;
          this.bytes[this.delayAt] = this.held & 255; this.bytes[this.delayAt + 1] = this.held >> 8;
          return;
        }
        if (x1 < 0) x0 = y0 = x1 = y1 = 0;
      }
      const w = x1 - x0 + 1, h = y1 - y0 + 1, pixels = new Uint8Array(w * h);
      for (let y = 0, i = 0; y < h; y++) for (let x = 0, at = (y + y0) * width + x0; x < w; x++, i++, at++) {
        pixels[i] = this.last && this.last[at] === now[at] ? this.clear : now[at];
      }
      this.byte(0x21); this.byte(0xF9); this.byte(4); this.byte(this.last ? 5 : 4);
      this.delayAt = this.size; this.held = delay; this.short(delay);
      this.byte(this.clear); this.byte(0);
      this.byte(0x2C); this.short(x0); this.short(y0); this.short(w); this.short(h); this.byte(0);
      this.pack(pixels);
      this.last = now;
    }

    pack(pixels) { // LZW, in blocks of at most 255 bytes
      const min = this.bits, reset = 1 << min, stop = reset + 1;
      const table = this.table || (this.table = new Uint16Array(4096 << 8));
      const block = new Uint8Array(255);
      let filled = 0, buffer = 0, held = 0, width = min + 1, next = stop + 1;
      const flush = () => { if (!filled) return; this.byte(filled); for (let i = 0; i < filled; i++) this.byte(block[i]); filled = 0; };
      const emit = code => {
        buffer |= code << held; held += width;
        while (held >= 8) { block[filled++] = buffer & 255; buffer >>= 8; held -= 8; if (filled === 255) flush(); }
      };
      this.byte(min);
      table.fill(0);
      emit(reset);
      let prefix = pixels[0];
      for (let i = 1; i < pixels.length; i++) {
        const k = pixels[i], at = prefix << 8 | k, known = table[at];
        if (known) { prefix = known; continue; }
        emit(prefix);
        if (next < 4096) {
          table[at] = next;
          if (next === 1 << width) width++;
          next++;
        } else { emit(reset); table.fill(0); width = min + 1; next = stop + 1; }
        prefix = k;
      }
      emit(prefix); emit(stop);
      if (held) { block[filled++] = buffer & 255; }
      flush();
      this.byte(0);
    }

    finish() { this.byte(0x3B); return this.bytes.slice(0, this.size); }
  }

  GifWriter.buildPalette = buildPalette;
  return GifWriter;
});
