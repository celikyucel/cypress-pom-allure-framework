const CartActions = require('../../actions/cartActions');
const InventoryPage = require('../../pageObjects/InventoryPage');

describe('Regression - Cart & Checkout', { tags: ['regression'], testIsolation: false }, () => {
  before(() => {
    cy.login('standard');
  });

  it('should show correct cart badge count when adding items', { tags: ['regression'] }, () => {
    InventoryPage.verifyOnPage();
    InventoryPage.removeAllItemsFromCart();
    InventoryPage.addFirstNItemsToCart(3);
    InventoryPage.elements.cartBadge().should('have.text', '3');
    InventoryPage.removeAllItemsFromCart();
  });

  it('should add multiple items to cart and checkout', { tags: ['regression'] }, () => {
    const itemCount = 2;
    InventoryPage.verifyOnPage();
    InventoryPage.removeAllItemsFromCart();
    CartActions.addItemsAndCheckout(itemCount);
    CartActions.completeCheckout('Max', 'Mustermann', '70173');
  });
});
