'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const C = require('../core.js');

const T = '2026-12-22'; // a Tuesday
function home(names = ['A', 'B', 'C']) {
  const s = C.emptyState();
  const ids = names.map((n) => C.newPerson(s, n).id);
  return { s, ids };
}
function chore(s, fields) {
  const c = C.newChore(s, Object.assign({ title: 'Job', points: 2, start: T }, fields), T);
  return c;
}

test('dates: days, weeks and months across year ends and clock changes', () => {
  assert.equal(C.addDays('2026-12-31', 1), '2027-01-01');
  assert.equal(C.addDays('2026-03-01', -1), '2026-02-28');
  assert.equal(C.daysBetween('2026-03-27', '2026-04-03'), 7);
  assert.equal(C.daysBetween('2026-10-24', '2026-10-26'), 2);
  assert.equal(C.weekday(T), 2);
  assert.equal(C.weekStart(T, 1), '2026-12-21');
  assert.equal(C.weekStart(T, 6), '2026-12-19');
  assert.equal(C.weekStart(T, 0), '2026-12-20');
  assert.equal(C.daysInMonth(2028, 2), 29);
  assert.equal(C.parseDay('2026-02-30'), null);
  assert.deepEqual(C.range('2026-12-30', '2027-01-02'), ['2026-12-30', '2026-12-31', '2027-01-01', '2027-01-02']);
});

test('schedules: every few days, set weekdays and monthly, cleaned up when odd', () => {
  const every3 = { type: 'interval', every: 3 };
  assert.equal(C.after(every3, '2026-12-22'), '2026-12-25');
  const sunWed = C.cleanSched({ type: 'weekly', days: [3, 0, 3, 9] });
  assert.deepEqual(sunWed.days, [0, 3]);
  assert.equal(C.onOrAfter(sunWed, T), '2026-12-23');
  assert.equal(C.after(sunWed, '2026-12-23'), '2026-12-27');
  const the31st = { type: 'monthly', dom: 31 };
  assert.equal(C.onOrAfter(the31st, '2027-02-01'), '2027-02-28');
  assert.equal(C.after(the31st, '2027-02-28'), '2027-03-31');
  assert.equal(C.onOrAfter({ type: 'monthly', dom: 5 }, '2026-12-22'), '2027-01-05');
  assert.deepEqual(C.cleanSched({ type: 'interval', every: 0 }), { type: 'interval', every: 7 });
  assert.deepEqual(C.cleanSched({ type: 'weekly', days: [] }), { type: 'weekly', days: [6] });
  assert.deepEqual(C.cleanSched(null), { type: 'interval', every: 7 });
  assert.ok(Math.abs(C.perMonth(sunWed) - 8.7) < 0.01);
});

test('due date: starts on the start day, then counts from the last time, and a move only pushes it later', () => {
  const { s } = home();
  const c = chore(s, { sched: { type: 'interval', every: 7 } });
  assert.equal(C.dueDate(c), T);
  C.close(s, c.id, { date: '2026-12-24' });
  assert.equal(C.dueDate(c), '2026-12-31');
  c.snooze = '2026-12-28';
  assert.equal(C.dueDate(c), '2026-12-31');
  C.snooze(s, c.id, T, 1);
  assert.equal(C.dueDate(c), '2027-01-01');
});

test('set days: doing it early does not bring the same day back, and missed weeks count once', () => {
  const { s } = home();
  const c = chore(s, { sched: { type: 'weekly', days: [3] }, start: '2026-11-01' });
  assert.equal(C.dueDate(c), '2026-11-04');
  C.close(s, c.id, { date: T }); // weeks late
  assert.equal(C.dueDate(c), '2026-12-23');
  C.close(s, c.id, { date: T }); // a day early
  assert.equal(C.dueDate(c), '2026-12-30');
  assert.equal(s.log.length, 2);
});

test('taking turns: in order, after whoever did it, and skipping anyone who is away', () => {
  const { s, ids: [a, b, c] } = home();
  const ch = chore(s, { sched: { type: 'interval', every: 1 } });
  ch.turn = a;
  assert.equal(C.assignee(s, ch, T), a);
  C.close(s, ch.id, { date: T });
  assert.equal(ch.turn, b);
  C.close(s, ch.id, { date: '2026-12-23', who: c }); // C covered for B
  assert.equal(ch.turn, a);
  C.findPerson(s, a).away = { from: '2026-12-24', to: '2026-12-26' };
  assert.equal(C.assignee(s, ch, '2026-12-24'), b);
  assert.equal(C.assignee(s, ch, '2026-12-27'), a);
  ch.assign.people = [b, c];
  ch.turn = a;
  assert.equal(C.assignee(s, ch, T), b);
});

test('fairest pick goes to whoever did the fewest points lately', () => {
  const { s, ids: [a, b, c] } = home();
  const big = chore(s, { points: 5, assign: { mode: 'fixed', people: [], fixed: a } });
  C.close(s, big.id, { date: '2026-12-20' });
  const small = chore(s, { points: 1, assign: { mode: 'fixed', people: [], fixed: b } });
  C.close(s, small.id, { date: '2026-12-21' });
  const ch = chore(s, { assign: { mode: 'fair', people: [], fixed: null } });
  ch.turn = a;
  assert.equal(C.assignee(s, ch, T), c);
  assert.deepEqual(C.loads(s, T), { [a]: 5, [b]: 1, [c]: 0 });
  C.findPerson(s, c).away = { from: T, to: T };
  assert.equal(C.assignee(s, ch, T), b);
});

test('same person and anyone', () => {
  const { s, ids: [a] } = home();
  const fixed = chore(s, { assign: { mode: 'fixed', people: [], fixed: a } });
  assert.equal(C.assignee(s, fixed, T), a);
  C.findPerson(s, a).away = { from: T, to: '2026-12-30' };
  assert.equal(C.assignee(s, fixed, T), null);
  const any = chore(s, { assign: { mode: 'anyone', people: [], fixed: null } });
  assert.equal(C.assignee(s, any, T), null);
  assert.equal(C.close(s, any.id, { date: T }).who, null);
});

test('skipping gives no points and keeps the turn; removing the latest entry puts the chore back', () => {
  const { s, ids: [a] } = home();
  const ch = chore(s, { sched: { type: 'interval', every: 2 } });
  ch.turn = a;
  const skip = C.close(s, ch.id, { date: T, kind: 'skip' });
  assert.equal(skip.points, 0);
  assert.equal(skip.who, null);
  assert.equal(ch.turn, a);
  assert.equal(C.dueDate(ch), '2026-12-24');
  const done = C.close(s, ch.id, { date: '2026-12-24' });
  assert.equal(done.who, a);
  assert.equal(C.removeEntry(s, done.id), true);
  assert.equal(C.dueDate(ch), '2026-12-24');
  assert.equal(ch.turn, a);
  assert.equal(C.removeEntry(s, 'nope'), false);
});

test('the plan: overdue chores show today, turns carry on through the week, away days are skipped', () => {
  const { s, ids: [a, b] } = home(['A', 'B']);
  const dishes = chore(s, { sched: { type: 'interval', every: 1 }, start: '2026-12-20' });
  dishes.turn = a;
  C.close(s, dishes.id, { date: '2026-12-20' }); // done by A, due again on the 21st, now overdue
  C.findPerson(s, b).away = { from: '2026-12-24', to: '2026-12-24' };
  const days = C.plan(s, '2026-12-20', '2026-12-26', T);
  assert.equal(days.length, 7);
  assert.deepEqual(days[0].items.map((i) => [i.done, i.who]), [[true, a]]);
  assert.deepEqual(days[1].items, []);
  const today = days[2].items;
  assert.equal(today.length, 1);
  assert.equal(today[0].overdue, true);
  assert.equal(today[0].who, b);
  assert.deepEqual(days.slice(3).map((d) => d.items[0].who), [a, a, b, a]);
  const agenda = C.agenda(s, T);
  assert.equal(agenda[0].who, b);
  assert.equal(agenda[0].late, 1);
});

test('the plan spreads fairest-pick chores across people', () => {
  const { s, ids } = home();
  for (let i = 0; i < 3; i++) chore(s, { points: 3, sched: { type: 'interval', every: 1 }, assign: { mode: 'fair', people: [], fixed: null } });
  const who = C.plan(s, T, T, T)[0].items.map((i) => i.who).sort();
  assert.deepEqual(who, ids.slice().sort());
});

test('fairness counts only the days each person was home', () => {
  const { s, ids: [a, b] } = home(['A', 'B']);
  C.findPerson(s, b).away = { from: '2026-12-15', to: '2026-12-21' }; // away 7 of 14 days
  const big = chore(s, { points: 5, assign: { mode: 'fixed', people: [], fixed: a } });
  const any = chore(s, { points: 4, assign: { mode: 'anyone', people: [], fixed: null } });
  for (const d of ['2026-12-10', '2026-12-12', '2026-12-14', '2026-12-16']) C.close(s, big.id, { date: d });
  C.close(s, big.id, { date: '2026-12-22', who: b });
  C.close(s, any.id, { date: '2026-12-22' }); // nobody credited
  const f = C.fairness(s, '2026-12-09', '2026-12-22');
  const [ra, rb] = f.rows;
  assert.equal(f.total, 29);
  assert.equal(f.credited, 25);
  assert.equal(ra.avail, 14);
  assert.equal(rb.avail, 7);
  assert.ok(Math.abs(ra.share - 25 * 14 / 21) < 1e-9);
  assert.equal(ra.points, 20);
  assert.equal(rb.points, 5);
  assert.ok(f.score < 100 && f.score > 50);
  assert.equal(C.fairness(s, '2025-01-01', '2025-01-07').score, null);
});

test('on-time rate, weekly points and the biggest chores', () => {
  const { s, ids: [a, b] } = home(['A', 'B']);
  const ch = chore(s, { points: 3, sched: { type: 'interval', every: 7 }, start: '2026-12-01' });
  ch.turn = a;
  C.close(s, ch.id, { date: '2026-12-01' }); // on time, A
  C.close(s, ch.id, { date: '2026-12-10' }); // two days late, B
  assert.equal(C.onTimeRate(s, '2026-12-01', T), 0.5);
  assert.equal(C.onTimeRate(s, '2025-01-01', '2025-01-02'), null);
  const weeks = C.weekly(s, T, 4, 1);
  assert.equal(weeks.length, 4);
  assert.equal(weeks[0].start, '2026-11-30');
  assert.deepEqual(weeks[0].by, { [a]: 3, [b]: 0 });
  assert.deepEqual(weeks[1].by, { [a]: 0, [b]: 3 });
  assert.equal(weeks[3].total, 0);
  const top = C.topChores(s, '2026-12-01', T);
  assert.equal(top[0].count, 2);
  assert.equal(top[0].points, 6);
});

test('sharing groups the plan by person', () => {
  const groups = C.byPerson([
    { date: T, items: [{ choreId: '1', who: 'a' }, { choreId: '2', who: null }, { choreId: '0', who: 'b', done: true }] },
    { date: '2026-12-23', items: [{ choreId: '3', who: 'a' }] }
  ]);
  assert.deepEqual(groups.map((g) => [g.who, g.items.length]), [['a', 2], [null, 1]]);
});

test('saved data is checked and cleaned when loaded', () => {
  assert.deepEqual(C.normalise(null), C.emptyState());
  assert.deepEqual(C.normalise({ people: 'x' }), C.emptyState());
  const out = C.normalise({
    people: [{ id: 1, name: 'A', colour: 'neon', away: { from: '2026-12-30', to: '2026-12-01' } }, { name: 'no id' }],
    chores: [{ id: 'c', preset: 'nope', points: 9, room: 'attic', sched: { type: 'monthly', dom: 40 }, assign: { mode: 'boss' } }],
    log: [{ id: 'e2', date: '2026-12-02', choreId: 'c', points: 3 }, { id: 'e1', date: '2026-12-01', kind: 'skip', points: 4 }, { id: 'bad', date: 'yesterday' }]
  });
  assert.equal(out.people.length, 1);
  assert.equal(out.people[0].id, '1');
  assert.equal(out.people[0].colour, 'coral');
  assert.equal(out.people[0].away, null);
  const c = out.chores[0];
  assert.equal(c.preset, '');
  assert.equal(c.title, '?');
  assert.equal(c.points, 2);
  assert.equal(c.room, 'other');
  assert.deepEqual(c.sched, { type: 'monthly', dom: 1 });
  assert.equal(c.assign.mode, 'rotate');
  assert.deepEqual(out.log.map((e) => [e.id, e.points]), [['e1', 0], ['e2', 3]]);
});

test('removing a person hands their chores on', () => {
  const { s, ids: [a, b] } = home(['A', 'B']);
  const fixed = chore(s, { assign: { mode: 'fixed', people: [], fixed: a } });
  const turns = chore(s, { assign: { mode: 'rotate', people: [a, b], fixed: null } });
  turns.turn = a;
  C.removePerson(s, a);
  assert.equal(fixed.assign.mode, 'anyone');
  assert.deepEqual(turns.assign.people, [b]);
  assert.equal(turns.turn, b);
  C.removeChore(s, fixed.id);
  assert.equal(s.chores.length, 1);
});

test('new people get a free colour and new chores spread their first turns', () => {
  const { s, ids } = home();
  assert.deepEqual(s.people.map((p) => p.colour), ['coral', 'teal', 'violet']);
  const turns = [chore(s, {}), chore(s, {}), chore(s, {})].map((c) => c.turn);
  assert.deepEqual(turns, ids);
  const preset = C.newChore(s, { preset: 'trash' }, T);
  assert.equal(preset.room, 'kitchen');
  assert.deepEqual(preset.sched, { type: 'weekly', days: [0, 3] });
  assert.equal(preset.start, T);
});

test('the sample home has people, chores and a believable history', () => {
  const s = C.sample(T);
  assert.equal(s.people.length, 3);
  assert.equal(s.chores.length, 10);
  assert.ok(s.log.length > 50);
  assert.ok(s.log.every((e) => e.date < T && e.date >= C.addDays(T, -21)));
  assert.ok(s.log.some((e) => e.kind === 'skip'));
  assert.deepEqual(C.normalise(JSON.parse(JSON.stringify(s))).chores.length, 10);
  assert.ok(C.agenda(s, T).length > 0);
  assert.ok(C.fairness(s, C.addDays(T, -27), T).score >= 75);
  assert.ok(s.people[1].away);
});
