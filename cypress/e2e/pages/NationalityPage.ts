class NationalityPage {
  get questionText() {
    return cy.get('label[class^="govuk-label govuk-label--l"]');
  }

  public dropDownValue(country: string) {
    return cy.get('select');
  }
  get continueBtn() {
    return cy.contains('button', 'Continue');
  }
}

export const nationalityPage: NationalityPage = new NationalityPage();
