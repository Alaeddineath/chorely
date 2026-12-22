/* Chorely core: dates, chore schedules, whose turn it is, the plan for the coming days and how fairly the work is shared.
   Dates are plain "YYYY-MM-DD" strings in the household's own time. Weekdays run 0 (Sunday) to 6 (Saturday). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.ChorelyCore = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var VERSION = 1;
  var ROOMS = ['kitchen', 'bathroom', 'living', 'bedroom', 'laundry', 'outdoor', 'pets', 'errands', 'other'];
  var COLOURS = ['coral', 'teal', 'violet', 'amber', 'green', 'blue', 'pink', 'slate'];
  var MODES = ['rotate', 'fair', 'fixed', 'anyone'];
  var SCHEDULES = ['interval', 'weekly', 'monthly'];
  var MAX_PEOPLE = 12;
  var FAIR_WINDOW = 28; // days of history the "fairest pick" looks at

  // Everyday chores with a sensible rhythm and effort (1 quick to 5 big job). All can be changed.
  var PRESETS = [
    { key: 'dishes', room: 'kitchen', points: 2, sched: { type: 'interval', every: 1 } },
    { key: 'cook', room: 'kitchen', points: 3, sched: { type: 'interval', every: 1 } },
    { key: 'kitchenWipe', room: 'kitchen', points: 1, sched: { type: 'interval', every: 1 } },
    { key: 'trash', room: 'kitchen', points: 1, sched: { type: 'weekly', days: [0, 3] } },
    { key: 'fridge', room: 'kitchen', points: 3, sched: { type: 'monthly', dom: 1 } },
    { key: 'vacuum', room: 'living', points: 3, sched: { type: 'weekly', days: [6] } },
    { key: 'mop', room: 'living', points: 3, sched: { type: 'interval', every: 7 } },
    { key: 'dust', room: 'living', points: 2, sched: { type: 'interval', every: 7 } },
    { key: 'windows', room: 'living', points: 4, sched: { type: 'monthly', dom: 15 } },
    { key: 'bathroom', room: 'bathroom', points: 4, sched: { type: 'interval', every: 7 } },
    { key: 'toilet', room: 'bathroom', points: 2, sched: { type: 'interval', every: 3 } },
    { key: 'sheets', room: 'bedroom', points: 2, sched: { type: 'interval', every: 14 } },
    { key: 'laundry', room: 'laundry', points: 2, sched: { type: 'interval', every: 3 } },
    { key: 'ironing', room: 'laundry', points: 3, sched: { type: 'interval', every: 7 } },
    { key: 'plants', room: 'outdoor', points: 1, sched: { type: 'interval', every: 3 } },
    { key: 'yard', room: 'outdoor', points: 3, sched: { type: 'interval', every: 14 } },
    { key: 'feedPet', room: 'pets', points: 1, sched: { type: 'interval', every: 1 } },
    { key: 'litter', room: 'pets', points: 1, sched: { type: 'interval', every: 2 } },
    { key: 'groceries', room: 'errands', points: 3, sched: { type: 'interval', every: 7 } },
    { key: 'bills', room: 'errands', points: 1, sched: { type: 'monthly', dom: 5 } }
  ];

  /* ---------- dates ---------- */

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function iso(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function parseDay(s) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s || ''));
    if (!m) return null;
    var d = new Date(+m[1], +m[2] - 1, +m[3]);
    return d.getMonth() === +m[2] - 1 && d.getDate() === +m[3] ? d : null;
  }
  function utc(s) { var p = s.split('-'); return Date.UTC(+p[0], +p[1] - 1, +p[2]); }
  function fromUtc(ms) { var d = new Date(ms); return d.getUTCFullYear() + '-' + pad(d.getUTCMonth() + 1) + '-' + pad(d.getUTCDate()); }
  function addDays(s, n) { return fromUtc(utc(s) + n * 86400000); }
  function daysBetween(a, b) { return Math.round((utc(b) - utc(a)) / 86400000); }
  function weekday(s) { return new Date(utc(s)).getUTCDay(); }
  function daysInMonth(y, m) { return new Date(Date.UTC(y, m, 0)).getUTCDate(); } // m is 1-12
  function monthDay(y, m, dom) { return y + '-' + pad(m) + '-' + pad(Math.min(dom, daysInMonth(y, m))); }
  function maxDay(a, b) { return a > b ? a : b; }
  function weekStart(s, first) { return addDays(s, -((weekday(s) - (first || 0) + 7) % 7)); }
  function range(from, to) { var out = []; for (var d = from; d <= to; d = addDays(d, 1)) out.push(d); return out; }

  /* ---------- schedules ---------- */

  function cleanSched(s) {
    s = s || {};
    if (s.type === 'weekly') {
      var days = (Array.isArray(s.days) ? s.days : []).map(Number).filter(function (d) { return d >= 0 && d <= 6 && d % 1 === 0; });
      days = days.filter(function (d, i) { return days.indexOf(d) === i; }).sort();
      return { type: 'weekly', days: days.length ? days : [6] };
    }
    if (s.type === 'monthly') {
      var dom = Math.round(Number(s.dom));
      return { type: 'monthly', dom: dom >= 1 && dom <= 31 ? dom : 1 };
    }
    var every = Math.round(Number(s.every));
    return { type: 'interval', every: every >= 1 && every <= 365 ? every : 7 };
  }

  // The first scheduled day on or after `from`.
  function onOrAfter(sched, from) {
    if (sched.type === 'interval') return from;
    if (sched.type === 'weekly') {
      for (var i = 0; i < 7; i++) { var d = addDays(from, i); if (sched.days.indexOf(weekday(d)) >= 0) return d; }
      return from;
    }
    var y = +from.slice(0, 4), m = +from.slice(5, 7);
    var c = monthDay(y, m, sched.dom);
    if (c >= from) return c;
    return m === 12 ? monthDay(y + 1, 1, sched.dom) : monthDay(y, m + 1, sched.dom);
  }

  // The next due day once an occurrence was closed on `anchor`.
  function after(sched, anchor) {
    if (sched.type === 'interval') return addDays(anchor, sched.every);
    return onOrAfter(sched, addDays(anchor, 1));
  }

  // When a chore is next due. Overdue chores keep their old date.
  function dueDate(chore) {
    var sched = cleanSched(chore.sched);
    var d = chore.anchor ? after(sched, chore.anchor) : onOrAfter(sched, chore.start);
    if (chore.snooze && chore.snooze > d) d = chore.snooze;
    return d;
  }

  // Roughly how many times a month a chore comes round, used to weigh the plan.
  function perMonth(sched) {
    sched = cleanSched(sched);
    if (sched.type === 'interval') return 30.44 / sched.every;
    if (sched.type === 'weekly') return sched.days.length * 30.44 / 7;
    return 1;
  }

  /* ---------- people and turns ---------- */

  function findPerson(state, id) {
    for (var i = 0; i < state.people.length; i++) if (state.people[i].id === id) return state.people[i];
    return null;
  }
  function findChore(state, id) {
    for (var i = 0; i < state.chores.length; i++) if (state.chores[i].id === id) return state.chores[i];
    return null;
  }
  function isAway(person, day) {
    return !!(person && person.away && person.away.from && person.away.to && person.away.from <= day && day <= person.away.to);
  }
  function rota(state, chore) {
    var ids = (chore.assign && chore.assign.people || []).filter(function (id) { return findPerson(state, id); });
    return ids.length ? ids : state.people.map(function (p) { return p.id; });
  }
  function nextIn(list, id) {
    var i = list.indexOf(id);
    return list.length ? list[(i + 1) % list.length] : null;
  }

  // Points each person did in the `days` days up to and including `day`.
  function loads(state, day, days) {
    var from = addDays(day, -((days || FAIR_WINDOW) - 1)), out = {};
    state.people.forEach(function (p) { out[p.id] = 0; });
    state.log.forEach(function (e) {
      if (e.kind === 'done' && e.who && e.date >= from && e.date <= day && out[e.who] != null) out[e.who] += e.points || 0;
    });
    return out;
  }

  // Who should do a chore on `day`. Null means anyone can.
  function assignee(state, chore, day, load) {
    var a = chore.assign || { mode: 'rotate' };
    if (a.mode === 'anyone') return null;
    if (a.mode === 'fixed') {
      var p = findPerson(state, a.fixed);
      return p && !isAway(p, day) ? p.id : null;
    }
    var list = rota(state, chore);
    if (!list.length) return null;
    var start = Math.max(0, list.indexOf(chore.turn));
    var order = [];
    for (var k = 0; k < list.length; k++) order.push(list[(start + k) % list.length]);
    order = order.filter(function (id) { return !isAway(findPerson(state, id), day); });
    if (!order.length) return null;
    if (a.mode !== 'fair') return order[0];
    load = load || loads(state, day);
    var best = order[0];
    order.forEach(function (id) { if ((load[id] || 0) < (load[best] || 0)) best = id; });
    return best;
  }

  /* ---------- doing chores ---------- */

  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }

  // Marks the current occurrence done (or skipped) and moves the chore on. Returns the new log entry.
  function close(state, choreId, opts) {
    opts = opts || {};
    var chore = findChore(state, choreId);
    if (!chore) return null;
    var day = opts.date, due = dueDate(chore), sched = cleanSched(chore.sched);
    var assigned = assignee(state, chore, day);
    var who = opts.kind === 'skip' ? null : (opts.who !== undefined ? opts.who : assigned);
    var entry = {
      id: uid(), choreId: chore.id, kind: opts.kind === 'skip' ? 'skip' : 'done', who: who || null,
      date: day, due: due, points: opts.kind === 'skip' ? 0 : chore.points, title: chore.title || '', preset: chore.preset || '', ts: Date.now()
    };
    entry.prev = { anchor: chore.anchor || null, turn: chore.turn || null, snooze: chore.snooze || null };
    chore.anchor = sched.type === 'interval' ? day : maxDay(day, due);
    chore.snooze = null;
    if (entry.kind === 'done' && chore.assign && (chore.assign.mode === 'rotate' || chore.assign.mode === 'fair')) {
      var list = rota(state, chore);
      chore.turn = nextIn(list, list.indexOf(who) >= 0 ? who : (assigned || chore.turn));
    }
    state.log.push(entry);
    return entry;
  }

  // Takes a log entry back. When it is the chore's latest, the chore goes back to how it was.
  function removeEntry(state, entryId) {
    var i = state.log.findIndex(function (e) { return e.id === entryId; });
    if (i < 0) return false;
    var e = state.log[i], chore = findChore(state, e.choreId);
    var latest = !state.log.some(function (o, j) { return j > i && o.choreId === e.choreId; });
    if (chore && latest && e.prev) { chore.anchor = e.prev.anchor; chore.turn = e.prev.turn; chore.snooze = e.prev.snooze; }
    state.log.splice(i, 1);
    return true;
  }

  function snooze(state, choreId, today, days) {
    var chore = findChore(state, choreId);
    if (!chore) return null;
    var base = maxDay(dueDate(chore), today);
    chore.snooze = addDays(base, days || 1);
    return chore.snooze;
  }

  /* ---------- the plan ---------- */

  // What is due each day from `from` to `to`. Overdue chores show on `today`. Days before today come from the log.
  function plan(state, from, to, today) {
    var out = [], days = {};
    range(from, to).forEach(function (d) { days[d] = []; });
    state.log.forEach(function (e) {
      if (e.kind === 'done' && days[e.date] && e.date < today) days[e.date].push({ choreId: e.choreId, date: e.date, who: e.who, done: true, entryId: e.id, points: e.points, title: e.title, preset: e.preset });
    });
    var start = maxDay(from, today);
    if (start <= to) {
      var sims = state.chores.filter(function (c) { return !c.paused; }).map(function (c) {
        return { chore: c, sim: { id: c.id, sched: c.sched, anchor: c.anchor, start: c.start, snooze: c.snooze, turn: c.turn, assign: c.assign, points: c.points } };
      });
      var load = loads(state, today);
      for (var d = today; d <= to; d = addDays(d, 1)) {
        sims.forEach(function (s) {
          var guard = 0;
          while (guard++ < 40) {
            var due = dueDate(s.sim);
            if (due > d) break;
            var who = assignee(state, s.sim, d, load);
            if (d >= start) {
              days[d].push({ choreId: s.chore.id, date: d, due: due, who: who, overdue: due < today, points: s.chore.points, title: s.chore.title, preset: s.chore.preset });
            }
            var sched = cleanSched(s.sim.sched);
            s.sim.anchor = sched.type === 'interval' ? d : maxDay(d, due);
            s.sim.snooze = null;
            if (who) {
              load[who] = (load[who] || 0) + (s.chore.points || 0);
              if (s.sim.assign && (s.sim.assign.mode === 'rotate' || s.sim.assign.mode === 'fair')) s.sim.turn = nextIn(rota(state, s.sim), who);
            }
          }
        });
      }
    }
    Object.keys(days).sort().forEach(function (d) { out.push({ date: d, items: days[d] }); });
    return out;
  }

  // What is open right now: everything due today or overdue, with whose turn it is (the same picks as the plan).
  function agenda(state, today) {
    return plan(state, today, today, today)[0].items.map(function (it) {
      return { chore: findChore(state, it.choreId), due: it.due, who: it.who, late: daysBetween(it.due, today) };
    }).sort(function (a, b) { return b.late - a.late || b.chore.points - a.chore.points; });
  }

  function doneOn(state, day) { return state.log.filter(function (e) { return e.kind === 'done' && e.date === day; }); }

  /* ---------- fairness ---------- */

  function availableDays(person, from, to) {
    return range(from, to).filter(function (d) { return !isAway(person, d); }).length;
  }

  // Points each person did between two days, and what a fair share would be given the days each was home.
  function fairness(state, from, to) {
    var rows = state.people.map(function (p) { return { id: p.id, points: 0, count: 0, onTime: 0, avail: availableDays(p, from, to) }; });
    var byId = {};
    rows.forEach(function (r) { byId[r.id] = r; });
    var total = 0, anyone = 0;
    state.log.forEach(function (e) {
      if (e.kind !== 'done' || e.date < from || e.date > to) return;
      total += e.points || 0;
      var r = byId[e.who];
      if (!r) { anyone += e.points || 0; return; }
      r.points += e.points || 0; r.count++;
      if (!e.due || e.date <= e.due) r.onTime++;
    });
    var credited = total - anyone;
    var availSum = rows.reduce(function (s, r) { return s + r.avail; }, 0);
    rows.forEach(function (r) {
      r.share = availSum ? credited * r.avail / availSum : 0;
      r.diff = r.points - r.share;
      r.pct = credited ? r.points / credited : 0;
    });
    // 100 when everyone did exactly their share, lower as the gap grows.
    var gap = rows.reduce(function (s, r) { return s + Math.abs(r.diff); }, 0);
    var score = credited ? Math.max(0, Math.round(100 - 50 * gap / credited)) : null;
    return { rows: rows, total: total, credited: credited, score: score };
  }

  function onTimeRate(state, from, to) {
    var n = 0, ok = 0;
    state.log.forEach(function (e) {
      if (e.kind !== 'done' || e.date < from || e.date > to) return;
      n++; if (!e.due || e.date <= e.due) ok++;
    });
    return n ? ok / n : null;
  }

  // Points per person for each of the last `weeks` weeks, oldest first.
  function weekly(state, today, weeks, first) {
    var end = weekStart(today, first), out = [];
    for (var w = weeks - 1; w >= 0; w--) {
      var s = addDays(end, -7 * w), e = addDays(s, 6), by = {}, total = 0;
      state.people.forEach(function (p) { by[p.id] = 0; });
      state.log.forEach(function (x) {
        if (x.kind === 'done' && x.date >= s && x.date <= e) { total += x.points || 0; if (by[x.who] != null) by[x.who] += x.points || 0; }
      });
      out.push({ start: s, by: by, total: total });
    }
    return out;
  }

  function topChores(state, from, to, n) {
    var counts = {};
    state.log.forEach(function (e) {
      if (e.kind === 'done' && e.date >= from && e.date <= to) {
        var c = counts[e.choreId] = counts[e.choreId] || { choreId: e.choreId, count: 0, points: 0, title: e.title, preset: e.preset };
        c.count++; c.points += e.points || 0;
      }
    });
    return Object.keys(counts).map(function (k) { return counts[k]; }).sort(function (a, b) { return b.points - a.points; }).slice(0, n || 5);
  }

  // Each person's chores in a plan, for sharing.
  function byPerson(planDays) {
    var groups = {}, order = [];
    planDays.forEach(function (d) {
      d.items.forEach(function (it) {
        if (it.done) return;
        var k = it.who || '';
        if (!groups[k]) { groups[k] = []; order.push(k); }
        groups[k].push(it);
      });
    });
    return order.map(function (k) { return { who: k || null, items: groups[k] }; });
  }

  /* ---------- state ---------- */

  function emptyState() { return { v: VERSION, people: [], chores: [], log: [] }; }

  function validState(s) {
    return !!(s && typeof s === 'object' && Array.isArray(s.people) && Array.isArray(s.chores) && Array.isArray(s.log));
  }

  function cleanPoints(p) { p = Math.round(Number(p)); return p >= 1 && p <= 5 ? p : 2; }

  function normalise(s) {
    var out = emptyState();
    if (!validState(s)) return out;
    s.people.slice(0, MAX_PEOPLE).forEach(function (p, i) {
      if (!p || !p.id) return;
      var away = p.away && parseDay(p.away.from) && parseDay(p.away.to) && p.away.from <= p.away.to ? { from: p.away.from, to: p.away.to } : null;
      out.people.push({ id: String(p.id), name: String(p.name || '').slice(0, 40) || '?', colour: COLOURS.indexOf(p.colour) >= 0 ? p.colour : COLOURS[i % COLOURS.length], away: away });
    });
    s.chores.forEach(function (c) {
      if (!c || !c.id) return;
      var a = c.assign || {};
      var mode = MODES.indexOf(a.mode) >= 0 ? a.mode : 'rotate';
      out.chores.push({
        id: String(c.id), preset: c.preset && PRESETS.some(function (p) { return p.key === c.preset; }) ? c.preset : '',
        title: String(c.title || '').slice(0, 60), room: ROOMS.indexOf(c.room) >= 0 ? c.room : 'other', points: cleanPoints(c.points),
        sched: cleanSched(c.sched), start: parseDay(c.start) ? c.start : iso(new Date()), anchor: parseDay(c.anchor) ? c.anchor : null,
        snooze: parseDay(c.snooze) ? c.snooze : null, turn: c.turn ? String(c.turn) : null, paused: !!c.paused, note: String(c.note || '').slice(0, 200),
        assign: { mode: mode, people: (Array.isArray(a.people) ? a.people : []).map(String), fixed: a.fixed ? String(a.fixed) : null }
      });
      if (!out.chores[out.chores.length - 1].preset && !out.chores[out.chores.length - 1].title) out.chores[out.chores.length - 1].title = '?';
    });
    s.log.forEach(function (e) {
      if (!e || !e.id || !parseDay(e.date)) return;
      out.log.push({
        id: String(e.id), choreId: String(e.choreId || ''), kind: e.kind === 'skip' ? 'skip' : 'done', who: e.who ? String(e.who) : null,
        date: e.date, due: parseDay(e.due) ? e.due : e.date, points: e.kind === 'skip' ? 0 : cleanPoints(e.points),
        title: String(e.title || ''), preset: String(e.preset || ''), ts: Number(e.ts) || 0, prev: e.prev || null
      });
    });
    out.log.sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : a.ts - b.ts; });
    return out;
  }

  function newPerson(state, name, colour) {
    var used = state.people.map(function (p) { return p.colour; });
    var free = COLOURS.filter(function (c) { return used.indexOf(c) < 0; });
    var p = { id: uid(), name: String(name).trim().slice(0, 40), colour: colour || free[0] || COLOURS[state.people.length % COLOURS.length], away: null };
    state.people.push(p);
    return p;
  }

  function newChore(state, fields, today) {
    var preset = fields.preset ? PRESETS.filter(function (p) { return p.key === fields.preset; })[0] : null;
    var c = {
      id: uid(), preset: preset ? preset.key : '', title: String(fields.title || '').trim().slice(0, 60),
      room: fields.room || (preset ? preset.room : 'other'), points: cleanPoints(fields.points || (preset ? preset.points : 2)),
      sched: cleanSched(fields.sched || (preset ? preset.sched : null)), start: fields.start || today,
      anchor: null, snooze: null, turn: null, paused: false, note: String(fields.note || ''),
      assign: fields.assign || { mode: 'rotate', people: [], fixed: null }
    };
    // Spread turns so the first chores don't all land on the same person.
    var list = rota(state, c);
    if (list.length) c.turn = list[state.chores.length % list.length];
    state.chores.push(c);
    return c;
  }

  // Takes a person out: their fixed chores become anyone's, and turns move on.
  function removePerson(state, id) {
    state.people = state.people.filter(function (p) { return p.id !== id; });
    state.chores.forEach(function (c) {
      if (c.assign.fixed === id) { c.assign.fixed = null; c.assign.mode = 'anyone'; }
      c.assign.people = c.assign.people.filter(function (p) { return p !== id; });
      if (c.turn === id) c.turn = rota(state, c)[0] || null;
    });
  }

  function removeChore(state, id) {
    state.chores = state.chores.filter(function (c) { return c.id !== id; });
  }

  // A small household with three weeks of history, for trying the app.
  function sample(today, names) {
    var s = emptyState();
    names = names || ['Amina', 'Yacine', 'Lina'];
    names.forEach(function (n) { newPerson(s, n); });
    var start = addDays(today, -21);
    ['dishes', 'cook', 'trash', 'vacuum', 'bathroom', 'laundry', 'sheets', 'plants', 'groceries', 'fridge'].forEach(function (k, i) {
      var c = newChore(s, { preset: k, start: start, assign: k === 'cook' ? { mode: 'fair', people: [], fixed: null } : k === 'plants' ? { mode: 'fixed', people: [], fixed: s.people[2].id } : k === 'groceries' ? { mode: 'anyone', people: [], fixed: null } : { mode: 'rotate', people: [], fixed: null } }, today);
      c.turn = s.people[i % s.people.length].id;
    });
    // Replay the last three weeks, with the odd late or skipped chore.
    var rnd = 7;
    function next() { rnd = (rnd * 9301 + 49297) % 233280; return rnd / 233280; }
    for (var d = start; d < today; d = addDays(d, 1)) {
      s.chores.forEach(function (c) {
        var guard = 0;
        while (dueDate(c) <= d && guard++ < 5) {
          var r = next();
          if (r < 0.12 && d !== addDays(today, -1)) break; // left for tomorrow
          if (r > 0.97) { close(s, c.id, { date: d, kind: 'skip' }); continue; }
          var who = c.assign.mode === 'anyone' ? s.people[next() < 0.7 ? 0 : Math.floor(next() * s.people.length)].id : undefined;
          close(s, c.id, { date: d, who: who });
        }
      });
    }
    s.log.forEach(function (e) { delete e.prev; });
    s.people[1].away = { from: addDays(today, 2), to: addDays(today, 5) };
    return s;
  }

  return {
    VERSION: VERSION, ROOMS: ROOMS, COLOURS: COLOURS, MODES: MODES, SCHEDULES: SCHEDULES, PRESETS: PRESETS, MAX_PEOPLE: MAX_PEOPLE, FAIR_WINDOW: FAIR_WINDOW,
    iso: iso, parseDay: parseDay, addDays: addDays, daysBetween: daysBetween, weekday: weekday, weekStart: weekStart, range: range, daysInMonth: daysInMonth,
    cleanSched: cleanSched, onOrAfter: onOrAfter, after: after, dueDate: dueDate, perMonth: perMonth,
    findPerson: findPerson, findChore: findChore, isAway: isAway, rota: rota, loads: loads, assignee: assignee,
    close: close, removeEntry: removeEntry, snooze: snooze, plan: plan, agenda: agenda, doneOn: doneOn,
    availableDays: availableDays, fairness: fairness, onTimeRate: onTimeRate, weekly: weekly, topChores: topChores, byPerson: byPerson,
    emptyState: emptyState, validState: validState, normalise: normalise, newPerson: newPerson, newChore: newChore,
    removePerson: removePerson, removeChore: removeChore, sample: sample, uid: uid
  };
});
