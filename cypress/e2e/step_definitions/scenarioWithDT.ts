import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import { inputToLoginPage } from '../pages/InputToLoginPage';
import { DataTable } from '@badeball/cypress-cucumber-preprocessor';

Given('I try to navigate to Yahoo mail account', () => {
  cy.visit('https://mail.yahoo.co.uk');
});

When('I click on Sign in button', (table: DataTable) => {
  table.hashes().forEach((row) => {
    inputToLoginPage.inputUsername(row.username);
  });
  cy.contains('Next').click();
});

Given('I navigate to brick calculator site', () => {
  cy.visit('https://www.jewson.co.uk/material-calculators/brick');
  cy.contains('Brick Calculator');
  cy.contains('Allow All').click();
});

When('I enter below in meters:', (table: DataTable) => {
  table.hashes().forEach((row) => {
    inputToLoginPage.inputHeight(row.height);
    inputToLoginPage.inputLength(row.length);
  });
});

When('I select Block option', () => {
  cy.get('#block').check({ force: true });
});
Then('number of bricks displayed on clicking Calculate', () => {
  inputToLoginPage.calculateBtn.click();
  cy.contains('Area covered:').should('be.visible');
});
