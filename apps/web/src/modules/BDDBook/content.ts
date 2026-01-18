export const BDD_TEMPLATES = [
  {
    name: 'Basic Feature',
    description: 'A basic BDD feature template',
    category: 'Getting Started',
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
    category: 'API',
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
    category: 'E2E',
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
    name: 'Data Table Example',
    description: 'Using data tables in scenarios',
    category: 'Advanced',
    content: `Feature: User Registration
  As a new user
  I want to register with different credentials
  So that I can test various scenarios

  Scenario Outline: Register with different user types
    Given I am on the registration page
    When I fill in the registration form:
      | Field    | Value      |
      | Name     | <name>     |
      | Email    | <email>    |
      | Role     | <role>     |
    And I submit the form
    Then I should see <result>

    Examples:
      | name       | email              | role    | result              |
      | John Doe   | john@example.com   | admin   | success message     |
      | Jane Smith | jane@example.com   | user    | success message     |
      | Invalid    | invalid-email      | user    | validation error    |`,
  },
  {
    name: 'Background Example',
    description: 'Using Background for common steps',
    category: 'Advanced',
    content: `Feature: Account Management
  As a logged-in user
  I want to manage my account settings

  Background:
    Given I am logged in as "user@example.com"
    And I navigate to "Account Settings"
    And the page is fully loaded

  Scenario: Update profile information
    When I update my name to "John Smith"
    And I click "Save Changes"
    Then I should see "Profile updated successfully"

  Scenario: Change password
    When I click "Change Password"
    And I enter current password "oldpass123"
    And I enter new password "newpass456"
    And I confirm new password "newpass456"
    Then I should see "Password changed successfully"`,
  },
  {
    name: 'Blank',
    description: 'Start from scratch',
    category: 'Getting Started',
    content: `Feature: 

  Scenario: 
    Given 
    When 
    Then `,
  },
];

export const InitContent = [
  {
    id: 'templates',
    name: 'Templates',
    type: 'folder',
    isExpanded: true,
    readonly: true,
    children: [
      {
        id: 'getting-started',
        name: 'Getting Started',
        type: 'folder',
        isExpanded: false,
        readonly: true,
        children: [
          {
            id: 'template-0',
            name: 'Basic Feature',
            type: 'file',
            content: BDD_TEMPLATES[0].content,
            description: BDD_TEMPLATES[0].description,
            readonly: true,
          },
          {
            id: 'template-5',
            name: 'Blank',
            type: 'file',
            content: BDD_TEMPLATES[5].content,
            description: BDD_TEMPLATES[5].description,
            readonly: true,
          },
        ],
      },
      {
        id: 'api-folder',
        name: 'API',
        type: 'folder',
        isExpanded: false,
        readonly: true,
        children: [
          {
            id: 'template-1',
            name: 'API Testing',
            type: 'file',
            content: BDD_TEMPLATES[1].content,
            description: BDD_TEMPLATES[1].description,
            readonly: true,
          },
        ],
      },
      {
        id: 'e2e-folder',
        name: 'E2E',
        type: 'folder',
        isExpanded: false,
        readonly: true,
        children: [
          {
            id: 'template-2',
            name: 'E2E Testing',
            type: 'file',
            content: BDD_TEMPLATES[2].content,
            description: BDD_TEMPLATES[2].description,
            readonly: true,
          },
        ],
      },
      {
        id: 'advanced-folder',
        name: 'Advanced',
        type: 'folder',
        isExpanded: false,
        readonly: true,
        children: [
          {
            id: 'template-3',
            name: 'Data Table Example',
            type: 'file',
            content: BDD_TEMPLATES[3].content,
            description: BDD_TEMPLATES[3].description,
            readonly: true,
          },
          {
            id: 'template-4',
            name: 'Background Example',
            type: 'file',
            content: BDD_TEMPLATES[4].content,
            description: BDD_TEMPLATES[4].description,
            readonly: true,
          },
        ],
      },
    ],
  },
  {
    id: 'my-test-cases',
    name: 'My Test Cases',
    type: 'folder',
    isExpanded: true,
  },
];
