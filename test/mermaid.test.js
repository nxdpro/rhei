'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const Rhei = require('../rhei.js');

const lines = text => Rhei.fromMermaid(text).trim().split('\n').filter(Boolean);

test('it knows Mermaid from its own text', () => {
  for (const yes of ['graph LR\nA-->B', 'flowchart TD\nA-->B', 'sequenceDiagram\nA->>B: x', 'stateDiagram-v2\nA-->B', '%% note\n\ngraph TD\nA-->B', '---\ntitle: x\n---\ngraph TD\nA-->B', '```mermaid\ngraph TD\nA-->B\n```']) assert.ok(Rhei.isMermaid(yes), yes);
  for (const no of ['A --> B', '# graph\nA -> B', 'graph of things -> x', 'pie\n"a": 1', '']) assert.ok(!Rhei.isMermaid(no), no);
  assert.equal(Rhei.fromMermaid('pie\n"a": 1'), null);
});

test('what stands before the diagram is read past, quickly', () => {
  assert.deepEqual(lines('\n%%{init: {\n "theme": "dark"\n}}%%\n---\nconfig:\n  look: x\ntitle: "Two steps"\n---\n\n%% hi\nflowchart LR; a --> b'), ['# Two steps', '@direction right', 'a -> b']);
  assert.deepEqual(lines('sequenceDiagram\ntitle: Tea\nA->>B: x'), ['# Tea', 'A -> B: x']);
  assert.deepEqual(lines('graph TD\naccTitle: T\naccDescr {\nword\n}\na["`one\n two`"] --> b\n```\nafter --> this'), ['# T', '@direction down', 'one two -> b']);
  const began = Date.now();
  for (const text of ['  \n'.repeat(5000) + 'A -> B', '---\n' + 'title: a\n'.repeat(5000), 'graph TD\n' + 'a --> b;\n'.repeat(5000), 'graph TD\na --' + ' '.repeat(20000) + 'x', '%% x\n'.repeat(5000)]) Rhei.parse(text);
  assert.ok(Date.now() - began < 2000, `${Date.now() - began} ms`);
});

test('flowcharts: shapes, arrows, labels, chains and groups of boxes', () => {
  assert.deepEqual(lines('flowchart TD\n A[Start here] -->|go| B(Work)\n B -.-> C[(Orders)]\n C ==> D{Good?} & E((End))\n D -- yes --> F([Ship, now])\n F <--> A\n A --> B --> C'), [
    '@direction down', 'Start here -> Work: go', 'Work --> [db] Orders', 'Orders -> Good?, End', 'Good? -> "Ship, now": yes', '"Ship, now" <-> Start here', 'Start here -> Work', 'Work -> Orders']);
});

test('flowcharts: styling is left out, words are kept', () => {
  assert.deepEqual(lines('graph LR; classDef x fill:#f00; a-b["Web <b>app</b><br/>v2"]:::x --> c[fa:fa-car Car]; style c fill:#fff; linkStyle 0 stroke:red; click c "http://x"; a-b ~~~ c'), ['@direction right', 'Web app v2 -> Car']);
  assert.deepEqual(lines('graph LR\nsubgraph s1 [My cloud]\n a --> b\nend\nu --> s1'), ['@direction right', 'a -> b', 'u -> My cloud']);
});

test('sequence diagrams map line by line', () => {
  assert.deepEqual(lines('sequenceDiagram\nactor A as Ann\nparticipant S as Shop\nA->>+S: order: 2 hats\nNote over A: hi\nloop daily\nS-->>-A: ok\nend\nS->>S: count'), ['[user] Ann -> Shop: order: 2 hats', 'Shop --> Ann: ok', 'Shop -> Shop: count']);
});

test('state diagrams', () => {
  assert.deepEqual(lines('stateDiagram-v2\n[*] --> Idle\nstate "In flight" as F\nIdle --> F: take off\nF --> [*]'), ['Start -> Idle', 'Idle -> In flight: take off', 'In flight -> End']);
});

test('what comes out has no mistakes in it, and Mermaid can be drawn directly', () => {
  for (const text of ['flowchart TD\nA["a, b: c -> d"] --> B["# x"]\nB --> C["1. one"]\nC --> D["@x"]\nD --> E["[y] z"]\nE --> F["- f"]', 'sequenceDiagram\nA->>B: x\nB-->>A: y']) {
    const out = Rhei.render(text);
    assert.deepEqual(out.issues, []);
    assert.ok(out.steps.length >= 2);
  }
  const m = Rhei.parse('flowchart TD\nA["a, b: c -> d"] --> B["# x"]\nB --> C["1. one"]\nC --> D["@x"]\nD --> E["[y] z"]\nE --> F["- f"]');
  assert.deepEqual(m.nodes.map(n => n.name), ['a, b: c -> d', '# x', '1. one', '@x', '[y] z', '- f']);
});
