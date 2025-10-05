Feature: To test various RESTFUL API services!

  Scenario: To validate listing a user in a specific page
    Given the api_url "https://jsonplaceholder.typicode.com/posts"
   When I make a post request details  
    When I make a request to edit 
 