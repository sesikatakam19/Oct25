class ReasonOfVisitPage {
  public selectReason(purpose: string) {
    cy.selectRadio(`${purpose}`);
  }
  get continueBtn() {
    return cy.contains('button', 'Continue');
  }
}

export const reasonOfVisitPage: ReasonOfVisitPage = new ReasonOfVisitPage();
