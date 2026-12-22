'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const Rhei = require('../rhei.js');
const { randomDiagram } = require('./helpers.js');

const PICTURES = Number(process.env.PICTURES) || 300;

function along(points) {
  const out = [];
  for (let i = 0; i + 3 < points.length; i += 3) for (let k = 0; k <= 24; k++) {
    const t = k / 24, u = 1 - t, [a, b, c, d] = points.slice(i, i + 4);
    out.push([0, 1].map(j => u * u * u * a[j] + 3 * u * u * t * b[j] + 3 * u * t * t * c[j] + t * t * t * d[j]));
  }
  return out;
}
const touch = (a, b, gap) => Math.abs(a.x - b.x) < (a.w + b.w) / 2 + gap && Math.abs(a.y - b.y) < (a.h + b.h) / 2 + gap;

for (const direction of ['right', 'down']) {
  test(`${PICTURES} random diagrams stay tidy (${direction})`, () => {
    for (let seed = 1; seed <= PICTURES; seed++) {
      const text = randomDiagram(seed), { plan, model, width, height } = Rhei.render(text, { direction });
      const where = `\nseed ${seed}\n${text}`;
      const labels = plan.edges.map((e, i) => e.label && { i, ...e.label }).filter(Boolean);
      plan.nodes.forEach((a, i) => {
        assert.ok(a.x - a.w / 2 >= 10 && a.y - a.h / 2 >= 10 && a.x + a.w / 2 <= width - 10 && a.y + a.h / 2 <= height - 10, 'a box leaves the picture' + where);
        for (let j = 0; j < i; j++) assert.ok(!touch(a, plan.nodes[j], 8), `boxes ${i} and ${j} touch` + where);
        for (const l of labels) assert.ok(!touch(a, l, 0), `label of arrow ${l.i} is on box ${i}` + where);
      });
      labels.forEach((l, i) => { for (let j = 0; j < i; j++) assert.ok(!touch(l, labels[j], 0), `labels ${l.i} and ${labels[j].i} touch` + where); });
      plan.edges.forEach((e, i) => {
        const { from, to } = model.edges[i], path = along(e.points);
        const holds = (box, [x, y]) => Math.abs(x - box.x) <= box.w / 2 + 0.1 && Math.abs(y - box.y) <= box.h / 2 + 0.1;
        assert.ok(holds(plan.nodes[from], path[0]) && holds(plan.nodes[to], path[path.length - 1]), `arrow ${i} is not attached` + where);
        for (const [x, y] of path) {
          assert.ok(x > 4 && y > 4 && x < width - 4 && y < height - 4, `arrow ${i} leaves the picture` + where);
          plan.nodes.forEach((b, n) => assert.ok(n === from || n === to || Math.abs(x - b.x) > b.w / 2 - 1 || Math.abs(y - b.y) > b.h / 2 - 1, `arrow ${i} runs through box ${n}` + where));
        }
      });
    }
  });
}

test('a simple chain is a straight line', () => {
  for (const [direction, axis] of [['right', 'y'], ['down', 'x']]) {
    const { plan } = Rhei.render('A -> B: one\nB -> C: two\nC -> D: three', { direction });
    const first = plan.nodes[0][axis];
    for (const n of plan.nodes) assert.ok(Math.abs(n[axis] - first) < 0.01);
    for (const e of plan.edges) for (const p of e.points) assert.ok(Math.abs(p[axis === 'x' ? 0 : 1] - first) < 0.01);
  }
});

test('a reply runs back beside the question', () => {
  const { plan } = Rhei.render('A -> B: ask\nB --> A: answer', { direction: 'right' });
  const [ask, answer] = plan.edges;
  assert.ok(ask.points[0][0] < ask.points[ask.points.length - 1][0]);
  assert.ok(answer.points[0][0] > answer.points[answer.points.length - 1][0]);
  assert.ok(Math.abs(ask.label.y - answer.label.y) >= 24);
});

test('the story reads from left to right, and long ones turn downwards', () => {
  assert.equal(Rhei.render('A -> B -> C').plan.right, true);
  assert.equal(Rhei.render(Array.from({ length: 14 }, (_, i) => `Step ${i} -> Step ${i + 1}: and then`).join('\n')).plan.right, false);
});

test('the same text always gives the same picture', () => {
  for (let seed = 1; seed < 20; seed++) assert.equal(Rhei.svg(randomDiagram(seed)), Rhei.svg(randomDiagram(seed)));
});
