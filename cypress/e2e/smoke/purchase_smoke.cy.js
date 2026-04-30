const CartActions = require('../../actions/cartActions');

describe('Smoke - Quick purchase flow', { tags: ['smoke'] }, () => {
  it('should complete a simple purchase flow', { tags: ['smoke'] }, () => {
    cy.login('standard');
    CartActions.addItemsAndCheckout(1);
    CartActions.completeCheckout();
  });
});
