import { Given, When } from '@badeball/cypress-cucumber-preprocessor';
import { PostRequest } from '../types/userRequests';

let endpointURL = '';

Given('the api_url {string}', (endpoint: string) => {
  endpointURL = endpoint;
  cy.log(`url: ${endpointURL}`);
});

When('I make a post request details', () => {
  cy.fixture<{ createPostRequest: PostRequest }>('add-post-request').then((data) => {
    cy.request({
      method: 'POST',
      url: endpointURL,
      body: data.createPostRequest,
    }).then((res) => {
      expect(res.status).to.eq(201);
      cy.log(`Created post with title: ${data.createPostRequest.title}`);
      cy.log(`Response: ${JSON.stringify(res.body)}`);
    });
  });
});

When('I make a request to edit', () => {
  cy.fixture<{ editPostRequest: PostRequest }>('add-post-request').then((data) => {
    cy.request({
      method: 'PUT',
      url: `${endpointURL}/${data.editPostRequest.id}`,
      body: data.editPostRequest,
    }).then((response) => {
      expect(response.status).to.eq(200);
      cy.log(`Response: ${JSON.stringify(response.requestHeaders)}`);
    });
  });
});
