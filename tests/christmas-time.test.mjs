import test from 'node:test';
import assert from 'node:assert/strict';
import { CHRISTMAS_START, CHRISTMAS_END, isChristmasActive, christmasRemaining } from '../src/christmas-time.mjs';
test('Evento apenas no Natal de 2026 no horário de Brasília', () => {
 assert.equal(CHRISTMAS_END-CHRISTMAS_START,86400000);
 for (const [when, expected] of [['2026-12-24T23:59:59.999-03:00',false],['2026-12-25T00:00:00-03:00',true],['2026-12-25T20:30:00-03:00',true],['2026-12-25T23:59:59.999-03:00',true],['2026-12-26T00:00:00-03:00',false],['2027-12-25T12:00:00-03:00',false]]) {
   assert.equal(isChristmasActive(Date.parse(when)),expected,when);
 }
});
test('Fim em 26/12 às 03:00 UTC, independentemente do fuso do visitante', () => {
 assert.equal(CHRISTMAS_END,Date.parse('2026-12-26T03:00:00Z'));
 assert.equal(isChristmasActive(Date.parse('2026-12-26T02:59:59Z')),true);
 assert.equal(isChristmasActive(Date.parse('2026-12-26T03:00:00Z')),false);
});
test('Contador não fica negativo nem mostra zero antes do prazo', () => {
 assert.deepEqual(christmasRemaining(Date.parse('2026-12-25T22:33:23-03:00')),{hours:1,minutes:26,seconds:37});
 assert.deepEqual(christmasRemaining(CHRISTMAS_END-1),{hours:0,minutes:0,seconds:1});
 assert.deepEqual(christmasRemaining(CHRISTMAS_END),{hours:0,minutes:0,seconds:0});
 assert.deepEqual(christmasRemaining(CHRISTMAS_END+5000),{hours:0,minutes:0,seconds:0});
});
