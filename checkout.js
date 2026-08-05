const calculateTax = require('./tax');
const calculateDiscount = require('./discount');

function processCheckout(cart) {
  const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
  const discount = calculateDiscount(cart);
  const tax = calculateTax(subtotal);
  const total = subtotal - discount + tax;

  console.log('Processing checkout...');
  return total;
}

function showSummary(cart) {
  const total = processCheckout(cart);
  console.log('Order summary:', cart.length, 'item(s) | total:', total.toFixed(2));
  return total;
}

const myCart = [{ name: 'Item 1', price: 100 }];
showSummary(myCart);

module.exports = { processCheckout, showSummary };
