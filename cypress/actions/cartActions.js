const InventoryPage = require('../pageObjects/InventoryPage');
const CartPage = require('../pageObjects/CartPage');
const CheckoutPage = require('../pageObjects/CheckoutPage');

class CartActions {
  addItemsAndCheckout(itemCount = 1) {
    InventoryPage.verifyOnPage();
    InventoryPage.addFirstNItemsToCart(itemCount);
    InventoryPage.elements.cartBadge().should('have.text', String(itemCount));
    InventoryPage.openCart();
    CartPage.verifyItemsCount(itemCount);
    CartPage.clickCheckout();
  }

  completeCheckout(firstName = 'Test', lastName = 'User', postalCode = '12345') {
    CheckoutPage.fillShippingInfo(firstName, lastName, postalCode);
    CheckoutPage.continue();
    CheckoutPage.finish();
    CheckoutPage.verifyOrderCompleted();
  }
}

module.exports = new CartActions();
