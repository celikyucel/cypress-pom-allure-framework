const LoginPage = require('../pageObjects/LoginPage');
const InventoryPage = require('../pageObjects/InventoryPage');

class LoginActions {
  loginWithValidUser() {
    LoginPage.visit();
    LoginPage.typeUsername(Cypress.env('standardUser'));
    LoginPage.typePassword(Cypress.env('standardPassword'));
    LoginPage.clickLogin();
    InventoryPage.verifyOnPage();
  }

  loginWithCredentials(username, password) {
    LoginPage.visit();
    this.submitCredentials(username, password);
  }

  submitCredentials(username, password) {
    LoginPage.typeUsername(username);
    LoginPage.typePassword(password);
    LoginPage.clickLogin();
  }

  verifyLoginError(message) {
    LoginPage.elements.errorMessage().should('contain.text', message);
  }
}

module.exports = new LoginActions();
