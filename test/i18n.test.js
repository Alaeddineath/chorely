'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const I = require('../i18n.js');
const C = require('../core.js');

const langs = Object.keys(I.LANGS);
const en = I.STRINGS.en;
const holes = (v) => (typeof v === 'object' ? Object.values(v).join(' ') : v).match(/\{\w+\}/g) || [];

test('every language has every string, with the same placeholders', () => {
  for (const lang of langs) {
    const table = I.STRINGS[lang];
    assert.deepEqual(Object.keys(table).sort(), Object.keys(en).sort(), lang);
    for (const key of Object.keys(en)) {
      assert.equal(typeof table[key], typeof en[key], `${lang}.${key}`);
      const want = new Set(holes(en[key]).filter((h) => h !== '{n}'));
      const got = new Set(holes(table[key]).filter((h) => h !== '{n}'));
      assert.deepEqual([...got].sort(), [...want].sort(), `${lang}.${key}`);
      if (typeof en[key] === 'object') assert.ok(table[key].other, `${lang}.${key} needs an "other" form`);
    }
  }
});

test('Arabic plurals cover every form the language uses', () => {
  for (const [key, v] of Object.entries(I.STRINGS.ar)) {
    if (typeof v !== 'object') continue;
    for (const form of ['zero', 'one', 'two', 'few', 'many', 'other']) assert.ok(v[form], `ar.${key}.${form}`);
  }
});

test('plural forms follow each language', () => {
  assert.equal(I.t('en', 'leftToday', { n: 1 }), '1 chore left today');
  assert.equal(I.t('en', 'everyNDays', { n: 3 }), 'Every 3 days');
  assert.equal(I.t('fr', 'lateN', { n: 2 }), '2 jours de retard');
  assert.equal(I.t('fr', 'pointsN', { n: 0 }), '0 point');
  assert.equal(I.t('ar', 'everyNDays', { n: 2 }), 'كل يومين');
  assert.equal(I.t('ar', 'everyNDays', { n: 3 }), 'كل 3 أيام');
  assert.equal(I.t('ar', 'pointsN', { n: 11 }), '11 نقطة');
  assert.equal(I.t('ar', 'choresN', { n: 1 }), 'مهمة واحدة');
  assert.equal(I.t('ar', 'leftToday', { n: 0 }), 'لا مهام متبقية اليوم');
});

test('missing keys fall back to English, then to the key itself', () => {
  assert.equal(I.t('xx', 'newChore'), 'New chore');
  assert.equal(I.t('fr', 'no_such_key'), 'no_such_key');
  assert.equal(I.t('en', 'alwaysX', { name: 'Lina' }), 'Always Lina');
});

test('the week starts on Saturday in Arabic and Monday otherwise, and sample names suit the language', () => {
  assert.equal(I.weekStartFor('ar'), 6);
  assert.equal(I.weekStartFor('fr'), 1);
  assert.equal(I.sampleNames('ar').length, 3);
  assert.notDeepEqual(I.sampleNames('ar'), I.sampleNames('en'));
});

test('every string the page asks for exists, and none is left unused', () => {
  const root = path.join(__dirname, '..');
  const app = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const used = new Set();
  for (const m of app.matchAll(/\bt\('([a-zA-Z0-9_]+)'(?!\s*\+)/g)) used.add(m[1]);
  for (const m of html.matchAll(/data-i18n(?:-title|-aria)?="(\w+)"/g)) used.add(m[1]);
  C.ROOMS.forEach((k) => used.add('room_' + k));
  C.COLOURS.forEach((k) => used.add('colour_' + k));
  C.PRESETS.forEach((p) => used.add('preset_' + p.key));
  C.MODES.forEach((k) => { used.add('mode_' + k); used.add('modeHint_' + k); });
  [1, 2, 3, 4, 5].forEach((n) => used.add('effort_' + n));
  ['week', 'month', 'quarter'].forEach((k) => used.add('period_' + k));
  ['great', 'good', 'uneven', 'lopsided'].forEach((k) => used.add('score_' + k));
  ['interval', 'weekly', 'monthly'].forEach((k) => used.add('sched_' + k));
  ['system', 'light', 'dark'].forEach((k) => used.add('theme_' + k));
  [1, 2, 3].forEach((n) => used.add('pitch' + n));
  const missing = [...used].filter((k) => !(k in en));
  assert.deepEqual(missing, []);
  const unused = Object.keys(en).filter((k) => !used.has(k));
  assert.deepEqual(unused, [], 'strings nobody uses');
});
