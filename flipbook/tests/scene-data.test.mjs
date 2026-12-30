import test from 'node:test';
import assert from 'node:assert/strict';
import { SCENES, sceneFromHash, trailFor, validateReservation, reservationTotal, DEFAULT_RESERVATION } from '../scene-data.js';

test('the Paris journey has five reachable scenes and a bounded breadcrumb trail', () => {
  assert.equal(SCENES.length, 5);
  assert.equal(new Set(SCENES.map(s => s.id)).size, 5);
  for (let i = 0; i < SCENES.length; i++) {
    assert.equal(sceneFromHash(`#${SCENES[i].id}`), SCENES[i]);
    assert.deepEqual(trailFor(SCENES[i].id), SCENES.slice(0, i + 1));
  }
});

test('unknown, malformed, and injection-like routes safely select the overview', () => {
  for (const hash of ['', '#missing', '#%ZZ', '#<script>', '#constructor', '#__proto__']) {
    assert.equal(sceneFromHash(hash).id, 'paris');
  }
});

test('valid reservation uses demonstration prices and supports changing the party', () => {
  assert.deepEqual(validateReservation(DEFAULT_RESERVATION), []);
  assert.equal(reservationTotal(DEFAULT_RESERVATION), 32);
  assert.equal(reservationTotal({ ...DEFAULT_RESERVATION, adults: 3, youth: 2 }), 48);
});

test('sold-out or fabricated time slots cannot be confirmed', () => {
  for (const time of ['10:30', '11:00', '27:00', '']) {
    assert.ok(validateReservation({ ...DEFAULT_RESERVATION, time }).length > 0);
  }
});

test('invalid dates and non-existent calendar days are rejected', () => {
  for (const date of ['', '2026-02-30', '2026-13-01', 'April 18', '2026-04-18<script>']) {
    assert.ok(validateReservation({ ...DEFAULT_RESERVATION, date }).length > 0);
  }
  assert.deepEqual(validateReservation({ ...DEFAULT_RESERVATION, date: '2028-02-29' }), []);
});

test('negative, fractional, missing, and oversized parties cannot be confirmed', () => {
  for (const adults of [-1, 0, 1.5, 9, Infinity, NaN, '2', null]) {
    assert.ok(validateReservation({ ...DEFAULT_RESERVATION, adults }).length > 0);
  }
  for (const youth of [-1, 1.5, 7, Infinity, '0']) {
    assert.ok(validateReservation({ ...DEFAULT_RESERVATION, youth }).length > 0);
  }
  assert.ok(validateReservation(null).length > 0);
});

test('an invalid reservation cannot produce a misleading price', () => {
  assert.throws(() => reservationTotal({ ...DEFAULT_RESERVATION, adults: -1 }), RangeError);
});
