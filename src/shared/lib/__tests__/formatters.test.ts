import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import test from 'node:test';

import { SEED_CATEGORIES, SEED_PRODUCTS } from '@/shared/data/mock-catalog';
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

test('web formatMoney formats cents with comma grouping and strips zero cents when requested', () => {
  assert.equal(formatMoney(14800), '$148.00');
  assert.equal(formatMoney(14800, { stripZeroCents: true }), '$148');
  assert.equal(formatMoney(119700, { stripZeroCents: true }), '$1,197');
  assert.equal(formatMoney(280600, { stripZeroCents: true }), '$2,806');
  assert.equal(formatMoney(14150, { stripZeroCents: true }), '$141.50');
  assert.equal(getDiscountPercent(4600, 9200), 50);
  assert.equal(getDiscountPercent(8200, 41100), 80);
});

test('web calculateOrderPricing applies $250 free shipping threshold and promo codes', () => {
  const under = calculateOrderPricing(16800);
  assert.equal(under.shippingCents, 1500);
  assert.equal(under.taxCents, 1344);
  assert.equal(under.totalCents, 19644);

  const over = calculateOrderPricing(280600);
  assert.equal(over.shippingCents, 0);
  assert.equal(over.taxCents, 22448);
  assert.equal(over.totalCents, 303048);

  const promo = calculateOrderPricing(30000, 'KSTE10');
  assert.equal(promo.discountCents, 3000);
  assert.equal(promo.shippingCents, 0);
  assert.equal(promo.taxCents, 2160);
  assert.equal(promo.totalCents, 29160);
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

test('catalog contains >= 75 unique products spanning all non-sale categories and Farfetch items', () => {
  assert.ok(SEED_PRODUCTS.length >= 75, `Expected >= 75 products, got ${SEED_PRODUCTS.length}`);

  const ids = new Set(SEED_PRODUCTS.map((p) => p.id));
  const slugs = new Set(SEED_PRODUCTS.map((p) => p.slug));
  assert.equal(ids.size, SEED_PRODUCTS.length, 'Duplicate product IDs detected');
  assert.equal(slugs.size, SEED_PRODUCTS.length, 'Duplicate product slugs detected');

  const nonSaleCategories = SEED_CATEGORIES.filter((c) => c.slug !== 'sale');
  for (const cat of nonSaleCategories) {
    const count = SEED_PRODUCTS.filter((p) => p.categorySlug === cat.slug).length;
    assert.ok(count >= 8, `Category ${cat.slug} only has ${count} products`);
  }

  const requiredSlugs = [
    'lv-1996-monogram-petit-noe',
    'goyard-2023-mini-anjou-tote',
    'goyard-2017-senat-mm-clutch',
    'chanel-2019-lambskin-evening-clutch',
    'rick-owens-drkshdw-strobe-jeans',
    'hoka-mafate-speed-4-lite-sneakers',
    'zegna-stripe-detail-wool-jumper',
    'd1-milano-dual-navy-automatic-40mm',
    'ralph-lauren-home-polo-bear-blanket',
  ];
  for (const slug of requiredSlugs) {
    assert.ok(
      SEED_PRODUCTS.some((p) => p.slug === slug),
      `Missing Farfetch product ${slug}`
    );
  }
});

test('Antom RSA256 signing and verification roundtrip succeeds', () => {
  const { publicKey, privateKey } = crypto.generateKeyPairSync('rsa', {
    modulusLength: 2048,
    publicKeyEncoding: { type: 'spki', format: 'pem' },
    privateKeyEncoding: { type: 'pkcs8', format: 'pem' },
  });

  const body = JSON.stringify({ paymentRequestId: 'REQ_1', paymentAmount: { currency: 'USD', value: '280600' } });
  const requestTime = '2026-12-19T14:00:00.000Z';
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
