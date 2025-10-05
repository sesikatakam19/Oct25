class FamilyTravelQuestionPage {
  public selectYes() {
    cy.selectRadio('yes');
  }
  public clickContinue() {
    cy.contains('button', 'Continue').click();
  }
}

export const familyTravelQuestionPage: FamilyTravelQuestionPage = new FamilyTravelQuestionPage();
