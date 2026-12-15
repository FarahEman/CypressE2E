\# CSE482 – Automated Software Testing

\## Part B: Cypress End-to-End Testing



\### Project Overview

This project uses Cypress to perform end-to-end testing on the SauceDemo website (https://www.saucedemo.com).



\### Prerequisites

\- Node.js

\- npm



\### Installation

Clone or download the repository, open the project folder, and run:



```bash

npm install

```



\### Run Tests in Browser

```bash

npm run cy:open

```



\### Run Tests in Headless Mode

```bash

npm run cy:run

```



\### Task 1 – E2E Test Cases

1\. Login with valid credentials.

2\. Reject incorrect password.

3\. Validate empty login fields.

4\. Click a menu link and verify the page.

5\. Navigate between two pages and verify them.

6\. Fill and submit the checkout form.



\### Task 2 – Cypress Features

1\. Visibility assertion using `be.visible`.

2\. Exact text assertion using `have.text`.

3\. Attribute assertion using `have.attr`.

4\. Negative assertion using `not.exist`.

5\. Element alias using `.as()` and `cy.get('@alias')`.

6\. Custom login command in `cypress/support/commands.js`.

7\. `beforeEach()` hook to visit the application before every test.



\### Test Results

All 12 tests passed successfully:

\- Task 1: 6 passing

\- Task 2: 6 passing

\- Failures: 0



\### Website

https://www.saucedemo.com

### Challenges and Learning Reflection

The main challenge in this project was understanding Cypress commands and writing reliable end-to-end test cases. I learned how to interact with web elements, validate successful and unsuccessful login attempts, and navigate between pages. Implementing custom commands and aliases helped me understand how to reuse test code and organize test cases. I also learned how different assertions can verify visibility, text, attributes, and element absence. Overall, this project improved my understanding of automated browser testing and test organization using Cypress.