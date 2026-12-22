/* Chorely app: renders the today, week, chores, people and fairness pages, and keeps everything in localStorage. */
(function () {
  'use strict';

  var C = window.ChorelyCore;
  var I = window.ChorelyI18n;
  var KEY = 'chorely.data', PKEY = 'chorely.prefs';
  var ICONS = {
    check: '<path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>',
    more: '<circle cx="5" cy="12" r="1.8" fill="currentColor"/><circle cx="12" cy="12" r="1.8" fill="currentColor"/><circle cx="19" cy="12" r="1.8" fill="currentColor"/>',
    skip: '<path d="M6 6l7 6-7 6zM16 6v12" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"/>',
    later: '<circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 7.5V12l3 2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16zM13 7l4 4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
    person: '<circle cx="12" cy="8" r="3.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M5 20a7 7 0 0 1 14 0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
    plus: '<path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',
    list: '<path d="M9 6h11M9 12h11M9 18h11M4.5 6l.8.8L6.8 5M4.5 12l.8.8 1.5-1.8M4.5 18l.8.8 1.5-1.8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
    share: '<path d="M12 15V4M8 8l4-4 4 4M5 13v6h14v-6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
    print: '<path d="M7 9V4h10v5M7 17H5v-7h14v7h-2M8 14h8v6H8z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
    prev: '<path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
    next: '<path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
    away: '<path d="M3 17h18M6 17l2-6h8l2 6M9 11V8a3 3 0 0 1 6 0v3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
    x: '<path d="M7 7l10 10M17 7L7 17" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>'
  };
  var ROOM_ICONS = {
    kitchen: '<path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M16 21V3c-2 1-3 4-3 7h3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
    bathroom: '<path d="M4 12h16v2a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM6 12V6a2 2 0 0 1 4 0M8 19l-1 2M16 19l1 2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
    living: '<path d="M5 11V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3M3 13a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v5H3zM6 18v2M18 18v2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
    bedroom: '<path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5M6.5 11.5a1.5 1.5 0 1 0 0-.01" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
    laundry: '<rect x="5" y="3" width="14" height="18" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="13" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8 6.5h2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
    outdoor: '<path d="M12 21v-8M12 13c0-4 3-7 7-7 0 4-3 7-7 7zM12 15c0-3-2.5-5-5.5-5 0 3 2.5 5 5.5 5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
    pets: '<circle cx="7" cy="9" r="1.8" fill="currentColor"/><circle cx="17" cy="9" r="1.8" fill="currentColor"/><circle cx="10" cy="5.5" r="1.8" fill="currentColor"/><circle cx="14" cy="5.5" r="1.8" fill="currentColor"/><path d="M12 11c-3 0-5.5 4-5.5 6a2.5 2.5 0 0 0 3.5 2.3 5 5 0 0 1 4 0A2.5 2.5 0 0 0 17.5 17c0-2-2.5-6-5.5-6z" fill="currentColor"/>',
    errands: '<path d="M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
    other: '<path d="M12 4l2.2 5 5.3.5-4 3.6 1.2 5.2L12 15.6 7.3 18.3l1.2-5.2-4-3.6 5.3-.5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>'
  };

  /* ---------- state ---------- */

  function readJSON(key, fallback) {
    try { var v = JSON.parse(localStorage.getItem(key)); return v || fallback; } catch (e) { return fallback; }
  }

  var data = C.normalise(readJSON(KEY, null));
  var prefs = readJSON(PKEY, {});
  var lang = I.LANGS[prefs.lang] ? prefs.lang : pickLang();
  if (prefs.weekStart == null) prefs.weekStart = I.weekStartFor(lang);
  var weekOffset = 0, statsPeriod = 'month';
  var undoFn = null, toastTimer = null, lastFocus = null;

  function pickLang() {
    var langs = (navigator.languages || [navigator.language || 'en']).map(function (l) { return String(l).slice(0, 2); });
    for (var i = 0; i < langs.length; i++) if (I.LANGS[langs[i]]) return langs[i];
    return 'en';
  }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(data)); }
    catch (e) { toast(t('storageFull')); }
  }
  function savePrefs() {
    prefs.lang = lang;
    try { localStorage.setItem(PKEY, JSON.stringify(prefs)); } catch (e) {}
  }
  function snapshot() { return JSON.stringify(data); }
  function restore(snap) { data = JSON.parse(snap); save(); render(); }
  function change(fn, msg) {
    var snap = snapshot();
    fn();
    save(); render();
    if (msg) toast(msg, function () { restore(snap); toast(t('undone')); });
  }

  /* ---------- helpers ---------- */

  function t(key, params) { return I.t(lang, key, params); }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function icon(name, cls) { return '<svg class="' + (cls || 'ic') + '" viewBox="0 0 24 24" aria-hidden="true">' + ICONS[name] + '</svg>'; }
  function roomIcon(room) { return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">' + (ROOM_ICONS[room] || ROOM_ICONS.other) + '</svg>'; }
  function today() { return C.iso(new Date()); }
  function locale() { return I.LANGS[lang].locale; }
  function num(n, digits) { return new Intl.NumberFormat(locale(), { maximumFractionDigits: digits || 0 }).format(n); }
  function pct(x) { return new Intl.NumberFormat(locale(), { style: 'percent', maximumFractionDigits: 0 }).format(x); }
  function date(s, opts) {
    var d = C.parseDay(s);
    return d ? new Intl.DateTimeFormat(locale(), opts || { day: 'numeric', month: 'short', year: 'numeric' }).format(d) : '';
  }
  function dayName(s, long) { return date(s, { weekday: long ? 'long' : 'short' }); }
  function shortDate(s) { return date(s, { weekday: 'short', day: 'numeric', month: 'short' }); }
  function weekdayName(n, long) { return dayName(C.addDays('2026-01-04', n), long); } // 4 Jan 2026 was a Sunday
  function person(id) { return C.findPerson(data, id); }
  function personName(id) { var p = person(id); return p ? p.name : t('anyone'); }
  function choreTitle(c) { return c ? (c.title || (c.preset ? t('preset_' + c.preset) : '?')) : '?'; }
  function entryTitle(e) { var c = C.findChore(data, e.choreId); return c ? choreTitle(c) : (e.title || (e.preset ? t('preset_' + e.preset) : t('deletedChore'))); }
  function initial(name) { return Array.from(String(name || '?').trim())[0] || '?'; }
  function avatar(id, cls) {
    var p = person(id);
    if (!p) return '<span class="avatar anyone ' + (cls || '') + '" title="' + esc(t('anyone')) + '" aria-hidden="true">' + icon('person') + '</span>';
    return '<span class="avatar c-' + p.colour + ' ' + (cls || '') + '" title="' + esc(p.name) + '" aria-hidden="true">' + esc(initial(p.name).toUpperCase()) + '</span>';
  }
  function dots(n) {
    var s = '<span class="dots" title="' + esc(t('effort_' + n)) + '" aria-label="' + esc(t('effortN', { n: n })) + '">';
    for (var i = 1; i <= 5; i++) s += '<i' + (i <= n ? ' class="on"' : '') + '></i>';
    return s + '</span>';
  }
  function schedText(sched) {
    sched = C.cleanSched(sched);
    if (sched.type === 'interval') {
      if (sched.every === 1) return t('everyDay');
      if (sched.every % 7 === 0 && sched.every <= 28) return sched.every === 7 ? t('everyWeek') : t('everyNWeeks', { n: sched.every / 7 });
      return t('everyNDays', { n: sched.every });
    }
    if (sched.type === 'weekly') {
      if (sched.days.length === 7) return t('everyDay');
      var order = orderedWeekdays();
      var names = order.filter(function (d) { return sched.days.indexOf(d) >= 0; }).map(function (d) { return weekdayName(d); });
      return t('onDays', { days: listFormat(names) });
    }
    return t('monthlyOn', { d: num(sched.dom) });
  }
  function listFormat(items) {
    try { return new Intl.ListFormat(locale(), { style: 'short', type: 'conjunction' }).format(items); } catch (e) { return items.join(', '); }
  }
  function orderedWeekdays() { var out = []; for (var i = 0; i < 7; i++) out.push((prefs.weekStart + i) % 7); return out; }
  function assignText(c) {
    var a = c.assign;
    if (a.mode === 'fixed') return person(a.fixed) ? t('alwaysX', { name: person(a.fixed).name }) : t('mode_anyone');
    if (a.mode === 'anyone') return t('mode_anyone');
    var names = C.rota(data, c).map(personName);
    return (a.mode === 'fair' ? t('mode_fair') : t('mode_rotate')) + (names.length && names.length < data.people.length ? ': ' + listFormat(names) : '');
  }
  function relDue(due) {
    var n = C.daysBetween(today(), due);
    if (n < 0) return t('lateN', { n: -n });
    if (n === 0) return t('dueToday');
    if (n === 1) return t('dueTomorrow');
    if (n < 7) return dayName(due, true);
    return shortDate(due);
  }
  function weekRange() {
    var s = C.addDays(C.weekStart(today(), prefs.weekStart), weekOffset * 7);
    return { from: s, to: C.addDays(s, 6) };
  }
  function rangeLabel(from, to) {
    try {
      return new Intl.DateTimeFormat(locale(), { day: 'numeric', month: 'short' }).formatRange(C.parseDay(from), C.parseDay(to));
    } catch (e) { return date(from, { day: 'numeric', month: 'short' }) + ' – ' + date(to, { day: 'numeric', month: 'short' }); }
  }

  /* ---------- toast ---------- */

  function toast(msg, undo) {
    var el = $('#toast');
    $('#toast-msg').textContent = msg;
    undoFn = undo || null;
    $('#toast-undo').hidden = !undo;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.hidden = true; undoFn = null; }, undo ? 7000 : 3500);
  }

  /* ---------- dialog ---------- */

  function openDialog(title, body, opts) {
    opts = opts || {};
    if (!dialogOpen()) lastFocus = document.activeElement;
    var d = $('#dialog');
    $('#dialog-title').textContent = title;
    $('#dialog-body').innerHTML = body;
    d.className = 'dialog' + (opts.wide ? ' wide' : '');
    $('#backdrop').hidden = false;
    d.hidden = false;
    document.body.classList.add('modal-open');
    var first = $('[autofocus]', d) || $('input, select, textarea, button', $('#dialog-body'));
    if (first) first.focus();
    return d;
  }
  function closeDialog() {
    $('#dialog').hidden = true;
    $('#backdrop').hidden = true;
    document.body.classList.remove('modal-open');
    if (lastFocus && lastFocus.focus && document.contains(lastFocus)) lastFocus.focus();
  }
  function dialogOpen() { return !$('#dialog').hidden; }

  function field(id, label, input, hint) {
    return '<div class="field"><label for="' + id + '">' + esc(label) + '</label>' + input + (hint ? '<p class="hint" id="' + id + '-hint">' + esc(hint) + '</p>' : '') + '</div>';
  }
  function select(id, options, value) {
    return '<select id="' + id + '" name="' + id + '">' + options.map(function (o) {
      return '<option value="' + esc(o[0]) + '"' + (String(o[0]) === String(value) ? ' selected' : '') + '>' + esc(o[1]) + '</option>';
    }).join('') + '</select>';
  }
  function segmented(name, label, options, value) {
    return '<fieldset class="seg-field"><legend>' + esc(label) + '</legend><div class="seg">' + options.map(function (o) {
      return '<label><input type="radio" name="' + name + '" value="' + esc(o[0]) + '"' + (String(o[0]) === String(value) ? ' checked' : '') + '><span>' + o[1] + '</span></label>';
    }).join('') + '</div></fieldset>';
  }
  function actions(saveLabel, del) {
    return '<div class="dialog-actions">' + (del ? '<button type="button" class="btn danger-text" data-act="delete">' + esc(del) + '</button>' : '') +
      '<span class="spacer"></span><button type="button" class="btn ghost" data-act="cancel">' + esc(t('cancel')) + '</button>' +
      '<button type="submit" class="btn primary">' + esc(saveLabel || t('save')) + '</button></div>';
  }
  function val(id) { var el = document.getElementById(id); return el ? el.value : ''; }
  function radio(name) { var el = $('input[name="' + name + '"]:checked'); return el ? el.value : ''; }
  function bindForm(onSubmit, onDelete) {
    var form = $('#dialog-body form');
    form.addEventListener('submit', function (e) { e.preventDefault(); onSubmit(form); });
    var c = $('[data-act="cancel"]', form); if (c) c.addEventListener('click', closeDialog);
    var d = $('[data-act="delete"]', form); if (d && onDelete) d.addEventListener('click', onDelete);
    return form;
  }
  function showError(id, msg) {
    var el = document.getElementById(id);
    if (!el) return;
    el.setAttribute('aria-invalid', 'true');
    var p = document.getElementById(id + '-err');
    if (!p) { p = document.createElement('p'); p.className = 'error'; p.id = id + '-err'; (el.closest('.field, fieldset') || el.parentNode).appendChild(p); }
    p.textContent = msg;
    el.setAttribute('aria-describedby', p.id);
    if (el.focus) el.focus();
  }

  /* ---------- people ---------- */

  function personForm(p) {
    var isNew = !p;
    p = p || { colour: C.COLOURS.filter(function (c) { return !data.people.some(function (x) { return x.colour === c; }); })[0] || 'coral', away: null };
    var body = '<form novalidate>' +
      field('p-name', t('name'), '<input id="p-name" autocomplete="off" maxlength="40" value="' + esc(p.name || '') + '" autofocus>') +
      '<fieldset class="swatches"><legend>' + esc(t('colour')) + '</legend>' + C.COLOURS.map(function (c) {
        return '<label class="swatch c-' + c + '"><input type="radio" name="p-colour" value="' + c + '"' + (c === p.colour ? ' checked' : '') + '><span class="sr">' + esc(t('colour_' + c)) + '</span></label>';
      }).join('') + '</fieldset>' +
      '<label class="check"><input type="checkbox" id="p-me"' + (!isNew && prefs.me === p.id ? ' checked' : '') + '><span>' + esc(t('thisIsMe')) + '<small>' + esc(t('thisIsMeHint')) + '</small></span></label>' +
      '<fieldset class="away-field"><legend>' + esc(t('awayDates')) + '</legend><p class="hint">' + esc(t('awayHint')) + '</p><div class="row2">' +
      field('p-from', t('from'), '<input type="date" id="p-from" value="' + esc(p.away ? p.away.from : '') + '">') +
      field('p-to', t('to'), '<input type="date" id="p-to" value="' + esc(p.away ? p.away.to : '') + '">') + '</div>' +
      (p.away ? '<button type="button" class="link" id="p-clear-away">' + esc(t('clearAway')) + '</button>' : '') + '</fieldset>' +
      actions(isNew ? t('addPerson') : t('save'), isNew ? null : t('removePerson')) + '</form>';
    openDialog(isNew ? t('addPerson') : t('editPerson'), body);
    var clear = $('#p-clear-away');
    if (clear) clear.addEventListener('click', function () { $('#p-from').value = ''; $('#p-to').value = ''; });
    bindForm(function () {
      var name = val('p-name').trim();
      if (!name) return showError('p-name', t('needName'));
      if (data.people.some(function (x) { return x !== p && x.id !== p.id && x.name.toLowerCase() === name.toLowerCase(); })) return showError('p-name', t('nameTaken'));
      var from = val('p-from'), to = val('p-to'), away = null;
      if (from || to) {
        if (!from || !to) return showError(from ? 'p-to' : 'p-from', t('needBothDates'));
        if (to < from) return showError('p-to', t('endBeforeStart'));
        away = { from: from, to: to };
      }
      var me = $('#p-me').checked, colour = radio('p-colour') || p.colour;
      change(function () {
        var target = isNew ? C.newPerson(data, name, colour) : person(p.id);
        target.name = name; target.colour = colour; target.away = away;
        if (me) prefs.me = target.id; else if (prefs.me === target.id) prefs.me = null;
        savePrefs();
      }, isNew ? t('personAdded', { name: name }) : t('saved'));
      closeDialog();
    }, function () {
      closeDialog();
      change(function () { C.removePerson(data, p.id); if (prefs.filter === p.id) prefs.filter = ''; if (prefs.me === p.id) prefs.me = null; savePrefs(); }, t('personRemoved', { name: p.name }));
    });
  }

  /* ---------- chores ---------- */

  function choreForm(c, presetKey) {
    var isNew = !c;
    var preset = presetKey ? C.PRESETS.filter(function (p) { return p.key === presetKey; })[0] : null;
    c = c || {
      preset: preset ? preset.key : '', title: '', room: preset ? preset.room : 'other', points: preset ? preset.points : 2,
      sched: C.cleanSched(preset ? preset.sched : { type: 'interval', every: 7 }), assign: { mode: 'rotate', people: [], fixed: prefs.me || null }, note: '', paused: false
    };
    var sched = C.cleanSched(c.sched);
    var due = isNew ? today() : C.dueDate(c);
    var everyOpts = [1, 2, 3, 4, 5, 7, 10, 14, 21, 28, 30, 60, 90];
    if (everyOpts.indexOf(sched.every || 7) < 0) everyOpts.push(sched.every);
    everyOpts.sort(function (a, b) { return a - b; });
    var rotaIds = c.assign.people && c.assign.people.length ? c.assign.people : data.people.map(function (p) { return p.id; });
    var body = '<form novalidate class="chore-form">' +
      field('c-title', t('choreName'), '<input id="c-title" autocomplete="off" maxlength="60" value="' + esc(c.title || '') + '" placeholder="' + esc(c.preset ? t('preset_' + c.preset) : t('choreNamePh')) + '"' + (isNew && !c.preset ? ' autofocus' : '') + '>') +
      '<div class="row2">' + field('c-room', t('room'), select('c-room', C.ROOMS.map(function (r) { return [r, t('room_' + r)]; }), c.room)) +
      field('c-points', t('effort'), select('c-points', [1, 2, 3, 4, 5].map(function (n) { return [n, n + ' · ' + t('effort_' + n)]; }), c.points), t('effortHint')) + '</div>' +
      segmented('c-type', t('repeats'), [['interval', esc(t('sched_interval'))], ['weekly', esc(t('sched_weekly'))], ['monthly', esc(t('sched_monthly'))]], sched.type) +
      '<div class="sched-opts">' +
      '<div data-for="interval">' + field('c-every', t('howOften'), select('c-every', everyOpts.map(function (n) { return [n, schedText({ type: 'interval', every: n })]; }), sched.every || 7), t('intervalHint')) + '</div>' +
      '<fieldset data-for="weekly" class="days"><legend>' + esc(t('whichDays')) + '</legend><div class="day-toggles">' + orderedWeekdays().map(function (d) {
        return '<label><input type="checkbox" name="c-day" value="' + d + '"' + ((sched.days || []).indexOf(d) >= 0 ? ' checked' : '') + '><span title="' + esc(weekdayName(d, true)) + '">' + esc(weekdayName(d)) + '</span></label>';
      }).join('') + '</div></fieldset>' +
      '<div data-for="monthly">' + field('c-dom', t('dayOfMonth'), select('c-dom', Array.from({ length: 31 }, function (_, i) { return [i + 1, num(i + 1)]; }), sched.dom || 1), t('domHint')) + '</div>' +
      '</div>' +
      field('c-due', isNew ? t('firstTime') : t('nextTime'), '<input type="date" id="c-due" value="' + esc(due) + '">') +
      segmented('c-mode', t('whoDoesIt'), C.MODES.map(function (m) { return [m, esc(t('mode_' + m)) + '<small>' + esc(t('modeHint_' + m)) + '</small>']; }), c.assign.mode) +
      '<fieldset data-mode="rotate fair" class="people-pick"><legend>' + esc(t('whoTakesPart')) + '</legend>' + data.people.map(function (p) {
        return '<label class="pick"><input type="checkbox" name="c-people" value="' + esc(p.id) + '"' + (rotaIds.indexOf(p.id) >= 0 ? ' checked' : '') + '>' + avatar(p.id) + '<span>' + esc(p.name) + '</span></label>';
      }).join('') + '</fieldset>' +
      '<div data-mode="fixed">' + field('c-fixed', t('whoAlways'), select('c-fixed', data.people.map(function (p) { return [p.id, p.name]; }), c.assign.fixed || (data.people[0] && data.people[0].id))) + '</div>' +
      field('c-note', t('note'), '<textarea id="c-note" rows="2" maxlength="200" placeholder="' + esc(t('notePh')) + '">' + esc(c.note || '') + '</textarea>') +
      (isNew ? '' : '<label class="check"><input type="checkbox" id="c-paused"' + (c.paused ? ' checked' : '') + '><span>' + esc(t('pauseChore')) + '<small>' + esc(t('pauseHint')) + '</small></span></label>') +
      actions(isNew ? t('addChore') : t('save'), isNew ? null : t('deleteChore')) + '</form>';
    openDialog(isNew ? (preset ? t('preset_' + preset.key) : t('newChore')) : t('editChore'), body, { wide: true });

    function sync() {
      var type = radio('c-type'), mode = radio('c-mode');
      $$('.sched-opts [data-for]').forEach(function (el) { el.hidden = el.getAttribute('data-for') !== type; });
      $$('[data-mode]', $('#dialog-body')).forEach(function (el) { el.hidden = el.getAttribute('data-mode').split(' ').indexOf(mode) < 0; });
    }
    $$('input[name="c-type"], input[name="c-mode"]').forEach(function (el) { el.addEventListener('change', sync); });
    sync();
    bindForm(function () {
      var type = radio('c-type'), mode = radio('c-mode'), dueVal = val('c-due');
      var s = { type: type, every: +val('c-every'), days: $$('input[name="c-day"]:checked').map(function (x) { return +x.value; }), dom: +val('c-dom') };
      if (type === 'weekly' && !s.days.length) return dayError();
      if (!C.parseDay(dueVal)) return showError('c-due', t('needDate'));
      var people = $$('input[name="c-people"]:checked').map(function (x) { return x.value; });
      if ((mode === 'rotate' || mode === 'fair') && !people.length && data.people.length) return peopleError();
      var title = val('c-title').trim();
      if (!title && !c.preset) return showError('c-title', t('needChoreName'));
      var fields = {
        title: title, room: val('c-room'), points: +val('c-points'), sched: C.cleanSched(s), note: val('c-note').trim(),
        assign: { mode: mode, people: people.length === data.people.length ? [] : people, fixed: mode === 'fixed' ? val('c-fixed') : null }
      };
      if (isNew) {
        change(function () {
          var n = C.newChore(data, Object.assign({ preset: c.preset, start: dueVal }, fields), today());
          n.start = dueVal; n.sched = fields.sched;
        }, t('choreAdded', { name: title || t('preset_' + c.preset) }));
      } else {
        change(function () {
          var x = C.findChore(data, c.id);
          var schedChanged = JSON.stringify(x.sched) !== JSON.stringify(fields.sched);
          Object.assign(x, fields);
          x.paused = $('#c-paused').checked;
          if (dueVal !== due || schedChanged) { x.anchor = null; x.snooze = null; x.start = dueVal; }
          if (x.turn && C.rota(data, x).indexOf(x.turn) < 0) x.turn = C.rota(data, x)[0] || null;
        }, t('saved'));
      }
      closeDialog();
    }, function () {
      closeDialog();
      change(function () { C.removeChore(data, c.id); }, t('choreDeleted', { name: choreTitle(c) }));
    });
    function dayError() { var f = $('.days'); var p = $('.days .error') || document.createElement('p'); p.className = 'error'; p.textContent = t('pickADay'); f.appendChild(p); $('input[name="c-day"]').focus(); }
    function peopleError() { var f = $('.people-pick'); var p = $('.people-pick .error') || document.createElement('p'); p.className = 'error'; p.textContent = t('pickAPerson'); f.appendChild(p); $('input[name="c-people"]').focus(); }
  }

  function presetPicker() {
    var have = data.chores.map(function (c) { return c.preset; });
    var groups = C.ROOMS.map(function (r) {
      var items = C.PRESETS.filter(function (p) { return p.room === r && have.indexOf(p.key) < 0; });
      if (!items.length) return '';
      return '<fieldset class="preset-group"><legend>' + roomIcon(r) + esc(t('room_' + r)) + '</legend>' + items.map(function (p) {
        return '<label class="pick preset"><input type="checkbox" name="preset" value="' + p.key + '"><span>' + esc(t('preset_' + p.key)) + '<small>' + esc(schedText(p.sched)) + '</small></span>' + dots(p.points) + '</label>';
      }).join('') + '</fieldset>';
    }).join('');
    if (!groups) { openDialog(t('addFromList'), '<p class="muted">' + esc(t('allPresetsAdded')) + '</p><div class="dialog-actions"><span class="spacer"></span><button type="button" class="btn primary" data-act="cancel">' + esc(t('close')) + '</button></div>'); $('[data-act="cancel"]').addEventListener('click', closeDialog); return; }
    openDialog(t('addFromList'), '<form novalidate><p class="muted lead-in">' + esc(t('presetIntro')) + '</p><div class="preset-list">' + groups + '</div>' + actions(t('addSelected')) + '</form>', { wide: true });
    var btn = $('#dialog-body button[type="submit"]');
    function count() {
      var n = $$('input[name="preset"]:checked').length;
      btn.textContent = n ? t('addNChores', { n: n }) : t('addSelected');
      btn.disabled = !n;
    }
    $$('input[name="preset"]').forEach(function (el) { el.addEventListener('change', count); });
    count();
    bindForm(function () {
      var keys = $$('input[name="preset"]:checked').map(function (x) { return x.value; });
      if (!keys.length) return;
      change(function () { keys.forEach(function (k) { C.newChore(data, { preset: k }, today()); }); }, t('addedNChores', { n: keys.length }));
      closeDialog();
      if (location.hash !== '#/chores' && location.hash !== '#/') location.hash = '#/';
    });
  }

  /* ---------- doing chores ---------- */

  function markDone(choreId, who, day) {
    var c = C.findChore(data, choreId);
    if (!c) return;
    var name = choreTitle(c);
    change(function () { C.close(data, choreId, { date: day || today(), who: who }); },
      who ? t('doneByX', { chore: name, name: personName(who) }) : t('doneX', { chore: name }));
  }

  function itemWho(choreId) {
    var it = C.agenda(data, today()).filter(function (a) { return a.chore.id === choreId; })[0];
    return it ? it.who : null;
  }

  function choreActions(choreId) {
    var c = C.findChore(data, choreId);
    if (!c) return;
    var who = itemWho(choreId);
    var due = C.dueDate(c);
    var dueNow = due <= today();
    var body = '<div class="sheet">' +
      '<p class="sheet-meta">' + roomIcon(c.room) + '<span>' + esc(schedText(c.sched)) + ' · ' + esc(assignText(c)) + '</span></p>' +
      (c.note ? '<p class="note">' + esc(c.note) + '</p>' : '') +
      '<h3>' + esc(t('whoDidIt')) + '</h3><div class="who-grid">' + data.people.map(function (p) {
        return '<button type="button" class="who-btn' + (p.id === who ? ' is-turn' : '') + '" data-who="' + esc(p.id) + '">' + avatar(p.id) + '<span>' + esc(p.name) + (p.id === who ? '<small>' + esc(t('theirTurn')) + '</small>' : '') + '</span></button>';
      }).join('') + '</div>' +
      '<label class="check compact"><input type="checkbox" id="a-yesterday"><span>' + esc(t('didItYesterday')) + '</span></label>' +
      '<div class="menu">' +
      (dueNow ? '<button type="button" class="menu-item" data-act="snooze">' + icon('later') + '<span>' + esc(t('moveTomorrow')) + '<small>' + esc(t('moveTomorrowHint')) + '</small></span></button>' +
        '<button type="button" class="menu-item" data-act="skip">' + icon('skip') + '<span>' + esc(t('skipThisTime')) + '<small>' + esc(t('skipHint')) + '</small></span></button>' : '') +
      '<button type="button" class="menu-item" data-act="edit">' + icon('edit') + '<span>' + esc(t('editChore')) + '</span></button>' +
      '</div></div>';
    openDialog(choreTitle(c), body);
    $$('.who-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        var y = $('#a-yesterday').checked;
        closeDialog();
        markDone(choreId, b.getAttribute('data-who'), y ? C.addDays(today(), -1) : today());
      });
    });
    var acts = {
      snooze: function () { change(function () { C.snooze(data, choreId, today(), 1); }, t('movedX', { chore: choreTitle(c) })); },
      skip: function () { change(function () { C.close(data, choreId, { date: today(), kind: 'skip' }); }, t('skippedX', { chore: choreTitle(c) })); },
      edit: function () { choreForm(C.findChore(data, choreId)); }
    };
    $$('.menu-item').forEach(function (b) {
      b.addEventListener('click', function () { var a = b.getAttribute('data-act'); if (a !== 'edit') closeDialog(); acts[a](); });
    });
  }

  /* ---------- setup ---------- */

  function setupForm() {
    var body = '<form novalidate class="setup">' +
      '<p class="muted lead-in">' + esc(t('setupIntro')) + '</p>' +
      '<div class="name-list">' + [0, 1, 2, 3].map(function (i) {
        return field('s-name-' + i, t('personN', { n: i + 1 }), '<input id="s-name-' + i + '" autocomplete="off" maxlength="40"' + (i === 0 ? ' autofocus placeholder="' + esc(t('yourName')) + '"' : '') + '>');
      }).join('') + '</div>' +
      '<button type="button" class="link" id="s-more">' + esc(t('addAnother')) + '</button>' +
      '<h3>' + esc(t('pickStarters')) + '</h3><div class="starter-grid">' + ['dishes', 'cook', 'trash', 'vacuum', 'bathroom', 'laundry', 'sheets', 'groceries'].map(function (k) {
        return '<label class="pick starter"><input type="checkbox" name="s-preset" value="' + k + '" checked>' + roomIcon(C.PRESETS.filter(function (p) { return p.key === k; })[0].room) + '<span>' + esc(t('preset_' + k)) + '</span></label>';
      }).join('') + '</div><p class="hint">' + esc(t('starterHint')) + '</p>' +
      actions(t('startPlanning')) + '</form>';
    openDialog(t('setUpHome'), body, { wide: true });
    var n = 4;
    $('#s-more').addEventListener('click', function () {
      if (n >= C.MAX_PEOPLE) return;
      var div = document.createElement('div');
      div.innerHTML = field('s-name-' + n, t('personN', { n: n + 1 }), '<input id="s-name-' + n + '" autocomplete="off" maxlength="40">');
      $('.name-list').appendChild(div.firstChild);
      $('#s-name-' + n).focus();
      n++;
    });
    bindForm(function () {
      var names = $$('.name-list input').map(function (x) { return x.value.trim(); }).filter(Boolean);
      names = names.filter(function (x, i) { return names.map(function (y) { return y.toLowerCase(); }).indexOf(x.toLowerCase()) === i; });
      if (!names.length) return showError('s-name-0', t('needOnePerson'));
      var keys = $$('input[name="s-preset"]:checked').map(function (x) { return x.value; });
      change(function () {
        names.forEach(function (nm) { C.newPerson(data, nm); });
        prefs.me = data.people[0].id; savePrefs();
        keys.forEach(function (k) { C.newChore(data, { preset: k }, today()); });
      }, t('homeReady'));
      closeDialog();
    });
  }

  /* ---------- views ---------- */

  function emptyView() {
    return '<section class="empty">' +
      '<svg class="empty-art" viewBox="0 0 200 140" aria-hidden="true"><rect x="20" y="40" width="160" height="90" rx="18" class="ea-house"/><path d="M10 52L100 8l90 44" class="ea-roof"/>' +
      '<circle cx="62" cy="86" r="16" class="ea-a"/><circle cx="100" cy="86" r="16" class="ea-b"/><circle cx="138" cy="86" r="16" class="ea-c"/>' +
      '<path d="M54 86l6 6 10-12M92 86l6 6 10-12M130 86l6 6 10-12" class="ea-tick"/></svg>' +
      '<h1>' + esc(t('emptyTitle')) + '</h1><p>' + esc(t('emptyHint')) + '</p>' +
      '<div class="empty-actions"><button type="button" class="btn primary" data-act="setup">' + esc(t('setUpHome')) + '</button>' +
      '<button type="button" class="btn" data-act="sample">' + esc(t('trySample')) + '</button></div>' +
      '<ul class="pitch"><li>' + icon('check') + esc(t('pitch1')) + '</li><li>' + icon('person') + esc(t('pitch2')) + '</li><li>' + icon('away') + esc(t('pitch3')) + '</li></ul>' +
      '</section>';
  }

  function choreRow(a) {
    var c = a.chore, late = a.late > 0;
    return '<li class="task' + (late ? ' late' : '') + '">' +
      '<button type="button" class="tick" data-done="' + esc(c.id) + '" aria-label="' + esc(t('markDoneX', { chore: choreTitle(c) })) + '">' + icon('check') + '</button>' +
      '<button type="button" class="task-main" data-open="' + esc(c.id) + '">' +
      '<span class="task-title">' + esc(choreTitle(c)) + '</span>' +
      '<span class="task-meta"><span class="room">' + roomIcon(c.room) + esc(t('room_' + c.room)) + '</span>' + dots(c.points) +
      (late ? '<span class="pill late">' + esc(t('lateN', { n: a.late })) + '</span>' : '') + '</span></button>' +
      '<span class="task-who">' + avatar(a.who) + '<span class="who-name">' + esc(personName(a.who)) + '</span></span>' +
      '<button type="button" class="icon-btn" data-open="' + esc(c.id) + '" aria-label="' + esc(t('moreFor', { chore: choreTitle(c) })) + '" title="' + esc(t('more')) + '">' + icon('more') + '</button>' +
      '</li>';
  }

  function renderToday() {
    if (!data.people.length) return emptyView();
    var d = today(), filter = prefs.filter && person(prefs.filter) ? prefs.filter : '';
    var items = C.agenda(data, d);
    var done = C.doneOn(data, d);
    var mine = function (who) { return !filter || who === filter || (!who && filter); };
    var open = items.filter(function (a) { return mine(a.who); });
    var doneMine = done.filter(function (e) { return !filter || e.who === filter; });
    var leftPts = open.reduce(function (s, a) { return s + a.chore.points; }, 0);
    var donePts = doneMine.reduce(function (s, e) { return s + e.points; }, 0);
    var share = leftPts + donePts ? donePts / (leftPts + donePts) : 1;
    var lateCount = open.filter(function (a) { return a.late > 0; }).length;
    var R = 34, L = 2 * Math.PI * R;
    var html = '<section class="hero panel"><div class="hero-text"><p class="eyebrow">' + esc(date(d, { weekday: 'long', day: 'numeric', month: 'long' })) + '</p>' +
      '<h1>' + esc(open.length ? t('leftToday', { n: open.length }) : (data.chores.length ? t('allDone') : t('noChoresYet'))) + '</h1>' +
      '<p class="muted">' + esc(lateCount ? t('lateCount', { n: lateCount }) : (open.length ? t('onTrack') : (data.chores.length ? t('allDoneHint') : t('noChoresHint')))) + '</p></div>' +
      '<div class="ring" role="img" aria-label="' + esc(t('ringLabel', { pct: pct(share) })) + '"><svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="' + R + '" class="ring-bg"/><circle cx="40" cy="40" r="' + R + '" class="ring-fg" stroke-dasharray="' + (L * share).toFixed(1) + ' ' + L.toFixed(1) + '" transform="rotate(-90 40 40)"/></svg><span>' + esc(pct(share)) + '</span></div></section>';

    if (!data.chores.length) {
      html += '<section class="panel cta"><h2>' + esc(t('addChoresTitle')) + '</h2><p class="muted">' + esc(t('addChoresHint')) + '</p><div class="btn-row">' +
        '<button type="button" class="btn primary" data-act="presets">' + icon('list') + esc(t('addFromList')) + '</button>' +
        '<button type="button" class="btn" data-act="new-chore">' + icon('plus') + esc(t('newChore')) + '</button></div></section>';
      return html;
    }

    if (data.people.length > 1) {
      html += '<div class="chips" role="group" aria-label="' + esc(t('showFor')) + '"><button type="button" class="chip" data-filter="" aria-pressed="' + (!filter) + '">' + esc(t('everyone')) + '</button>' +
        data.people.map(function (p) {
          var n = items.filter(function (a) { return a.who === p.id; }).length;
          return '<button type="button" class="chip" data-filter="' + esc(p.id) + '" aria-pressed="' + (filter === p.id) + '">' + avatar(p.id, 'sm') + esc(p.name) + (n ? '<span class="count">' + num(n) + '</span>' : '') + '</button>';
        }).join('') + '</div>';
    }

    var notices = data.people.filter(function (p) { return p.away && p.away.to >= d && C.daysBetween(d, p.away.from) <= 7; }).map(function (p) {
      var now = C.isAway(p, d);
      return '<li>' + icon('away') + esc(now ? t('awayNow', { name: p.name, date: date(p.away.to, { day: 'numeric', month: 'short' }) }) : t('awaySoon', { name: p.name, from: date(p.away.from, { day: 'numeric', month: 'short' }), to: date(p.away.to, { day: 'numeric', month: 'short' }) })) + '</li>';
    });
    if (notices.length) html += '<ul class="notices">' + notices.join('') + '</ul>';

    html += '<section class="panel"><div class="panel-head"><h2>' + esc(t('toDo')) + '</h2>' + (open.length ? '<span class="legend">' + esc(t('tapTick')) + '</span>' : '') + '</div>';
    html += open.length ? '<ul class="tasks">' + open.map(choreRow).join('') + '</ul>' :
      '<div class="all-done">' + icon('check', 'ic big') + '<p>' + esc(filter ? t('nothingForX', { name: personName(filter) }) : t('allDoneHint')) + '</p></div>';
    html += '</section>';

    if (doneMine.length) {
      html += '<section class="panel"><div class="panel-head"><h2>' + esc(t('doneToday')) + '</h2><span class="legend">' + esc(t('pointsN', { n: donePts })) + '</span></div><ul class="done-list">' +
        doneMine.slice().reverse().map(function (e) {
          return '<li>' + avatar(e.who) + '<span class="done-text"><s>' + esc(entryTitle(e)) + '</s><small>' + esc(personName(e.who)) + (e.due < e.date ? ' · ' + esc(t('wasLate')) : '') + '</small></span>' +
            '<button type="button" class="icon-btn" data-undo-entry="' + esc(e.id) + '" aria-label="' + esc(t('notDoneX', { chore: entryTitle(e) })) + '" title="' + esc(t('notDone')) + '">' + icon('x') + '</button></li>';
        }).join('') + '</ul></section>';
    }

    var soon = C.plan(data, C.addDays(d, 1), C.addDays(d, 3), d).filter(function (day) { return day.items.some(function (it) { return mine(it.who); }); });
    if (soon.length) {
      html += '<section class="panel"><div class="panel-head"><h2>' + esc(t('comingUp')) + '</h2><a href="#/week">' + esc(t('seeWeek')) + '</a></div><div class="soon">' +
        soon.map(function (day) {
          return '<div class="soon-day"><h3>' + esc(day.date === C.addDays(d, 1) ? t('tomorrow') : dayName(day.date, true)) + '</h3><ul>' +
            day.items.filter(function (it) { return mine(it.who); }).map(function (it) {
              return '<li>' + avatar(it.who, 'sm') + '<span>' + esc(choreTitle(C.findChore(data, it.choreId))) + '</span></li>';
            }).join('') + '</ul></div>';
        }).join('') + '</div></section>';
    }
    return html;
  }

  function renderWeek() {
    if (!data.people.length) return emptyView();
    var r = weekRange(), d = today();
    var days = C.plan(data, r.from, r.to, d);
    var load = {};
    data.people.forEach(function (p) { load[p.id] = { done: 0, planned: 0 }; });
    days.forEach(function (day) { day.items.forEach(function (it) { if (load[it.who]) load[it.who][it.done ? 'done' : 'planned'] += it.points || 0; }); });
    var maxLoad = Math.max.apply(null, [1].concat(data.people.map(function (p) { return load[p.id].done + load[p.id].planned; })));
    var html = '<div class="page-head"><h1>' + esc(t('week')) + '</h1>' +
      '<div class="week-nav"><button type="button" class="icon-btn" data-week="-1" aria-label="' + esc(t('prevWeek')) + '" title="' + esc(t('prevWeek')) + '">' + icon('prev', 'ic flip') + '</button>' +
      '<button type="button" class="btn small-btn" data-week="0"' + (weekOffset === 0 ? ' disabled' : '') + '>' + esc(t('thisWeek')) + '</button>' +
      '<button type="button" class="icon-btn" data-week="1" aria-label="' + esc(t('nextWeek')) + '" title="' + esc(t('nextWeek')) + '">' + icon('next', 'ic flip') + '</button></div>' +
      '<span class="range">' + esc(rangeLabel(r.from, r.to)) + '</span><span class="spacer"></span>' +
      '<button type="button" class="btn small-btn" data-act="share">' + icon('share') + esc(t('shareWeek')) + '</button>' +
      '<button type="button" class="btn small-btn" data-act="print">' + icon('print') + esc(t('print')) + '</button></div>';
    html += '<div class="week">' + days.map(function (day) {
      var past = day.date < d, isToday = day.date === d;
      var away = data.people.filter(function (p) { return C.isAway(p, day.date); });
      return '<section class="day' + (isToday ? ' today' : '') + (past ? ' past' : '') + '"><h2><span>' + esc(dayName(day.date, true)) + '</span><small>' + esc(date(day.date, { day: 'numeric', month: 'short' })) + '</small>' + (isToday ? '<b class="pill">' + esc(t('today')) + '</b>' : '') + '</h2>' +
        (away.length ? '<p class="away-line">' + icon('away') + esc(t('awayList', { names: listFormat(away.map(function (p) { return p.name; })) })) + '</p>' : '') +
        (day.items.length ? '<ul>' + day.items.map(function (it) {
          var c = C.findChore(data, it.choreId);
          var title = c ? choreTitle(c) : entryTitle(it);
          var attrs = it.done ? '' : ' data-' + (isToday ? 'open' : 'edit') + '="' + esc(it.choreId) + '"';
          return '<li class="wi' + (it.done ? ' done' : '') + (it.overdue ? ' late' : '') + '"><button type="button"' + attrs + (it.done ? ' disabled' : '') + '>' + avatar(it.who, 'sm') +
            '<span class="wi-text">' + (it.done ? '<s>' + esc(title) + '</s>' : esc(title)) + '<small>' + esc(personName(it.who)) + (it.overdue ? ' · ' + esc(t('late')) : '') + '</small></span>' + (it.done ? icon('check', 'ic ok') : '') + '</button></li>';
        }).join('') + '</ul>' : '<p class="free">' + esc(past ? t('nothingDone') : t('free')) + '</p>') + '</section>';
    }).join('') + '</div>';
    html += '<section class="panel"><div class="panel-head"><h2>' + esc(t('weekLoad')) + '</h2><span class="legend"><i class="lg-done"></i>' + esc(t('done')) + '<i class="lg-plan"></i>' + esc(t('planned')) + '</span></div><ul class="hbars">' +
      data.people.map(function (p) {
        var l = load[p.id];
        return '<li>' + avatar(p.id, 'sm') + '<span class="hb-label">' + esc(p.name) + '</span><span class="hb-track"><span class="hb-fill c-' + p.colour + '" style="width:' + (100 * l.done / maxLoad).toFixed(1) + '%"></span><span class="hb-fill plan c-' + p.colour + '" style="width:' + (100 * l.planned / maxLoad).toFixed(1) + '%"></span></span><span class="hb-val">' + esc(t('pointsN', { n: l.done + l.planned })) + '</span></li>';
      }).join('') + '</ul><p class="hint">' + esc(t('pointsHint')) + '</p></section>';
    return html;
  }

  function renderChores() {
    if (!data.people.length) return emptyView();
    var html = '<div class="page-head"><h1>' + esc(t('chores')) + '</h1><span class="muted">' + esc(t('choresN', { n: data.chores.length })) + '</span><span class="spacer"></span>' +
      '<button type="button" class="btn small-btn" data-act="presets">' + icon('list') + esc(t('addFromList')) + '</button></div>';
    if (!data.chores.length) return html + '<section class="panel cta"><h2>' + esc(t('addChoresTitle')) + '</h2><p class="muted">' + esc(t('addChoresHint')) + '</p></section>';
    var perMonth = data.chores.filter(function (c) { return !c.paused; }).reduce(function (s, c) { return s + C.perMonth(c.sched) * c.points; }, 0);
    html += '<p class="lead muted">' + esc(t('monthlyLoad', { n: Math.round(perMonth), each: Math.round(perMonth / Math.max(1, data.people.length)) })) + '</p>';
    C.ROOMS.forEach(function (room) {
      var list = data.chores.filter(function (c) { return c.room === room; });
      if (!list.length) return;
      html += '<section class="panel"><div class="panel-head"><h2 class="room-head">' + roomIcon(room) + esc(t('room_' + room)) + '</h2></div><ul class="chore-list">' +
        list.sort(function (a, b) { return C.dueDate(a) < C.dueDate(b) ? -1 : 1; }).map(function (c) {
          var due = C.dueDate(c), late = !c.paused && due < today();
          var who = c.paused ? null : C.assignee(data, c, due < today() ? today() : due);
          return '<li><button type="button" class="chore-card" data-edit="' + esc(c.id) + '">' +
            '<span class="cc-main"><span class="cc-title">' + esc(choreTitle(c)) + (c.paused ? ' <span class="pill">' + esc(t('paused')) + '</span>' : '') + '</span>' +
            '<span class="cc-meta">' + esc(schedText(c.sched)) + ' · ' + esc(assignText(c)) + '</span></span>' +
            '<span class="cc-side">' + dots(c.points) + (c.paused ? '' : '<span class="cc-due' + (late ? ' late' : '') + '">' + avatar(who, 'sm') + esc(relDue(due)) + '</span>') + '</span>' +
            '</button></li>';
        }).join('') + '</ul></section>';
    });
    return html;
  }

  function renderPeople() {
    if (!data.people.length) return emptyView();
    var d = today(), wk = weekRange();
    var month = C.fairness(data, C.addDays(d, -27), d);
    var week = C.fairness(data, C.weekStart(d, prefs.weekStart), d);
    var html = '<div class="page-head"><h1>' + esc(t('people')) + '</h1><span class="spacer"></span>' +
      (data.people.length < C.MAX_PEOPLE ? '<button type="button" class="btn small-btn" data-act="add-person">' + icon('plus') + esc(t('addPerson')) + '</button>' : '') + '</div><div class="people">';
    html += data.people.map(function (p) {
      var m = month.rows.filter(function (r) { return r.id === p.id; })[0], w = week.rows.filter(function (r) { return r.id === p.id; })[0];
      var open = C.agenda(data, d).filter(function (a) { return a.who === p.id; }).length;
      var fixed = data.chores.filter(function (c) { return c.assign.mode === 'fixed' && c.assign.fixed === p.id; }).length;
      var diff = Math.round(m.diff);
      var away = p.away && p.away.to >= d ? (C.isAway(p, d) ? t('awayUntil', { date: date(p.away.to, { day: 'numeric', month: 'short' }) }) : t('awayFromTo', { from: date(p.away.from, { day: 'numeric', month: 'short' }), to: date(p.away.to, { day: 'numeric', month: 'short' }) })) : '';
      return '<article class="person panel">' +
        '<div class="person-head">' + avatar(p.id, 'lg') + '<div><h2>' + esc(p.name) + (prefs.me === p.id ? ' <span class="pill">' + esc(t('me')) + '</span>' : '') + '</h2>' +
        '<p class="muted small">' + esc(open ? t('openToday', { n: open }) : t('nothingToday')) + (fixed ? ' · ' + esc(t('fixedN', { n: fixed })) : '') + '</p></div>' +
        '<button type="button" class="icon-btn" data-person="' + esc(p.id) + '" aria-label="' + esc(t('editX', { name: p.name })) + '" title="' + esc(t('editPerson')) + '">' + icon('edit') + '</button></div>' +
        (away ? '<p class="away-badge">' + icon('away') + esc(away) + '</p>' : '') +
        '<dl class="facts"><div><dt>' + esc(t('thisWeek')) + '</dt><dd>' + esc(t('pointsN', { n: w.points })) + '</dd></div>' +
        '<div><dt>' + esc(t('last4Weeks')) + '</dt><dd>' + esc(t('pointsN', { n: m.points })) + '</dd></div>' +
        '<div><dt>' + esc(t('vsShare')) + '</dt><dd class="' + (diff > 2 ? 'over' : diff < -2 ? 'under' : '') + '">' + esc(Math.abs(diff) <= 2 ? t('aboutRight') : diff > 0 ? t('overBy', { n: diff }) : t('underBy', { n: -diff })) + '</dd></div>' +
        '<div><dt>' + esc(t('onTime')) + '</dt><dd>' + esc(m.count ? pct(m.onTime / m.count) : '—') + '</dd></div></dl>' +
        '<button type="button" class="btn small-btn" data-away="' + esc(p.id) + '">' + icon('away') + esc(p.away && p.away.to >= d ? t('changeAway') : t('setAway')) + '</button>' +
        '</article>';
    }).join('');
    html += '</div><p class="hint">' + esc(t('peopleHint')) + '</p>';
    return html;
  }

  function scoreWord(s) { return s == null ? '' : s >= 90 ? t('score_great') : s >= 75 ? t('score_good') : s >= 50 ? t('score_uneven') : t('score_lopsided'); }

  function renderStats() {
    if (!data.people.length) return emptyView();
    var d = today();
    var from = statsPeriod === 'week' ? C.weekStart(d, prefs.weekStart) : statsPeriod === 'month' ? C.addDays(d, -27) : C.addDays(d, -89);
    var f = C.fairness(data, from, d);
    var rate = C.onTimeRate(data, from, d);
    var skipped = data.log.filter(function (e) { return e.kind === 'skip' && e.date >= from && e.date <= d; }).length;
    var count = data.log.filter(function (e) { return e.kind === 'done' && e.date >= from && e.date <= d; }).length;
    var html = '<div class="page-head"><h1>' + esc(t('fairness')) + '</h1><span class="spacer"></span><div class="chips" role="group" aria-label="' + esc(t('period')) + '">' +
      ['week', 'month', 'quarter'].map(function (k) { return '<button type="button" class="chip" data-period="' + k + '" aria-pressed="' + (statsPeriod === k) + '">' + esc(t('period_' + k)) + '</button>'; }).join('') + '</div></div>';
    if (!count) {
      return html + '<section class="panel cta"><h2>' + esc(t('noHistory')) + '</h2><p class="muted">' + esc(t('noHistoryHint')) + '</p></section>' + historyPanel();
    }
    html += '<div class="tiles">' +
      '<div class="tile score"><span class="tile-label">' + esc(t('fairnessScore')) + '</span><span class="tile-value">' + esc(f.score == null ? '—' : num(f.score)) + '<small>/100</small></span><span class="tile-sub">' + esc(scoreWord(f.score)) + '</span></div>' +
      '<div class="tile"><span class="tile-label">' + esc(t('choresDone')) + '</span><span class="tile-value">' + esc(num(count)) + '</span><span class="tile-sub">' + esc(t('pointsN', { n: f.total })) + '</span></div>' +
      '<div class="tile"><span class="tile-label">' + esc(t('onTime')) + '</span><span class="tile-value">' + esc(rate == null ? '—' : pct(rate)) + '</span><span class="tile-sub">' + esc(t('skippedN', { n: skipped })) + '</span></div></div>';
    var max = Math.max.apply(null, [1].concat(f.rows.map(function (r) { return Math.max(r.points, r.share); })));
    html += '<section class="panel"><div class="panel-head"><h2>' + esc(t('whoDidWhat')) + '</h2><span class="legend"><i class="lg-share"></i>' + esc(t('fairShare')) + '</span></div><ul class="hbars fair">' +
      f.rows.map(function (r) {
        var p = person(r.id), diff = Math.round(r.diff);
        return '<li>' + avatar(r.id, 'sm') + '<span class="hb-label">' + esc(p.name) + '</span><span class="hb-track"><span class="hb-fill c-' + p.colour + '" style="width:' + (100 * r.points / max).toFixed(1) + '%"></span><span class="hb-mark" style="inset-inline-start:' + (100 * r.share / max).toFixed(1) + '%"></span></span>' +
          '<span class="hb-val">' + esc(t('pointsN', { n: r.points })) + '<small class="' + (diff > 2 ? 'over' : diff < -2 ? 'under' : '') + '">' + esc(Math.abs(diff) <= 2 ? t('aboutRight') : diff > 0 ? t('overBy', { n: diff }) : t('underBy', { n: -diff })) + '</small></span></li>';
      }).join('') + '</ul><p class="hint">' + esc(t('shareHint')) + '</p></section>';
    html += '<div class="grid2"><section class="panel"><h2>' + esc(t('last8Weeks')) + '</h2>' + weeklyChart() + '</section>';
    var top = C.topChores(data, from, d, 5);
    var topMax = Math.max.apply(null, [1].concat(top.map(function (x) { return x.points; })));
    html += '<section class="panel"><h2>' + esc(t('biggestChores')) + '</h2><ul class="hbars">' + top.map(function (x) {
      return '<li><span class="hb-label wide">' + esc(entryTitle(x)) + '</span><span class="hb-track"><span class="hb-fill accent" style="width:' + (100 * x.points / topMax).toFixed(1) + '%"></span></span><span class="hb-val">' + esc(t('timesN', { n: x.count })) + '</span></li>';
    }).join('') + '</ul></section></div>';
    return html + historyPanel();
  }

  function weeklyChart() {
    var weeks = C.weekly(data, today(), 8, prefs.weekStart);
    var max = Math.max.apply(null, [1].concat(weeks.map(function (w) { return w.total; })));
    var W = 320, H = 150, pad = 22, bw = (W - pad) / weeks.length;
    var svg = '<svg class="chart" viewBox="0 0 ' + W + ' ' + (H + 22) + '" role="img" aria-label="' + esc(t('last8Weeks')) + '">';
    [0.5, 1].forEach(function (g) { var y = H - (H - 10) * g; svg += '<line class="grid" x1="' + pad + '" x2="' + W + '" y1="' + y + '" y2="' + y + '"/><text class="axis" x="' + (pad - 4) + '" y="' + (y + 4) + '" text-anchor="end">' + esc(num(Math.round(max * g))) + '</text>'; });
    weeks.forEach(function (w, i) {
      var x = pad + i * bw + bw * 0.18, y = H;
      data.people.forEach(function (p) {
        var h = (H - 10) * (w.by[p.id] || 0) / max;
        if (h > 0) { y -= h; svg += '<rect class="bar c-' + p.colour + '" x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + (bw * 0.64).toFixed(1) + '" height="' + h.toFixed(1) + '" rx="2"><title>' + esc(p.name + ': ' + t('pointsN', { n: w.by[p.id] })) + '</title></rect>'; }
      });
      svg += '<text class="axis" x="' + (x + bw * 0.32).toFixed(1) + '" y="' + (H + 16) + '" text-anchor="middle">' + esc(date(w.start, { day: 'numeric', month: 'numeric' })) + '</text>';
    });
    svg += '</svg>';
    return svg + '<p class="chart-key">' + data.people.map(function (p) { return '<span><i class="c-' + p.colour + '"></i>' + esc(p.name) + '</span>'; }).join('') + '</p>';
  }

  function historyPanel() {
    var list = data.log.slice(-40).reverse();
    if (!list.length) return '';
    return '<section class="panel"><div class="panel-head"><h2>' + esc(t('history')) + '</h2><span class="legend">' + esc(t('historyHint')) + '</span></div><ul class="history">' + list.map(function (e) {
      return '<li>' + (e.kind === 'skip' ? '<span class="avatar anyone sm" aria-hidden="true">' + icon('skip') + '</span>' : avatar(e.who, 'sm')) +
        '<span class="h-text">' + esc(entryTitle(e)) + '<small>' + esc(e.kind === 'skip' ? t('skipped') : personName(e.who)) + ' · ' + esc(shortDate(e.date)) + (e.kind === 'done' && e.due < e.date ? ' · ' + esc(t('lateN', { n: C.daysBetween(e.due, e.date) })) : '') + '</small></span>' +
        '<button type="button" class="icon-btn" data-undo-entry="' + esc(e.id) + '" aria-label="' + esc(t('removeEntryX', { chore: entryTitle(e) })) + '" title="' + esc(t('removeEntry')) + '">' + icon('x') + '</button></li>';
    }).join('') + '</ul></section>';
  }

  /* ---------- sharing ---------- */

  function weekText() {
    var r = weekRange(), d = today();
    var days = C.plan(data, r.from, r.to, d).filter(function (x) { return x.date >= d; });
    var lines = [t('shareTitle', { range: rangeLabel(r.from, r.to) }), ''];
    C.byPerson(days).forEach(function (g) {
      lines.push(personName(g.who) + ':');
      g.items.forEach(function (it) { lines.push('• ' + dayName(it.date) + ' ' + date(it.date, { day: 'numeric' }) + ' – ' + choreTitle(C.findChore(data, it.choreId))); });
      lines.push('');
    });
    lines.push(t('shareFooter'));
    return lines.join('\n');
  }

  function shareWeek() {
    var text = weekText();
    if (navigator.share) {
      navigator.share({ title: 'Chorely', text: text }).catch(function () {});
      return;
    }
    openDialog(t('shareWeek'), '<p class="muted">' + esc(t('shareIntro')) + '</p><textarea class="share-text" id="share-text" rows="12" readonly>' + esc(text) + '</textarea>' +
      '<div class="dialog-actions"><span class="spacer"></span><button type="button" class="btn ghost" data-act="cancel">' + esc(t('close')) + '</button><button type="button" class="btn primary" id="copy-btn">' + esc(t('copy')) + '</button></div>');
    $('[data-act="cancel"]').addEventListener('click', closeDialog);
    $('#copy-btn').addEventListener('click', function () {
      var ta = $('#share-text');
      ta.select();
      var done = function () { toast(t('copied')); closeDialog(); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(ta.value).then(done, function () { document.execCommand('copy'); done(); });
      else { document.execCommand('copy'); done(); }
    });
  }

  /* ---------- settings ---------- */

  function settingsDialog() {
    var body = '<div class="settings">' +
      '<h3>' + esc(t('general')) + '</h3><div class="row2">' +
      field('s-lang', t('language'), select('s-lang', Object.keys(I.LANGS).map(function (k) { return [k, I.LANGS[k].name]; }), lang)) +
      field('s-theme', t('theme'), select('s-theme', [['system', t('theme_system')], ['light', t('theme_light')], ['dark', t('theme_dark')]], prefs.theme || 'system')) + '</div>' +
      '<div class="row2">' + field('s-week', t('weekStarts'), select('s-week', [6, 0, 1].map(function (n) { return [n, weekdayName(n, true)]; }), prefs.weekStart)) +
      field('s-me', t('whoAmI'), select('s-me', [['', t('notSet')]].concat(data.people.map(function (p) { return [p.id, p.name]; })), prefs.me || '')) + '</div>' +
      '<h3>' + esc(t('backup')) + '</h3><p class="muted small">' + esc(t('backupHint')) + '</p><div class="btn-row">' +
      '<button type="button" class="btn small-btn" id="s-export">' + esc(t('exportData')) + '</button>' +
      '<label class="btn small-btn file-btn">' + esc(t('importData')) + '<input type="file" id="s-import" accept="application/json,.json"></label></div>' +
      '<h3>' + esc(t('startOver')) + '</h3><div class="btn-row">' +
      '<button type="button" class="btn small-btn" id="s-sample">' + esc(t('loadSample')) + '</button>' +
      '<button type="button" class="btn small-btn danger-text" id="s-erase">' + esc(t('eraseAll')) + '</button></div>' +
      '<p class="muted small privacy">' + esc(t('privacy')) + '</p><p class="muted small">' + esc(t('keys')) + '</p></div>';
    openDialog(t('settings'), body);
    $('#s-lang').addEventListener('change', function () { setLang(this.value); settingsDialog(); });
    $('#s-theme').addEventListener('change', function () { prefs.theme = this.value; savePrefs(); applyTheme(); });
    $('#s-week').addEventListener('change', function () { prefs.weekStart = +this.value; savePrefs(); render(); });
    $('#s-me').addEventListener('change', function () { prefs.me = this.value || null; savePrefs(); render(); });
    $('#s-export').addEventListener('click', exportData);
    $('#s-import').addEventListener('change', function () { if (this.files[0]) importData(this.files[0]); });
    $('#s-sample').addEventListener('click', function () {
      if (data.people.length && !confirm(t('replaceConfirm'))) return;
      closeDialog(); loadSample();
    });
    $('#s-erase').addEventListener('click', function () {
      if (!confirm(t('eraseConfirm'))) return;
      closeDialog();
      change(function () { data = C.emptyState(); prefs.me = null; prefs.filter = ''; savePrefs(); }, t('erased'));
    });
  }

  function loadSample() {
    var names = I.sampleNames(lang);
    change(function () { data = C.sample(today(), names); prefs.me = data.people[0].id; prefs.filter = ''; savePrefs(); }, t('sampleLoaded'));
  }

  function exportData() {
    var blob = new Blob([JSON.stringify({ app: 'chorely', exported: new Date().toISOString(), data: data }, null, 2)], { type: 'application/json' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'chorely-' + today() + '.json';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  }

  function importData(file) {
    var reader = new FileReader();
    reader.onload = function () {
      var parsed;
      try { parsed = JSON.parse(reader.result); } catch (e) { parsed = null; }
      var incoming = parsed && parsed.app === 'chorely' ? parsed.data : parsed;
      if (!C.validState(incoming)) return toast(t('importFailed'));
      if ((data.people.length || data.chores.length) && !confirm(t('replaceConfirm'))) return;
      closeDialog();
      change(function () { data = C.normalise(incoming); if (prefs.me && !person(prefs.me)) prefs.me = null; savePrefs(); }, t('restored'));
    };
    reader.readAsText(file);
  }

  /* ---------- page ---------- */

  var routes = { '': renderToday, week: renderWeek, chores: renderChores, people: renderPeople, stats: renderStats };
  function route() { var r = (location.hash || '').replace(/^#\/?/, ''); return routes[r] ? r : ''; }

  function applyTheme() {
    var th = prefs.theme;
    if (th === 'light' || th === 'dark') document.documentElement.dataset.theme = th; else delete document.documentElement.dataset.theme;
  }
  function setLang(l) {
    lang = l; savePrefs();
    render();
  }

  function applyStatic() {
    var L = I.LANGS[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = L.dir;
    $$('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    $$('[data-i18n-aria]').forEach(function (el) { el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria'))); });
    $$('[data-i18n-title]').forEach(function (el) { el.title = t(el.getAttribute('data-i18n-title')); });
    var sel = $('#lang');
    sel.innerHTML = Object.keys(I.LANGS).map(function (k) { return '<option value="' + k + '"' + (k === lang ? ' selected' : '') + '>' + I.LANGS[k].name + '</option>'; }).join('');
  }

  function render() {
    applyStatic();
    var r = route();
    $$('.tabs a').forEach(function (a) {
      if (a.getAttribute('data-route') === (r || 'today')) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    var open = data.people.length ? C.agenda(data, today()).filter(function (a) { return !prefs.me || !a.who || a.who === prefs.me; }).length : 0;
    var badge = $('.tabs [data-route="today"] .badge');
    if (badge) { badge.textContent = num(open); badge.hidden = !open; }
    document.title = (open ? '(' + open + ') ' : '') + t('pageTitle');
    $('.tabs').hidden = !data.people.length;
    $('#add-btn').hidden = !data.people.length || r === 'stats';
    $('#add-btn span').textContent = r === 'people' ? t('addPerson') : t('newChore');
    $('#view').innerHTML = routes[r]();
  }

  /* ---------- events ---------- */

  $('#view').addEventListener('click', function (e) {
    var el = e.target.closest('button, a');
    if (!el || el.disabled) return;
    var ds = el.dataset;
    if (ds.done) {
      var who = itemWho(ds.done);
      if (!who) { choreActions(ds.done); return; }
      el.classList.add('ticked');
      setTimeout(function () { markDone(ds.done, who); }, 160);
    }
    else if (ds.open) choreActions(ds.open);
    else if (ds.edit) choreForm(C.findChore(data, ds.edit));
    else if (ds.person) personForm(person(ds.person));
    else if (ds.away) { personForm(person(ds.away)); var f = $('#p-from'); if (f) { f.focus(); if (!f.value) f.value = today(); } }
    else if (ds.filter !== undefined) { prefs.filter = ds.filter; savePrefs(); render(); }
    else if (ds.period) { statsPeriod = ds.period; render(); }
    else if (ds.week) { weekOffset = ds.week === '0' ? 0 : weekOffset + +ds.week; render(); }
    else if (ds.undoEntry) {
      var entry = data.log.filter(function (x) { return x.id === ds.undoEntry; })[0];
      if (entry) change(function () { C.removeEntry(data, ds.undoEntry); }, t('entryRemoved', { chore: entryTitle(entry) }));
    }
    else if (ds.act === 'setup') setupForm();
    else if (ds.act === 'sample') loadSample();
    else if (ds.act === 'presets') presetPicker();
    else if (ds.act === 'new-chore') choreForm(null);
    else if (ds.act === 'add-person') personForm(null);
    else if (ds.act === 'share') shareWeek();
    else if (ds.act === 'print') window.print();
  });

  $('#add-btn').addEventListener('click', function () { if (route() === 'people') personForm(null); else choreForm(null); });
  $('#settings-btn').addEventListener('click', settingsDialog);
  $('#theme-btn').addEventListener('click', function () {
    var dark = document.documentElement.dataset.theme ? document.documentElement.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    prefs.theme = dark ? 'light' : 'dark'; savePrefs(); applyTheme();
  });
  $('#lang').addEventListener('change', function () { setLang(this.value); });
  $('#dialog-x').addEventListener('click', closeDialog);
  $('#backdrop').addEventListener('click', closeDialog);
  $('#toast-undo').addEventListener('click', function () { var f = undoFn; $('#toast').hidden = true; undoFn = null; if (f) f(); });
  window.addEventListener('hashchange', function () { render(); $('#main').focus({ preventScroll: true }); window.scrollTo(0, 0); });
  window.addEventListener('storage', function (e) { if (e.key === KEY) { data = C.normalise(readJSON(KEY, null)); render(); } });
  document.addEventListener('visibilitychange', function () { if (!document.hidden && !dialogOpen()) render(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && dialogOpen()) { closeDialog(); return; }
    if (e.ctrlKey || e.metaKey || e.altKey || dialogOpen() || /input|select|textarea/i.test(e.target.tagName) || !data.people.length) return;
    var k = e.key.toLowerCase();
    if (k === 'n') { e.preventDefault(); choreForm(null); }
    else if (k === 't') location.hash = '#/';
    else if (k === 'w') location.hash = '#/week';
  });
  $('#dialog').addEventListener('keydown', function (e) {
    if (e.key !== 'Tab') return;
    var f = $$('button, input, select, textarea, a[href]', $('#dialog')).filter(function (x) { return !x.disabled && x.offsetParent !== null; });
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  });

  applyTheme();
  render();
  // Roll over at midnight if the app stays open.
  var lastDay = today();
  setInterval(function () { if (today() !== lastDay) { lastDay = today(); if (!dialogOpen()) render(); } }, 60000);
  if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(function () {});

  window.Chorely = { render: render, data: function () { return data; } };
})();
