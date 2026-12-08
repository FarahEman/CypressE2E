
describe("Task 2 - Cypress Features and Assertions", () => {

  beforeEach(() => {
    cy.visit("/");
  });

  it("1. Check visibility using be.visible", () => {
    cy.get('[data-test="username"]').should("be.visible");
  });

  it("2. Check exact text using have.text", () => {
   cy.get(".login_logo").should("have.text", "Swag Labs");
	});

  it("3. Check an attribute using have.attr", () => {
    cy.get('[data-test="login-button"]')
      .should("have.attr", "type", "submit");
  });

  it("4. Check a negative condition using not.exist", () => {
    cy.get('[data-test="error"]').should("not.exist");
  });

  it("5. Use an alias to access an element", () => {
    cy.get('[data-test="username"]').as("usernameField");

    cy.get("@usernameField")
      .should("be.visible")
      .type("standard_user");

    cy.get("@usernameField").should("have.value", "standard_user");
  });

  it("6. Use the custom login command", () => {
    cy.login();

    cy.url().should("include", "/inventory.html");
    cy.get(".title").should("have.text", "Products");
  });

});
