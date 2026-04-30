const LoginActions = require('../../actions/loginActions');
const InventoryPage = require('../../pageObjects/InventoryPage');

describe('Regression - Login Positive', { tags: ['regression'] }, () => {
  it('should login successfully using env credentials', { tags: ['regression'] }, () => {
    LoginActions.loginWithValidUser();
    InventoryPage.verifyOnPage();
  });
});
