const LoginActions = require('../../actions/loginActions');
const LoginPage = require('../../pageObjects/LoginPage');

describe('Regression - Login Negative', { tags: ['regression'], testIsolation: false }, () => {
  const cases = [
    {
      description: 'locked out user',
      username: Cypress.env('lockedUser'),
      password: Cypress.env('standardPassword'),
      error: 'Sorry, this user has been locked out.'
    },
    {
      description: 'wrong password',
      username: Cypress.env('standardUser'),
      password: 'wrong_password',
      error: 'Username and password do not match'
    },
    {
      description: 'empty username',
      username: '',
      password: Cypress.env('standardPassword'),
      error: 'Username is required'
    },
    {
      description: 'empty password',
      username: Cypress.env('standardUser'),
      password: '',
      error: 'Password is required'
    }
  ];

  before(() => {
    LoginPage.visit();
  });

  cases.forEach((tc) => {
    it(`should show error for ${tc.description}`, { tags: ['regression'] }, () => {
      LoginActions.submitCredentials(tc.username, tc.password);
      LoginActions.verifyLoginError(tc.error);
    });
  });
});
