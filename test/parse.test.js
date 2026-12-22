'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const Rhei = require('../rhei.js');

const names = m => m.nodes.map(n => n.name);
const arrows = m => m.edges.map(e => `${names(m)[e.from]} ${e.both ? '<' : ''}${e.dashed ? '--' : '-'}> ${names(m)[e.to]}${e.label ? ': ' + e.label : ''}`);
const read = text => { const m = Rhei.parse(text); return { ...m, names: names(m), arrows: arrows(m) }; };

test('one arrow makes two boxes', () => {
  const m = read('A -> B');
  assert.deepEqual(m.names, ['A', 'B']);
  assert.deepEqual(m.arrows, ['A -> B']);
  assert.deepEqual(m.issues, []);
});

test('spaces around arrows and colons are optional', () => {
  assert.deepEqual(read('A->B:hello').arrows, ['A -> B: hello']);
  assert.deepEqual(read('  A   ->   B   :   hello  ').arrows, ['A -> B: hello']);
});

test('every way of writing an arrow', () => {
  const same = { '->': 'A -> B', '-->': 'A --> B', '--->': 'A --> B', '<-': 'B -> A', '<--': 'B --> A', '<->': 'A <-> B', '<-->': 'A <--> B', '=>': 'A -> B', '==>': 'A -> B',
    '→': 'A -> B', '←': 'B -> A', '↔': 'A <-> B', '⇢': 'A --> B', '➡️': 'A -> B', '—>': 'A --> B', '–>': 'A --> B' };
  for (const arrow in same) assert.deepEqual(read(`A ${arrow} B`).arrows, [same[arrow]], arrow);
});

test('commas fan out and in, as one step', () => {
  const m = read('A -> B, C: go\nB, C -> D');
  assert.deepEqual(m.arrows, ['A -> B: go', 'A -> C: go', 'B -> D', 'C -> D']);
  assert.deepEqual(m.steps.map(s => s.edges), [[0, 1], [2, 3]]);
});

test('a chain is several steps and the words belong to the last arrow', () => {
  const m = read('A -> B --> C: done');
  assert.deepEqual(m.arrows, ['A -> B', 'B --> C: done']);
  assert.equal(m.steps.length, 2);
});

test('names are the same box whatever their case, accents or spacing', () => {
  assert.deepEqual(read('API -> Πελάτης\napi  -> ΠΕΛΑΤΗΣ').names, ['API', 'Πελάτης']);
});

test('ports, addresses and times survive the colon rule', () => {
  assert.deepEqual(read('App -> localhost:3000: GET /').arrows, ['App -> localhost:3000: GET /']);
  assert.deepEqual(read('App -> https://example.com').names, ['App', 'https://example.com']);
  assert.deepEqual(read('A -> B: at 10:30: sharp').arrows, ['A -> B: at 10:30: sharp']);
});

test('words after the colon are kept as typed', () => {
  assert.deepEqual(read('A -> B: “hi”, x -> y, 100%').arrows, ['A -> B: “hi”, x -> y, 100%']);
});

test('quotes protect commas, colons and arrows in a name', () => {
  assert.deepEqual(read('"Smith, Jones: law -> order" -> «Α, Β»').names, ['Smith, Jones: law -> order', 'Α, Β']);
  assert.deepEqual(read('[db] "Orders, main" -> B').names, ['Orders, main', 'B']);
});

test('title, comments, notes, icons and settings', () => {
  const m = read('# My title\n// ignored\n%% ignored too\n@theme attic\n@direction down\n[bank] Stripe -> Shop\nShop: sells hats\n🦊 GitLab -> Shop\n[none] API -> Shop');
  assert.equal(m.title, 'My title');
  assert.deepEqual(m.settings, { theme: 'attic', direction: 'down' });
  assert.deepEqual(m.nodes.map(n => [n.name, n.icon, n.emoji, n.note]), [['Stripe', 'bank', '', ''], ['Shop', 'shop', '', 'sells hats'], ['GitLab', '', '🦊', ''], ['API', '', '', '']]);
  assert.deepEqual(m.issues, []);
});

test('lists pasted from a chat or a note just work', () => {
  assert.deepEqual(read('1. A -> B\n2) B -> C\n- C -> D\n* D -> E').names, ['A', 'B', 'C', 'D', 'E']);
});

test('mistakes are explained and never stop the drawing', () => {
  const m = read('A ->\n-> B\nA > B\n@theme pink\n@colour red\n[zzz] Q -> A\nA -> C');
  assert.deepEqual(m.issues.map(i => i.line), [1, 2, 3, 4, 5, 6]);
  assert.ok(m.arrows.includes('A -> C'));
});

test('odd input does not break it', () => {
  for (const text of ['', '\n\n', '->', '-> ->', ':', ',', '"', '"A -> B', '[', '[]', '@', '#', '# ', 'A -> : x', '\u0000A -> \u0007B', '\uD800 -> \uDC00', '🇬🇷 -> 👨‍👩‍👧‍👦', 'A'.repeat(5000) + ' -> B', '\uFEFFA -> B\r\nB -> C\rC -> D']) {
    assert.doesNotThrow(() => Rhei.render(text), JSON.stringify(text.slice(0, 30)));
  }
});

test('huge input is cut, not hung', () => {
  const m = Rhei.parse(Array.from({ length: 3000 }, (_, i) => `N${i} -> N${i + 1}`).join('\n'));
  assert.ok(m.nodes.length <= 200 && m.edges.length <= 400);
  assert.match(m.issues[0].message, /Only the first/);
});

test('names pick a fitting icon', () => {
  const want = { Postgres: 'db', 'Customer DB': 'db', Customer: 'user', 'Payment API': 'card', 'User service': 'gear', 'API gateway': 'flow', 'Email queue': 'layers', 'Is it paid?': 'question', 'Mobile app': 'phone', S3: 'disk', GPT: 'ai', 'Support agent': 'chat',
    'data warehouse': 'db', Warehouse: 'warehouse', UserService: 'gear', 'Πελάτης': 'user', 'ΤΡΑΠΕΖΑ': 'bank', 'Βάση δεδομένων': 'db', Kunde: 'user', Factura: 'receipt', Blorp: '' };
  for (const name in want) assert.equal(Rhei.guessIcon(name), want[name], name);
});

test('every word in the dictionary leads to an icon that exists', () => {
  for (const icon of Rhei.icons) assert.match(Rhei.iconPath(icon), /^M[-\dMLHVCSQTAZ .,]+$/i, icon);
  for (const word of ['cron', 'webhook', 'plane', 'coffee', 'water', 'heart', 'truck', 'phone']) assert.ok(Rhei.icons.includes(Rhei.guessIcon(word)), word);
});
