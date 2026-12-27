import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateLoanAmortization } from '../src/lib/loanAmortization.js';

function checkReconciliation(p, annualRate, n) {
  const r = calculateLoanAmortization(p, annualRate, n);
  assert.equal(r.schedule.length, Math.ceil(n / 12));
  assert.equal(r.schedule.at(-1).balance, 0);
  assert.equal(r.schedule.reduce((sum, row) => sum + row.months, 0), n);
  assert.equal(r.schedule.reduce((sum, row) => sum + row.principal, 0), Math.round(p));
  assert.equal(r.schedule.reduce((sum, row) => sum + row.interest, 0), r.totalInterest);
  assert.equal(r.totalPayment, Math.round(p) + r.totalInterest);
  let previousBalance = Math.round(p);
  for (const row of r.schedule) {
    assert.equal(previousBalance - row.principal, row.balance);
    previousBalance = row.balance;
  }
  return r;
}
test('default 20-year loan reconciles every annual row', () => {
  const r = checkReconciliation(5000000, 8.5, 240);
  assert.equal(r.emi, 43391);
  assert.equal(r.schedule[0].principal, 99511);
  assert.equal(r.schedule[0].balance, 4900489);
});
test('partial year and short-term loans use actual months', () => {
  assert.equal(checkReconciliation(1000000, 9, 18).schedule[1].months, 6);
  assert.equal(checkReconciliation(1000000, 9, 5).schedule[0].months, 5);
});
test('zero interest still produces a schedule', () => {
  const r = checkReconciliation(1000000, 0, 18);
  assert.equal(r.totalInterest, 0);
  assert.equal(r.emi, 55556);
});
test('high rate and extended tenure reconcile', () => {
  checkReconciliation(100000000, 25, 360);
});
