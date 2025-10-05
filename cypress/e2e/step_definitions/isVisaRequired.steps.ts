import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import { launchPage } from '../pages/LaunchPage';
import { nationalityPage } from '../pages/NationalityPage';
import { reasonOfVisitPage } from '../pages/ReasonOfVisitPage';
import { familyTravelQuestionPage } from '../pages/FamilyTravelQuestionPage';
import { answerPage } from '../pages/AnswerPage';

Given('I am on Get UK Visa website', () => {
  cy.visit('/');
});

When('I Start the process', () => {
  launchPage.acceptAdditionCookies.then(($el) => {
    //const txt = $el.text();
    console.log($el.text());
    if ($el.is(':visible')) {
      launchPage.acceptAdditionCookies.click();
      launchPage.hideMessageBtn.click();
    }
  });
  launchPage.startNowBtn.click();
});

When('Select {string} from drop down list', (country) => {
  nationalityPage
    .dropDownValue(`{country}`)
    .select(`${country}`, { force: true })
    .invoke('val')
    .should('eq', `${country}`.toLowerCase());

  nationalityPage.continueBtn.click();
});

When('Select {string} for tourism', (reason) => {
  reasonOfVisitPage.selectReason(`${reason}`);
  reasonOfVisitPage.continueBtn.click();
});

When('Answer will I be travelling with family member', () => {
  familyTravelQuestionPage.selectYes();
  familyTravelQuestionPage.clickContinue();
});

Then('It will be informed, need a visa to come to the UK', () => {
  cy.fixture('constants').then((msg) => {
    answerPage.outcome.should(($div) => {
      expect($div.text().trim()).equal(msg.outcomeMessage);
    });
    cy.contains(`You’ll usually need a visa to come to the UK`).should('be.visible');
  });
});

Then('It will be informed, visa not required', () => {
  cy.fixture('constants').then((msg) => {
    answerPage.outcome.should(($div) => {
      expect($div.text().trim()).equal(msg.visaNotRequiredMessage);
    });
    cy.contains(`You'll need an electronic travel authorisation (ETA) or a visa`).should(
      'be.visible'
    );
  });
});
