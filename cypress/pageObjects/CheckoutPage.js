class CheckoutPage {
  elements = {
    firstNameInput: () => cy.get('[data-test="firstName"]'),
    lastNameInput: () => cy.get('[data-test="lastName"]'),
    postalCodeInput: () => cy.get('[data-test="postalCode"]'),
    continueButton: () => cy.get('[data-test="continue"]'),
    finishButton: () => cy.get('[data-test="finish"]'),
    completeHeader: () => cy.get('.complete-header')
  };

  fillShippingInfo(firstName, lastName, postalCode) {
    this.elements.firstNameInput().type(firstName);
    this.elements.lastNameInput().type(lastName);
    this.elements.postalCodeInput().type(postalCode);
  }

  continue() {
    this.elements.continueButton().click();
  }

  finish() {
    this.elements.finishButton().click();
  }

  verifyOrderCompleted() {
    this.elements.completeHeader().should('contain.text', 'Thank you');
  }
}

module.exports = new CheckoutPage();
