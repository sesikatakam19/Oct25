# Cypress with Cucumber framework using Typescript

## How to

Open Terminal on Visual Studio Code

**npm install**

After successfully install, run any of the following to execute tests

1. To run all feature files on console

**npm run e2e-run** or **npx cypress run**

2. To run all or single test on Cypress UI on browser Chrome

**npx cypress open -b chrome --e2e** or
**npm run e2e-open**

3. To check code indentation, perform below commands on Terminal
   npx prettier --check .
   npx prettier --write .

4. To run tests parallel
**npm run e2e-prallel**

Other Information:

- The api endpoint is fake and response is not saved on server
