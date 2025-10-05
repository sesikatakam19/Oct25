class AnswerPage {
  get outcome() {
    return cy.get('div[class^="gem-c-heading govuk-!-margin-bottom-6"]');
  }
}

export const answerPage: AnswerPage = new AnswerPage();
