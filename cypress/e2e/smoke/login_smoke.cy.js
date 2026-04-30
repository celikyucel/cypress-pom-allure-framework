describe('Smoke - Login', { tags: ['smoke'] }, () => {
  it('should login successfully with standard user (cy.login command)', { tags: ['smoke'] }, () => {
    cy.login('standard');
  });
});
