class InventoryPage {
  elements = {
    title: () => cy.get('.title'),
    inventoryItems: () => cy.get('.inventory_item'),
    addToCartButtons: () => cy.get('button[id^="add-to-cart"]'),
    removeButtons: () => cy.get('button[id^="remove"]'),
    cartBadge: () => cy.get('.shopping_cart_badge'),
    cartLink: () => cy.get('.shopping_cart_link')
  };

  verifyOnPage() {
    this.elements.title().should('have.text', 'Products');
  }

  addFirstNItemsToCart(count = 1) {
    this.elements.addToCartButtons().then(($btns) => {
      for (let i = 0; i < count && i < $btns.length; i++) {
        cy.wrap($btns[i]).click();
      }
    });
  }

  openCart() {
    this.elements.cartLink().click();
  }

  removeAllItemsFromCart() {
    cy.get('body').then(($body) => {
      const removeButtons = $body.find('button[id^="remove"]');

      if (removeButtons.length) {
        cy.wrap(removeButtons).click({ multiple: true });
      }
    });

    this.elements.cartBadge().should('not.exist');
  }
}

module.exports = new InventoryPage();
