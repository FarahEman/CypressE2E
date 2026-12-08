
describe("Task 1 - Cypress E2E Tests", () => {

  it("1. Login with valid credentials", () => {
    cy.visit("/");
    cy.get('[data-test="username"]').type("standard_user");
    cy.get('[data-test="password"]').type("secret_sauce");
    cy.get('[data-test="login-button"]').click();

    cy.url().should("include", "/inventory.html");
    cy.get(".title").should("have.text", "Products");
  });

  it("2. Reject incorrect password", () => {
    cy.visit("/");
    cy.get('[data-test="username"]').type("standard_user");
    cy.get('[data-test="password"]').type("wrong_password");
    cy.get('[data-test="login-button"]').click();

    cy.get('[data-test="error"]')
      .should("be.visible")
      .and("contain", "Username and password do not match");
  });

  it("3. Show validation for empty login", () => {
    cy.visit("/");
    cy.get('[data-test="login-button"]').click();

    cy.get('[data-test="error"]')
      .should("be.visible")
      .and("contain", "Username is required");
  });

  it("4. Click a menu link and verify the page", () => {
    cy.visit("/");
    cy.login();

    cy.get("#react-burger-menu-btn").click();
    cy.get('[data-test="inventory-sidebar-link"]').click();

    cy.url().should("include", "/inventory.html");
    cy.get(".title").should("have.text", "Products");
  });

  it("5. Navigate between two pages and verify them", () => {
    cy.visit("/");
    cy.login();

    cy.get('[data-test="item-4-title-link"]').click();
    cy.get(".inventory_details_name")
      .should("be.visible")
      .and("have.text", "Sauce Labs Backpack");

    cy.get(".shopping_cart_link").click();
    cy.url().should("include", "/cart.html");
    cy.get(".title").should("have.text", "Your Cart");
  });

  it("6. Fill and submit the checkout form", () => {
    cy.visit("/");
    cy.login();

    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get(".shopping_cart_link").click();
    cy.get('[data-test="checkout"]').click();

    cy.get('[data-test="firstName"]').type("Test");
    cy.get('[data-test="lastName"]').type("Student");
    cy.get('[data-test="postalCode"]').type("54000");
    cy.get('[data-test="continue"]').click();

    cy.get(".title").should("have.text", "Checkout: Overview");
    cy.get('[data-test="finish"]').should("be.visible");
  });

});
