'use strict';

function subtotalCents(quantity, unitPriceCents) {
  if (quantity < 0 || unitPriceCents < 0) {
    throw new RangeError('quantity and unit price must be non-negative');
  }
  return quantity * unitPriceCents;
}

function shippingCents(quantity) {
  return 500;
}

module.exports = { shippingCents, subtotalCents };
