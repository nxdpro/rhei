'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');
const Rhei = require('../rhei.js');

const bin = path.join(__dirname, '..', 'cli.js');
const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'rhei-'));
test.after(() => fs.rmSync(folder, { recursive: true, force: true }));
const run = (args, input = '') => spawnSync(process.execPath, [bin, ...args], { cwd: folder, input, encoding: 'utf8' });
const put = (name, text) => fs.writeFileSync(path.join(folder, name), text);
const get = name => fs.readFileSync(path.join(folder, name), 'utf8');

test('writes the picture next to its text', () => {
  put('a.rhei', 'A -> B: hi'); put('b.mmd', 'graph LR\nX --> Y');
  const done = run(['a.rhei', 'b.mmd']);
  assert.equal(done.status, 0, done.stderr);
  assert.equal(get('a.svg'), Rhei.svg('A -> B: hi') + '\n');
  assert.match(get('b.svg'), /<svg/);
});

test('works through pipes', () => {
  const done = run([], 'A -> B');
  assert.equal(done.status, 0);
  assert.equal(done.stdout, Rhei.svg('A -> B') + '\n');
});

test('options reach the picture, and a picture can be drawn again from itself', () => {
  put('c.rhei', 'A -> B');
  assert.equal(run(['c.rhei', '--theme', 'attic', '--direction=down', '-o', 'out.svg']).status, 0);
  assert.equal(get('out.svg'), Rhei.svg('A -> B', { theme: 'attic', direction: 'down' }) + '\n');
  assert.equal(run(['out.svg', '--theme', 'olive', '-o', 'again.svg']).status, 0);
  assert.equal(get('again.svg'), Rhei.svg('A -> B', { theme: 'olive' }) + '\n');
});

test('mistakes are reported with file and line', () => {
  put('bad.rhei', 'A -> B\nA ->\n');
  const done = run(['bad.rhei', '--check']);
  assert.equal(done.status, 1);
  assert.match(done.stderr, /^bad\.rhei:2: The arrow needs a name on its right/);
  assert.ok(!fs.existsSync(path.join(folder, 'bad.svg')));
  assert.equal(run(['bad.rhei']).status, 0);
});

test('says clearly what is wrong', () => {
  put('x.svg', '<svg xmlns="http://www.w3.org/2000/svg"></svg>');
  for (const [args, message] of [[['nope.rhei'], /Cannot read nope\.rhei/], [['--theme', 'pink'], /--theme can be/], [['--what'], /Unknown option --what/], [['x.svg'], /not made with Rhei/], [['a.rhei', 'c.rhei', '-o', 'one.svg'], /one diagram at a time/], [['a.rhei', '-o'], /-o needs a value/]]) {
    const done = run(args);
    assert.equal(done.status, 1, args.join(' '));
    assert.match(done.stderr, message);
  }
});

test('help and version', () => {
  assert.match(run(['--help']).stdout, /rhei diagram\.rhei/);
  assert.equal(run(['--version']).stdout.trim(), require('../package.json').version);
});
