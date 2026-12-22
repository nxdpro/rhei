'use strict';

// A strict little XML reader: throws on anything a browser would refuse in an
// SVG file. Returns the elements in document order.
function readXml(text) {
  const found = [], open = [];
  const entity = s => { const bad = s.match(/&(?!(amp|lt|gt|quot|apos|#\d+|#x[\da-fA-F]+);)/); if (bad) throw new Error('bare & in ' + s.slice(bad.index, bad.index + 30)); };
  let at = 0;
  const token = /<(\/?)([A-Za-z][\w:-]*)((?:\s+[\w:-]+="[^"<]*")*)\s*(\/?)>/y;
  while (at < text.length) {
    const next = text.indexOf('<', at);
    const words = text.slice(at, next < 0 ? text.length : next);
    entity(words);
    if (/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/.test(words)) throw new Error('control character');
    if (words.trim() && !open.length) throw new Error('text outside the root');
    if (open.length) open[open.length - 1].text += words;
    if (next < 0) break;
    token.lastIndex = next;
    const m = token.exec(text);
    if (!m) throw new Error('bad tag at ' + text.slice(next, next + 60));
    at = token.lastIndex;
    const [, closing, name, attributes, selfClosing] = m;
    if (closing) { const last = open.pop(); if (!last || last.name !== name) throw new Error(`</${name}> closes ${last && last.name}`); continue; }
    const element = { name, attributes: {}, text: '', parent: open[open.length - 1] || null };
    for (const [, key, value] of attributes.matchAll(/([\w:-]+)="([^"]*)"/g)) {
      if (key in element.attributes) throw new Error('attribute twice: ' + key);
      entity(value); element.attributes[key] = value;
    }
    found.push(element);
    if (!selfClosing) open.push(element);
  }
  if (open.length) throw new Error('never closed: ' + open.map(e => e.name));
  return found;
}

// The same random numbers on every run.
function random(seed) {
  const next = () => (seed = (Math.imul(seed, 1103515245) + 12345) & 0x7fffffff) / 0x7fffffff;
  return { next, int: n => Math.floor(next() * n), pick: list => list[Math.floor(next() * list.length)] };
}

const WORDS = ['API', 'Customer', 'Postgres', 'Payment provider', 'A very long name for one single box', 'Σύστημα πληρωμών', 'Q', 'データベース', 'Mail', 'Redis cache', 'Internationalization', 'x'];
const LABELS = ['', '', 'ok', 'POST /orders', 'a rather long sentence that explains what is going on here', 'ναι', 'charge the card'];

function randomDiagram(seed) {
  const r = random(seed), n = 2 + r.int(seed % 10 === 0 ? 28 : 11);
  const name = () => { const i = r.int(n); return WORDS[i % WORDS.length] + (i >= WORDS.length ? ' ' + i : ''); };
  let text = r.next() < 0.4 ? '# Some title\n' : '';
  for (let i = 0, m = 1 + r.int(n * 1.8); i < m; i++) {
    const a = name(), b = r.next() < 0.05 ? a : name(), label = r.pick(LABELS);
    text += a + (r.next() < 0.7 ? ' -> ' : r.pick([' -> ', ' --> ', ' <-> ', ' <- '])) + b + (r.next() < 0.15 ? ', ' + name() : '') + (label ? ': ' + label : '') + '\n';
  }
  return text;
}

module.exports = { readXml, random, randomDiagram };
