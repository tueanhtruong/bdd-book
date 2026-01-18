# @bdd-book/bdd-editor

A Monaco Editor-based BDD (Behavior-Driven Development) test case editor with Gherkin syntax support.

## Features

- 🎨 Syntax highlighting for Gherkin/BDD scenarios
- 💡 Auto-completion for BDD keywords (Feature, Scenario, Given, When, Then, etc.)
- 📝 Pre-built templates for common test scenarios
- 🌗 Dark and light theme support
- 🔧 Fully customizable with Monaco Editor options
- 📦 TypeScript support

## Installation

```bash
pnpm add @bdd-book/bdd-editor
```

## Usage

```tsx
import { BDDEditor, BDD_TEMPLATES } from '@bdd-book/bdd-editor';
import { useState } from 'react';

function App() {
  const [content, setContent] = useState(BDD_TEMPLATES[0].content);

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

| Prop          | Type                                        | Default              | Description                      |
| ------------- | ------------------------------------------- | -------------------- | -------------------------------- |
| `value`       | `string`                                    | `''`                 | Initial content of the editor    |
| `onChange`    | `(value: string \| undefined) => void`      | -                    | Callback when content changes    |
| `height`      | `string \| number`                          | `'500px'`            | Height of the editor             |
| `width`       | `string \| number`                          | `'100%'`             | Width of the editor              |
| `theme`       | `'vs-dark' \| 'light' \| 'vs'`              | `'vs-dark'`          | Editor theme                     |
| `readOnly`    | `boolean`                                   | `false`              | Whether editor is read-only      |
| `lineNumbers` | `'on' \| 'off' \| 'relative' \| 'interval'` | `'on'`               | Show line numbers                |
| `language`    | `string`                                    | `'gherkin'`          | Language for syntax highlighting |
| `className`   | `string`                                    | -                    | Additional CSS class             |
| `placeholder` | `string`                                    | `'Start writing...'` | Placeholder text                 |

## Templates

The package includes pre-built templates:

```tsx
import { BDD_TEMPLATES } from '@bdd-book/bdd-editor';

// Available templates:
// - Basic Feature
// - API Testing
// - E2E Testing
// - Blank
```

## License

MIT
