import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import test from 'node:test';

import { SEED_PRODUCTS } from '@/shared/data/mock-catalog';
import {
  buildAntomContentToSign,
  signAntomRequest,
  verifyAntomSignature,
} from '@/shared/lib/antom';
import {
  calculateOrderPricing,
  detectCardBrand,
  formatCardNumberInput,
  formatExpiryInput,
  formatMoney,
  getDiscountPercent,
} from '../formatters';

test('web formatMoney formats cents and strips zero cents when requested', () => {
  assert.equal(formatMoney(14800), '$148.00');
  assert.equal(formatMoney(14800, { stripZeroCents: true }), '$148');
  assert.equal(formatMoney(14150, { stripZeroCents: true }), '$141.50');
  assert.equal(getDiscountPercent(12000, 15000), 20);
});

test('web calculateOrderPricing applies $150 free shipping threshold and promo codes', () => {
  const under = calculateOrderPricing(12800);
  assert.equal(under.shippingCents, 1200);
  assert.equal(under.taxCents, 1024);
  assert.equal(under.totalCents, 15024);

  const over = calculateOrderPricing(16500);
  assert.equal(over.shippingCents, 0);
  assert.equal(over.taxCents, 1320);
  assert.equal(over.totalCents, 17820);

  const promo = calculateOrderPricing(15000, 'KSTE10');
  assert.equal(promo.discountCents, 1500);
  assert.equal(promo.shippingCents, 0);
  assert.equal(promo.taxCents, 1080);
  assert.equal(promo.totalCents, 14580);
});

test('web card helpers format and detect Global & China card brands', () => {
  assert.equal(formatCardNumberInput('6221260012345678'), '6221 2600 1234 5678');
  assert.equal(formatExpiryInput('0828'), '08 / 28');
  assert.equal(detectCardBrand('6221260012345678'), 'UnionPay');
  assert.equal(detectCardBrand('6011000990139424'), 'Discover');
  assert.equal(detectCardBrand('30569309025904'), 'Diners');
  assert.equal(detectCardBrand('4111111111111111'), 'Visa');
  assert.equal(detectCardBrand('5100000000000000'), 'Mastercard');
  assert.equal(detectCardBrand('378282246310005'), 'Amex');
});

test('catalog contains >= 20 products all priced strictly between $100 and $200', () => {
  assert.ok(SEED_PRODUCTS.length >= 20, `Expected >= 20 products, got ${SEED_PRODUCTS.length}`);
  for (const product of SEED_PRODUCTS) {
    assert.ok(
      product.priceCents >= 10000 && product.priceCents <= 20000,
      `Product ${product.slug} price ${product.priceCents} is outside $100–$200`
    );
  }
});

test('Antom RSA256 signing and verification roundtrip succeeds', () => {
  const { publicKey, privateKey } = crypto.generateKeyPairSync('rsa', {
    modulusLength: 2048,
    publicKeyEncoding: { type: 'spki', format: 'pem' },
    privateKeyEncoding: { type: 'pkcs8', format: 'pem' },
  });

  const body = JSON.stringify({ paymentRequestId: 'REQ_1', paymentAmount: { currency: 'USD', value: '14800' } });
  const requestTime = '2026-12-15T14:00:00.000Z';
  const clientId = 'SANDBOX_KSTE_001';
  const httpUri = '/ams/api/v1/payments/pay';

  const content = buildAntomContentToSign({
    httpMethod: 'POST',
    httpUri,
    clientId,
    requestTime,
    body,
  });
  assert.ok(content.startsWith(`POST ${httpUri}\n${clientId}.${requestTime}.`));

  const header = signAntomRequest({
    httpMethod: 'POST',
    httpUri,
    clientId,
    requestTime,
    body,
    privateKeyPem: privateKey,
  });

  assert.ok(
    verifyAntomSignature({
      httpMethod: 'POST',
      httpUri,
      clientId,
      timestamp: requestTime,
      body,
      signatureHeader: header,
      publicKeyPem: publicKey,
    })
  );
});
