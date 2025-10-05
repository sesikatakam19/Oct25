class InputToLoginPage {
  inputUsername(username: string) {
    cy.get('[name="username"]').type(username);
  }

  inputHeight(height: string) {
    cy.get('[id="wallWidth1"]').type(height);
  }

  inputLength(length: string) {
    cy.get('[id="wallLength1"]').type(length);
  }

  public selectBlock(block: string) {
    cy.selectRadio(`${block}`);
  }

  get calculateBtn() {
    return cy.contains('button', 'Calculate');
  }
}

export const inputToLoginPage: InputToLoginPage = new InputToLoginPage();
