'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const Rhei = require('../rhei.js');

const text = '# T\n- Shop -> [db] Orders: save\nOrders, 🍕 Pizza -> "a, b": x\n[db] Orders: big one\nPizza -> Shop -> [mail]';
const id = name => Rhei.parse(text).nodes.find(n => n.name === name).id;

test('marks say what each part of a line is', () => {
  const marks = line => Rhei.marks(line).map(([from, to, kind]) => `${kind} ${line.slice(from, to)}`);
  assert.deepEqual(marks('  A -> B, C --> D: hey: you'), ['arrow ->', 'arrow -->', 'label : hey: you']);
  assert.deepEqual(marks('1. [db] Orders <-> [mail] X'), ['icon [db]', 'arrow <->', 'icon [mail]']);
  assert.deepEqual(marks(' # T'), ['title # T']);
  assert.deepEqual(marks('// c'), ['comment // c']);
  assert.deepEqual(marks('@theme attic'), ['setting @theme attic']);
  assert.deepEqual(marks('Shop: open -> late'), ['label : open -> late']);
  assert.deepEqual(marks('plain'), []);
  assert.deepEqual(marks(''), []);
});

test('every mention of a box is found where it stands', () => {
  const rows = text.split('\n');
  for (const node of Rhei.parse(text).nodes) for (const m of node.mentions) {
    const word = rows[m.line - 1].slice(m.from + m.tag, m.to);
    assert.ok(word === '' || word.replace(/"/g, '') === node.name, `${node.name}: ${word}`);
  }
});

test('a box can be renamed everywhere at once', () => {
  assert.equal(Rhei.edit(text, id('Shop'), { name: ' The  store ' }), text.replaceAll('Shop', 'The store'));
  assert.equal(Rhei.edit(text, id('Orders'), { name: 'Old, new' }), text.replaceAll('Orders', '"Old, new"'));
  assert.equal(Rhei.edit(text, id('a, b'), { name: 'c' }), text.replace('"a, b"', 'c'));
  assert.equal(Rhei.edit(text, id('mail'), { name: 'Post' }), text.replace('[mail]', '[mail] Post'));
  assert.equal(Rhei.edit(text, 99, { name: 'x' }), text);
  assert.equal(Rhei.edit(text, 0, { name: '  ' }), text);
});

test('a box can be given another icon, none, or the usual one', () => {
  const icon = (name, value) => Rhei.edit(text, id(name), { icon: value });
  assert.equal(icon('Orders', 'table'), text.replace('[db]', '[table]').replace('\n[db] ', '\n'));
  assert.equal(icon('Orders', null), text.replaceAll('[db] ', ''));
  assert.equal(icon('Pizza', 'box'), text.replace('🍕', '[box]'));
  assert.equal(icon('Shop', ''), text.replace('Shop', '[none] Shop'));
  assert.equal(icon('mail', 'phone'), text.replace('[mail]', '[phone] mail'));
});

test('renaming never breaks the text, whatever the name', () => {
  for (const name of ['a -> b', 'x: y', '# z', '@theme', '1. one', '- dash', '[db]', '// c', 'say "hi"', 'a—>b', '%% x', 'α, β', '🍕 Pie', 'http://x.y:80/z']) {
    const model = Rhei.parse(Rhei.edit(text, 0, { name }));
    assert.deepEqual(model.issues, [], name);
    assert.equal(model.nodes.length, 5, name);
    assert.equal(model.steps.length, Rhei.parse(text).steps.length, name);
    assert.equal((model.nodes[0].emoji ? model.nodes[0].emoji + ' ' : '') + model.nodes[0].name, name.replace(/"/g, "'"), name);
  }
});

test('settings become lines of the text, and the usual ones leave none', () => {
  const attic = Rhei.set(text, 'theme', 'attic');
  assert.equal(attic, text.replace('# T\n', '# T\n@theme attic\n'));
  assert.equal(Rhei.set(attic, 'theme', 'olive'), attic.replace('attic', 'olive'));
  assert.equal(Rhei.set(attic, 'theme', 'auto'), text);
  assert.equal(Rhei.set('A -> B', 'play', 'flow'), '@play flow\nA -> B');
  assert.equal(Rhei.set('graph TD\na --> b', 'play', 'flow'), '@play flow\n@direction down\n\na -> b');
  for (const key in Rhei.settings) for (const value of Rhei.settings[key]) assert.equal(Rhei.render(Rhei.set(text, key, value)).settings[key], value);
});
