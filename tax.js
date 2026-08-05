const TAX_RATE = 0.05;

function calculateTax(subtotal) {
  if (typeof subtotal !== 'number' || subtotal < 0) {
    throw new TypeError('subtotal must be a non-negative number');
  }
  return subtotal * TAX_RATE;
}

module.exports = calculateTax;
