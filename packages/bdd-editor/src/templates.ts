import { BDDTemplate } from './types';

export const BDD_TEMPLATES: BDDTemplate[] = [
  {
    name: 'Basic Feature',
    description: 'A basic BDD feature template',
    content: `Feature: User Login
  As a user
  I want to login to the system
  So that I can access my account

  Scenario: Successful login with valid credentials
    Given I am on the login page
    When I enter valid username "user@example.com"
    And I enter valid password "password123"
    And I click the login button
    Then I should be redirected to the dashboard
    And I should see a welcome message`,
  },
  {
    name: 'API Testing',
    description: 'Template for API testing scenarios',
    content: `Feature: User API
  As a developer
  I want to test the user API
  So that I can ensure it works correctly

  Scenario: Get user by ID
    Given the API endpoint is "/api/users/123"
    When I send a GET request
    Then the response status code should be 200
    And the response should contain user data
    And the user id should be "123"

  Scenario: Create new user
    Given the API endpoint is "/api/users"
    When I send a POST request with body:
      """
      {
        "name": "John Doe",
        "email": "john@example.com"
      }
      """
    Then the response status code should be 201
    And the response should contain the created user`,
  },
  {
    name: 'E2E Testing',
    description: 'Template for end-to-end testing',
    content: `Feature: Shopping Cart
  As a customer
  I want to add items to my cart
  So that I can purchase them

  Background:
    Given I am logged in as a customer
    And I am on the products page

  Scenario: Add single item to cart
    When I click "Add to Cart" for "Blue T-Shirt"
    Then the cart count should increase to 1
    And I should see a success notification

  Scenario: Add multiple items to cart
    When I add the following items to cart:
      | Product      | Quantity |
      | Blue T-Shirt | 2        |
      | Red Hat      | 1        |
    Then the cart count should be 3
    And the cart total should reflect the sum of items`,
  },
  {
    name: 'Blank',
    description: 'Start from scratch',
    content: `Feature: 

  Scenario: 
    Given 
    When 
    Then `,
  },
];

export const GHERKIN_KEYWORDS = [
  'Feature',
  'Scenario',
  'Scenario Outline',
  'Background',
  'Given',
  'When',
  'Then',
  'And',
  'But',
  'Examples',
];
