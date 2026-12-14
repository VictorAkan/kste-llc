import assert from 'node:assert/strict';
import test from 'node:test';

import {
  calculateOrderPricing,
  detectCardBrand,
  formatCardNumberInput,
  formatExpiryInput,
  formatMoney,
} from '../formatters';

test('web formatMoney formats cents and strips zero cents when requested', () => {
  assert.equal(formatMoney(4800), '$48.00');
  assert.equal(formatMoney(4800, { stripZeroCents: true }), '$48');
  assert.equal(formatMoney(4150, { stripZeroCents: true }), '$41.50');
});

test('web calculateOrderPricing matches mobile checkout pricing', () => {
  const over = calculateOrderPricing(4100);
  assert.equal(over.shippingCents, 0);
  assert.equal(over.taxCents, 328);
  assert.equal(over.totalCents, 4428);

  const promo = calculateOrderPricing(5000, 'WELCOME15');
  assert.equal(promo.discountCents, 750);
  assert.equal(promo.taxCents, 340);
  assert.equal(promo.totalCents, 4590);
});

test('web card helpers format and detect brands', () => {
  assert.equal(formatCardNumberInput('1234567890123456'), '1234 5678 9012 3456');
  assert.equal(formatExpiryInput('0826'), '08 / 26');
  assert.equal(detectCardBrand('4111111111111111'), 'Visa');
  assert.equal(detectCardBrand('5100000000000000'), 'Mastercard');
});
