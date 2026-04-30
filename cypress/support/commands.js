// Ortak data-test selector helper
Cypress.Commands.add('getByData', (selector, ...args) => {
  return cy.get(`[data-test="${selector}"]`, ...args);
});

// Fixture'dan okuyarak login
Cypress.Commands.add('login', (userType = 'standard') => {
  cy.fixture('users').then((users) => {
    const user = users[userType];
    cy.visit('/');
    cy.getByData('username').clear().type(user.username);
    cy.getByData('password').clear().type(user.password);
    cy.getByData('login-button').click();
    cy.get('.title').should('have.text', 'Products');
  });
});
