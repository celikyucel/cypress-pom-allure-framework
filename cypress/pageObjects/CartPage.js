class CartPage {
  elements = {
    cartItems: () => cy.get('.cart_item'),
    checkoutButton: () => cy.get('[data-test="checkout"]')
  };

  verifyItemsCount(expected) {
    this.elements.cartItems().should('have.length', expected);
  }

  clickCheckout() {
    this.elements.checkoutButton().click();
  }
}

module.exports = new CartPage();
