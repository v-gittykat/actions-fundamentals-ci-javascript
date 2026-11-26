'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { shippingCents, subtotalCents } = require('../shop');

test('subtotal for multiple items', () => {
  assert.strictEqual(subtotalCents(3, 250), 750);
});

test('subtotal for an empty cart', () => {
  assert.strictEqual(subtotalCents(0, 250), 0);
});

test('shipping for a nonempty cart', () => {
  assert.strictEqual(shippingCents(1), 500);
});
