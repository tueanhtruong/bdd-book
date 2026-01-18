# BDD Editor Package

A Monaco Editor-based BDD (Behavior-Driven Development) test case editor with Gherkin syntax support.

## Quick Start

### Install Package

This package is part of the monorepo. Install all dependencies:

```bash
pnpm install
```

### Development

```bash
# Start watch mode (from root)
pnpm dev

# Or from package directory
cd packages/bdd-editor
pnpm dev
```

### Build

```bash
# Build from root
pnpm build

# Or from package directory
cd packages/bdd-editor
pnpm build
```

## Usage in Next.js

```tsx
'use client';

import dynamic from 'next/dynamic';
import { useState } from 'react';

// Dynamic import to avoid SSR issues
const BDDEditor = dynamic(
  () => import('@bdd-book/bdd-editor').then((mod) => mod.BDDEditor),
  { ssr: false },
);

export default function MyPage() {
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

## Props

| Prop          | Type                                        | Default     | Description      |
| ------------- | ------------------------------------------- | ----------- | ---------------- |
| `value`       | `string`                                    | `''`        | Editor content   |
| `onChange`    | `(value?: string) => void`                  | -           | Change handler   |
| `height`      | `string \| number`                          | `'500px'`   | Editor height    |
| `width`       | `string \| number`                          | `'100%'`    | Editor width     |
| `theme`       | `'vs-dark' \| 'light' \| 'vs'`              | `'vs-dark'` | Editor theme     |
| `readOnly`    | `boolean`                                   | `false`     | Read-only mode   |
| `lineNumbers` | `'on' \| 'off' \| 'relative' \| 'interval'` | `'on'`      | Line numbers     |
| `language`    | `string`                                    | `'gherkin'` | Language mode    |
| `className`   | `string`                                    | -           | CSS class        |
| `placeholder` | `string`                                    | -           | Placeholder text |

## Features

### Syntax Highlighting

- Keywords: Feature, Scenario, Given, When, Then, And, But
- Tags: @smoke, @regression, etc.
- Comments: # comment
- Strings: "text" or 'text'
- Doc strings: """text"""
- Tables: | column | value |

### Auto-Completion

Type keywords to see suggestions:

- `Feature` - Creates a feature template
- `Scenario` - Creates a scenario template
- `Given`, `When`, `Then` - Step templates
- `Background` - Background section
- `Scenario Outline` - Parameterized scenario

### Templates

Import pre-built templates:

```tsx
import { BDD_TEMPLATES } from '@bdd-book/bdd-editor';

// Available templates:
BDD_TEMPLATES[0]; // Basic Feature
BDD_TEMPLATES[1]; // API Testing
BDD_TEMPLATES[2]; // E2E Testing
BDD_TEMPLATES[3]; // Blank
```

## Gherkin Syntax Reference

### Feature

```gherkin
Feature: Brief explanation
  A longer description
  that can span multiple lines
```

### Scenario

```gherkin
Scenario: Some description
  Given a precondition
  When an action is performed
  Then an outcome is expected
```

### Background

```gherkin
Background:
  Given a common precondition
  And another precondition
```

### Scenario Outline

```gherkin
Scenario Outline: Template scenario
  Given I have <count> items
  When I add <more> items
  Then I should have <total> items

  Examples:
    | count | more | total |
    | 2     | 3    | 5     |
    | 5     | 1    | 6     |
```

### Tags

```gherkin
@smoke @regression
Feature: Tagged feature

@wip
Scenario: Work in progress
```

### Doc Strings

```gherkin
Given the following JSON:
  """
  {
    "name": "John",
    "age": 30
  }
  """
```

## Advanced Usage

### Custom Configuration

```tsx
<BDDEditor
  value={content}
  onChange={setContent}
  height={800}
  theme="light"
  readOnly={false}
  lineNumbers="on"
  className="my-editor"
  placeholder="Write your test scenarios here..."
/>
```

### Accessing Editor Instance

```tsx
import { useRef, useEffect } from 'react';

function MyComponent() {
  const editorRef = useRef(null);

  // Note: Direct editor access requires custom implementation
  // The current BDDEditor doesn't expose the editor instance
  // This is a design decision to keep the API simple
}
```

## Theming

### Dark Theme

```tsx
<BDDEditor theme="vs-dark" />
```

### Light Theme

```tsx
<BDDEditor theme="light" />
```

### Custom Theme

The editor uses custom Gherkin themes:

- `gherkin-theme-dark` - Applied when theme="vs-dark"
- `gherkin-theme-light` - Applied when theme="light" or "vs"

## Development

### File Structure

```
src/
├── BDDEditor.tsx       # Main component
├── language.ts         # Gherkin language definition
├── templates.ts        # BDD templates
├── types.ts            # TypeScript interfaces
└── index.ts            # Exports
```

### Adding Templates

Edit `src/templates.ts`:

```typescript
export const BDD_TEMPLATES = [
  {
    name: 'My Template',
    description: 'Template description',
    content: `Feature: My Feature
  Scenario: My Scenario
    Given ...`,
  },
  // ... more templates
];
```

### Extending Language Support

Edit `src/language.ts` to modify:

- Token definitions
- Completion items
- Theme colors
- Language configuration

## Troubleshooting

### Monaco Editor Not Loading

Ensure dynamic import is used in Next.js:

```tsx
const BDDEditor = dynamic(
  () => import('@bdd-book/bdd-editor').then((mod) => mod.BDDEditor),
  { ssr: false },
);
```

### CSS Import Errors

Check `next.config.js` has webpack configuration:

```javascript
webpack: (config) => {
  config.module.rules.push({
    test: /\.css$/,
    include: /node_modules[\\/]monaco-editor/,
    use: ['style-loader', 'css-loader'],
  });
  return config;
};
```

### TypeScript Errors

Run build to generate type declarations:

```bash
pnpm build
```

## Contributing

### Development Workflow

1. Make changes in `src/`
2. Build: `pnpm build`
3. Test in web app: `pnpm dev`
4. Verify at http://localhost:3000/bdd-editor

### Testing Changes

```bash
# Watch mode
pnpm dev

# Single build
pnpm build

# Clean build
pnpm clean && pnpm build
```

## License

MIT
