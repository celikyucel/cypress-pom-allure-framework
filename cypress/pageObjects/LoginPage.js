class LoginPage {
  elements = {
    usernameInput: () => cy.get('[data-test="username"]'),
    passwordInput: () => cy.get('[data-test="password"]'),
    loginButton: () => cy.get('[data-test="login-button"]'),
    errorMessage: () => cy.get('[data-test="error"]')
  };

  visit() {
    cy.visit('/', { timeout: 120000 });
  }

  typeUsername(username) {
    this.elements.usernameInput().clear();
    if (username) {
      this.elements.usernameInput().type(username);
    }
  }

  typePassword(password) {
    this.elements.passwordInput().clear();
    if (password) {
      this.elements.passwordInput().type(password);
    }
  }

  clickLogin() {
    this.elements.loginButton().click();
  }
}

module.exports = new LoginPage();
