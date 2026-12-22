'use strict';
// What the documents show must be true: pictures are up to date, texts have no mistakes, links lead somewhere.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const Rhei = require('../rhei.js');

const root = path.join(__dirname, '..');
const read = name => fs.readFileSync(path.join(root, name), 'utf8');
const good = (text, where) => assert.deepEqual(Rhei.parse(text).issues, [], where);
const examples = fs.readdirSync(path.join(root, 'examples')).filter(f => f.endsWith('.rhei'));

test('every example has no mistakes and its picture is up to date (npm run examples)', () => {
  assert.ok(examples.length > 5);
  for (const file of examples) {
    const text = read('examples/' + file);
    good(text, file);
    assert.ok(read('examples/' + file.replace('.rhei', '.svg')) === Rhei.svg(text) + '\n', `${file} was changed but not drawn again`);
  }
  for (const theme of Rhei.settings.theme.slice(1)) {
    assert.ok(read(`examples/looks/${theme}.svg`) === Rhei.svg(read('examples/looks/look.rhei'), { theme, numbers: 'off' }) + '\n', `looks/${theme}.svg is old`);
  }
});

test('the README shows real files, and its links open the examples', () => {
  const text = read('README.md');
  for (const [, target] of text.matchAll(/(?:\]\(|src="|href=")([^)"]+)/g)) {
    if (target.startsWith('#')) assert.ok([...text.matchAll(/^#+ (.+)$/gm)].some(([, h]) => '#' + h.toLowerCase().replace(/[^\w -]/g, '').replace(/ /g, '-') === target), target);
    else if (!/^https?:/.test(target)) assert.ok(fs.existsSync(path.join(root, target)), target);
  }
  const sent = [...text.matchAll(/#z=([\w-]+)/g)].map(([, code]) => zlib.inflateRawSync(Buffer.from(code, 'base64url')).toString());
  assert.equal(sent.length, 4);
  for (const one of sent) assert.ok(examples.some(f => read('examples/' + f).trim() === one), one);
  assert.ok(text.includes('```\n' + read('examples/checkout.rhei').trim() + '\n```'));
});

test('everything the README says you can type is understood', () => {
  const table = read('README.md').split('## What you can type')[1].split('\n## ')[0];
  const lines = [...table.matchAll(/^\| `([^`]+)` \| [^`]*\|$/gm)].map(m => m[1]);
  assert.equal(lines.length, 11);
  for (const line of lines) good(line, line);
  for (const key in Rhei.settings) {
    const row = table.match(new RegExp('^\\| `@' + key + '` \\| (.+) \\|$', 'm'));
    assert.deepEqual([...row[1].matchAll(/`(\w+)`/g)].map(m => m[1]).sort(), [...Rhei.settings[key]].sort(), key);
  }
});

test('what AI assistants are told is understood', () => {
  const [, first, second] = read('skills/rhei/SKILL.md').match(/## What to write\n\n```\n([^]*?)\n```[^]*## Example\n\n```\n([^]*?)\n```/);
  good(second, 'example');
  for (const line of first.split('\n')) good(line.startsWith('@') ? line.split(/\s{2,}/)[0] : line.split(/\s{4,}/)[0], line);
  for (const key in Rhei.settings) for (const value of Rhei.settings[key]) assert.match(first.split('@' + key)[1].split('\n')[0], new RegExp('\\b' + value + '\\b'));
  const page = read('index.html').match(/id="ai-code"[^>]*>([^]*?)<\/pre>/)[1];
  good(page.split('happen:\n')[1].split('\n\n')[0], 'page');
});

test('the page has every part its script looks for', () => {
  const page = read('index.html'), script = read('app/app.js');
  const made = [...(page + script).matchAll(/\bid="([\w-]+)"/g)].map(m => m[1]);
  for (const [, id] of script.matchAll(/\$\('([\w-]+)'\)/g)) assert.ok(made.includes(id), id);
  for (const [, file] of page.matchAll(/(?:src|href)="((?!https?:|#)[^"]+)"/g)) assert.ok(fs.existsSync(path.join(root, file)), file);
  assert.equal(new Set(made).size, made.length, 'an id is used twice');
});

test('one version number everywhere', () => {
  for (const file of ['package.json', '.claude-plugin/plugin.json']) assert.equal(JSON.parse(read(file)).version, Rhei.version, file);
});
