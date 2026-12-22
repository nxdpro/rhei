'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const Rhei = require('../rhei.js');
const { readXml, randomDiagram } = require('./helpers.js');

const STORY = '# Shop\nCustomer -> Shop: buys\nShop <-> Bank: charge\nBank --> Shop: ok\nShop -> Shop: think\nShop -> Mail, Truck';
const NASTY = [
  '# <script>alert(1)</script>\n<img src=x onerror=alert(1)> -> "&quot;&amp;": </text><script>alert(2)</script>',
  'A" onload="alert(1) -> B\' x=\'1: ]]> --> <!-- -->',
  '&lt;b&gt; -> &#60;i&#62;: &bogus; & && 100%',
  '[javascript:alert(1)] X -> Y',
  '\u0001\u0008A\uFFFF -> \uD800B: \uDC00c',
  '👩🏽‍💻 Dev -> 🇬🇷: Γειά σου, “κόσμε”',
];

test('every picture is well-formed XML', () => {
  for (const text of [STORY, '', 'A', ...NASTY]) for (const play of ['story', 'flow', 'off']) for (const at of [undefined, 1.3]) {
    assert.doesNotThrow(() => readXml(Rhei.svg(text, { play, at })), text);
  }
  for (let seed = 1; seed < 60; seed++) readXml(Rhei.svg(randomDiagram(seed)));
});

test('text can never become markup', () => {
  for (const text of NASTY) for (const e of readXml(Rhei.svg(text))) {
    assert.match(e.name, /^(svg|title|desc|metadata|style|rect|text|defs|path|g|use|animate)$/);
    for (const key in e.attributes) {
      assert.ok(!/^on/i.test(key), key);
      if (key === 'href') assert.match(e.attributes[key], /^#rhei-[\w-]+$/);
    }
  }
});

test('nothing is loaded from anywhere, and there is no script', () => {
  const svg = Rhei.svg(STORY);
  assert.doesNotMatch(svg, /<script|<foreignObject|<image|@import|url\(/i);
  assert.deepEqual(svg.match(/https?:\/\/[^"' )<]+/g), ['http://www.w3.org/2000/svg']);
});

test('ids are unique and every reference finds its target', () => {
  const all = readXml(Rhei.svg(STORY)), ids = all.map(e => e.attributes.id).filter(Boolean);
  assert.equal(new Set(ids).size, ids.length);
  for (const e of all) if (e.attributes.href) assert.ok(ids.includes(e.attributes.href.slice(1)));
  for (const id of all[0].attributes['aria-labelledby'].split(' ')) assert.ok(ids.includes(id));
});

test('two different pictures on one page do not share ids', () => {
  const id = (text, o) => readXml(Rhei.svg(text, o))[0].attributes.id;
  assert.notEqual(id('A -> B'), id('A -> C'));
  assert.notEqual(id('A -> B'), id('A -> B', { direction: 'down' }));
  assert.notEqual(id('A -> B'), id('A -> B', { theme: 'attic' }));
});

test('animations are valid and all share one clock', () => {
  for (const play of ['story', 'flow']) for (const speed of ['slow', 'normal', 'fast']) {
    const picture = Rhei.render(STORY, { play, speed });
    const moving = readXml(picture.svg).filter(e => e.name === 'animate');
    assert.ok(moving.length > 10);
    for (const { attributes: a } of moving) {
      const times = a.keyTimes.split(';').map(Number), values = a.values.split(';').map(Number);
      assert.equal(times.length, values.length);
      assert.equal(times[0], 0); assert.equal(times[times.length - 1], 1);
      times.forEach((t, i) => assert.ok(!i || t >= times[i - 1]));
      values.forEach(v => assert.ok(Number.isFinite(v)));
      assert.ok(Math.abs(parseFloat(a.dur) - picture.duration) < 0.01);
      assert.equal(a.repeatCount, 'indefinite');
    }
  }
});

test('@play off and stills hold no animation', () => {
  assert.doesNotMatch(Rhei.svg(STORY, { play: 'off' }), /<animate/);
  assert.doesNotMatch(Rhei.svg(STORY, { at: 2 }), /<animate/);
  assert.equal(Rhei.render(STORY, { play: 'off' }).duration, 0);
});

test('steps follow the lines of the text, one after another', () => {
  const { steps, duration } = Rhei.render(STORY);
  assert.deepEqual(steps.map(s => s.line), [2, 3, 4, 5, 6]);
  steps.forEach((s, i) => { assert.ok(s.end > s.start); if (i) assert.ok(Math.abs(s.start - steps[i - 1].end) < 1e-9); });
  assert.ok(steps[steps.length - 1].end < duration);
});

test('people who ask for less motion get a still picture', () => {
  const svg = Rhei.svg(STORY);
  assert.match(svg, /@media\(prefers-reduced-motion:reduce\)\{[^}]*\.motion\{display:none\}\}/);
  for (const e of readXml(svg)) if (e.name === 'animate') {
    let up = e.parent;
    while (up && !/motion/.test(up.attributes.class || '')) up = up.parent;
    assert.ok(up, 'an animation outside .motion');
  }
});

test('the picture carries its own text', () => {
  for (const text of [STORY, ...NASTY.slice(0, 4), 'A -> B\r\n\r\n  C -> D  \n']) assert.equal(Rhei.sourceOf(Rhei.svg(text)), text);
  assert.equal(Rhei.sourceOf(Rhei.svg(STORY, { source: false })), null);
  assert.equal(Rhei.sourceOf('<svg></svg>'), null);
});

test('it can be read aloud', () => {
  const all = readXml(Rhei.svg(STORY));
  assert.equal(all.find(e => e.name === 'title').text, 'Shop');
  assert.equal(all.find(e => e.name === 'desc').text, '1. Customer to Shop: buys. 2. Shop to and from Bank: charge. 3. Bank to Shop: ok. 4. Shop to Shop: think. 5. Shop to Mail and Truck');
  assert.equal(all[0].attributes.role, 'img');
});

test('text is easy to read in every theme', () => {
  const light = hex => { const c = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(v => v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
  const contrast = (a, b) => { const [x, y] = [light(a), light(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  for (const name of Rhei.themes) {
    const t = Rhei.palette(name);
    const pairs = { title: [t.ink, t.bg], label: [t.text, t.bg], 'active label': [t.on, t.drop] };
    for (const role of ['person', 'work', 'store', 'outside']) pairs[role] = [t[role][2], t[role][0]];
    for (const key in pairs) assert.ok(contrast(...pairs[key]) >= 4.5, `${name}: ${key} has contrast ${contrast(...pairs[key]).toFixed(2)}`);
    assert.ok(contrast(t.drop, t.bg) >= 3, `${name}: drop ${contrast(t.drop, t.bg).toFixed(2)}`);
  }
});
