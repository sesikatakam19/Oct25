Cypress.Commands.add('selectRadio', (value) => {
  cy.get('input[type="radio"]').check(value);
});
