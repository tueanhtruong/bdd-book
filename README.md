# Planning Poker Turbo

A modern, real-time planning poker application with a built-in BDD Test Case Editor.

## 🚀 Features

### Planning Poker

- Real-time collaborative estimation sessions
- Create and join rooms easily
- Vote on user stories with various card decks
- Reveal votes simultaneously
- Share rooms with team members

### BDD Editor

- Monaco Editor-based test case editor
- Gherkin syntax highlighting
- Auto-completion for BDD keywords (Feature, Scenario, Given, When, Then, And, But)
- Pre-built templates for common scenarios
- Dark and light theme support
- Export test cases as `.feature` files

## 📦 Monorepo Structure

This project uses pnpm workspaces and Turbo for efficient package management:

```
bdd-book-turbo/
├── apps/
│   └── web/                 # Next.js application
└── packages/
    └── bdd-editor/          # BDD Editor component library
```

## 🛠️ Tech Stack

- **Framework**: Next.js 15
- **UI Library**: Chakra UI v3
- **State Management**: React Query (TanStack Query)
- **Database**: Firebase Realtime Database
- **Editor**: Monaco Editor (BDD Editor package)
- **Package Manager**: pnpm
- **Build Tool**: Turbo

## 🏃‍♂️ Getting Started

### Prerequisites

- Node.js >= 18
- pnpm 9.1.0 or higher

### Installation

```bash
# Install dependencies
pnpm install
```

### Development

```bash
# Start all development servers
pnpm dev

# Access the applications:
# - Main app: http://localhost:3000
# - BDD Editor: http://localhost:3000/bdd-editor
```

### Build

```bash
# Build all packages and apps
pnpm build

# Start production server
pnpm start
```

### Clean

```bash
# Remove all node_modules and build artifacts
pnpm clean
```

## 📝 BDD Editor Usage

The BDD Editor is available as both:

1. A standalone package (`@bdd-book/bdd-editor`)
2. An integrated page in the web app at `/bdd-editor`

### Using the Package

```tsx
import { BDDEditor, BDD_TEMPLATES } from '@bdd-book/bdd-editor';
import { useState } from 'react';

function MyComponent() {
  const [content, setContent] = useState('');

  return (
    <BDDEditor
      value={content}
      onChange={setContent}
      height="600px"
      theme="vs-dark"
    />
  );
}
```

### Available Templates

- **Basic Feature**: Simple login scenario
- **API Testing**: REST API test scenarios
- **E2E Testing**: End-to-end shopping cart tests
- **Blank**: Start from scratch

## 🎨 BDD Editor Features

- ✨ Syntax highlighting for Gherkin keywords
- 💡 Intelligent auto-completion
- 📝 Pre-built templates for common scenarios
- 🎨 Dark and light theme support
- 📦 Export as `.feature` files
- ⌨️ Full keyboard shortcuts support
- 🔍 Minimap for easy navigation

## 🧪 Gherkin Syntax Reference

```gherkin
Feature: User Authentication
  As a user
  I want to login to the system
  So that I can access my account

  Scenario: Successful login
    Given I am on the login page
    When I enter valid credentials
    And I click the login button
    Then I should be redirected to the dashboard
    And I should see a welcome message
```

## 📄 License

MIT

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
