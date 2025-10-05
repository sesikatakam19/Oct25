class LaunchPage {
  get acceptAdditionCookies() {
    return cy.get('*[class^="gem-c-button govuk-button"]').first();
  }

  get hideMessageBtn() {
    return cy.get('*[class^="js-hide-button govuk-button-group"]');
  }

  get startNowBtn() {
    return cy.contains('Start now');
  }
}

export const launchPage: LaunchPage = new LaunchPage();
