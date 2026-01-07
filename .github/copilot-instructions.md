# Magenta Design System - AI Agent Instructions

This is the **Magenta Design System**, a React/TypeScript monorepo using pnpm workspaces and Turbo. You're working with a component library that uses **Panda CSS** for styling and follows a layered architecture pattern.

## Architecture Overview

### Monorepo Structure (pnpm + Turbo)

**Layered dependency hierarchy (no circular deps):**

- **Foundation**: `magenta-commons`, `browserslist-config`, `global-constants`
- **Style**: `css` (Panda CSS tokens, recipes, utilities)
- **Core Components**: `react`, `react-hooks`, `react-icons`
- **Specialized**: `react-dates`, `react-data-grid`, `react-text-editor`
- **Templates**: `react-templates`
- **Documentation**: `docs` (Storybook), `e2e-tests` (Playwright)

### Key Technical Details

- All packages use `@ocean-network-express` namespace
- Internal imports use `~/*` (src) and `~styled-system/*` path aliases (configured in tsconfig.json)
- Turbo manages build pipeline with dependency graph
- Each component package generates styled-system via Panda CSS

## Critical Workflows

### Development Commands

```bash
# Install and start all dev servers (includes Storybook on :6006)
pnpm install && pnpm dev

# Develop specific packages (automatically runs Panda CSS watch)
pnpm dev:react      # Core components + CSS + Storybook
pnpm dev:dates      # Date components + CSS + Storybook
pnpm dev:editor     # Text editor + Storybook

# Build all packages (respects Turbo dependency graph)
pnpm build          # All packages
pnpm build:packages # Exclude docs

# Testing (Vitest + React Testing Library + Playwright)
pnpm test           # Unit tests in all packages
pnpm exec playwright install  # First-time E2E setup

# Clean (CRITICAL: if styles don't update after changes)
pnpm clean && pnpm dev
```

### Turbo Pipeline Dependencies (turbo.json)

- `dev` → depends on `panda` (CSS generation must complete first)
- `build` → depends on `^build` (upstream packages) + `panda`
- `test` → depends on `^build` (needs compiled packages)
- **Implication**: Always run `pnpm dev` or `pnpm run panda` after modifying CSS tokens/recipes

### Panda CSS Workflow (Critical for Styling)

Each component package has `panda.config.ts`:

```typescript
import { magPandaPreset } from '@ocean-network-express/css';
export default defineConfig({
  prefix: 'mag',
  include: ['./src/**/*.{ts,tsx}'],
  outdir: './styled-system',
  presets: [magPandaPreset],
  // ...
});
```

**Wireit** (in package.json) runs parallel dev:css (panda --watch) + dev:js (tsup --watch) tasks.

## Component Development Patterns

### File Structure (Standard Pattern)

```
packages/react/src/components/ComponentName/
├── ComponentName.tsx         # Main component (uses genericForwardRef)
├── ComponentName.model.ts    # TypeScript interfaces
├── context.tsx               # React Context (if component needs provider)
├── hooks/                    # Custom hooks (optional)
├── index.ts                  # Exports
└── SubComponentName.tsx      # Subcomponents (e.g., Button/ButtonGroup)
```

### Import Conventions (Examples from Button.tsx)

```tsx
// External packages (commons, hooks)
import { genericForwardRef } from '@ocean-network-express/magenta-commons';
import { useIds } from '@ocean-network-express/magenta-react-hooks';

// Internal components/types (use ~ aliases)
import { ButtonProps } from '~/components';
import { useButtonContext } from '~/components/Button/context';

// Panda CSS styling (generated in styled-system)
import { cx } from '~styled-system/css';
import { button } from '~styled-system/recipes';
```

### Component Pattern (genericForwardRef + Panda CSS)

```tsx
const InnerButton = <E extends React.ElementType = 'button'>(
  { variant, size, className, disabled, ...props }: ButtonProps<E>,
  ref: React.ForwardedRef<E>,
) => {
  // Apply Panda CSS recipe with variants
  const buttonClass = button({ variant, size, disabled });

  return (
    <button
      className={cx(buttonClass.base, className)} // Merge recipe + custom classes
      ref={ref}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};

export const Button = genericForwardRef(InnerButton);
Button.displayName = 'Button';
```

### Styling Rules (Panda CSS Only - No Exceptions)

- **Always use design tokens** from `@ocean-network-express/css` (colors, spacing, typography)
- **Never hardcode** `color: 'red'`, `padding: '8px'`, etc.
- **Import recipes** for component styling: `import { button } from '~styled-system/recipes'`
- **Use cx() to merge classes**: `cx(recipe.base, className)`
- **Always forward** `className` and `style` props to allow customization
- **Do NOT use inline styles** except for dynamic/runtime values

## Testing Requirements (4-Part Structure)

### Test Location and Naming

- **Location**: `packages/*/src/__tests__/ComponentName.test.tsx`
- **Tools**: Vitest, React Testing Library, jest-axe
- **Setup**: `packages/react/vitest.setup.ts` (shared config)

### Test Structure (Mandatory 4 Describes)

```tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { axe } from 'jest-axe';
import { describe, it, expect, vi } from 'vitest';
import { Button } from '~/components/Button/Button';

describe('<Button />', () => {
  describe('UI', () => {
    it('renders with default props', () => {
      render(<Button>Click me</Button>);
      expect(screen.getByRole('button')).toBeInTheDocument();
    });
  });

  describe('Behavior', () => {
    it('calls onClick when clicked', () => {
      const handleClick = vi.fn();
      render(<Button onClick={handleClick}>Click</Button>);
      fireEvent.click(screen.getByRole('button'));
      expect(handleClick).toHaveBeenCalledTimes(1);
    });
  });

  describe('Logic', () => {
    it('applies disabled state correctly', () => {
      render(<Button disabled>Click</Button>);
      expect(screen.getByRole('button')).toBeDisabled();
    });
  });

  describe('accessibility', () => {
    it('should have no a11y violations', async () => {
      const { container } = render(<Button>Click</Button>);
      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });
  });
});
```

### Running Tests

```bash
pnpm test                                                 # All packages
pnpm --filter @ocean-network-express/magenta-react test  # Specific package
```

## Storybook Documentation

### Story Location Pattern

`packages/docs/stories/Components/ComponentName/ComponentName.stories.tsx`

### Story Structure (Args + ArgTypes Pattern)

```tsx
import { Button } from '@ocean-network-express/magenta-react';
import { StoryObj } from '@storybook/react';

export default {
  title: 'Components/Button',
  component: Button,
  render: (args) => <Button {...args}>Click me</Button>,

  // Default args for all stories (enables Playground controls)
  args: {
    size: 'lg',
    variant: 'solid',
    disabled: false,
    fullWidth: false,
  },

  // ArgTypes enable UI controls and documentation
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'The size of the component',
      table: {
        type: { summary: 'sm | md | lg' },
        defaultValue: { summary: 'lg' },
      },
    },
    disabled: {
      description: 'If `true`, the component is disabled',
      table: {
        type: { summary: 'bool' },
        defaultValue: { summary: 'false' },
      },
    },
  },
};

// Playground inherits default args (editable in Storybook UI)
export const Playground = {};

// Import stories from separate files for organization
export { Basic, WithIcons, Loading } from './Basic';
export { Sizes } from './Sizes';
```

### Story Organization Best Practice

- Main `.stories.tsx` defines metadata and imports named exports
- Individual story files (Basic.tsx, Sizes.tsx) contain specific examples
- Enables modular story development and reuse

## Accessibility Requirements (WCAG 2.1 AA - Mandatory)

### Core Principles

- **Semantic HTML first**: Use `<button>`, `<input>`, `<label>`, `<nav>` over divs
- **Keyboard navigation**: Support Tab, Enter, Space, Arrow keys as appropriate
- **ARIA only when needed**: Add aria-\* attributes only when semantic HTML insufficient
- **Labels required**: Every form control needs `<label htmlFor>` or `aria-label`
- **Visible focus indicators**: All interactive elements must show focus state

### Testing with jest-axe (Required for All Components)

```tsx
import { axe } from 'jest-axe';

describe('accessibility', () => {
  it('should have no a11y violations', async () => {
    const { container } = render(<Component label="Label" helperText="Help text" />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
```

### Color and Contrast

- Only use colors/tokens from design system (ensures sufficient contrast)
- Never use color alone to convey information (pair with text/icons)

### Documentation

- Document a11y features in component's Storybook stories
- Provide keyboard navigation examples

## Release Process (Changesets)

When making changes to published packages:

```bash
pnpm changeset  # Prompts for version bump type (major/minor/patch)
# Creates files in .changeset/ directory
# Changesets automate versioning during release PRs
```

## Reality Filter & AI Guidelines

### Verification Standards

- **Never present inferred content as fact**
- Label unverified claims: `[Inference]`, `[Speculation]`, `[Unverified]`
- If you cannot verify something, explicitly state:
  - "I cannot verify this."
  - "I do not have access to that information."
- **Ask for clarification** instead of guessing or filling gaps
- Don't paraphrase user input unless requested

### Component Development Approach

1. **Check for existing components** in `packages/*/src/components` before creating new ones
2. **Think step by step** and outline reasoning for component design
3. When creating components, specify:
   - Component name and purpose
   - Desired props and TypeScript types
   - Styling approach (always Panda CSS from `packages/css`)
   - Accessibility requirements

### Prohibited Claims (Label if Used)

- "Prevent", "Guarantee", "Will never", "Fixes", "Eliminates", "Ensures that"
- For LLM behavior claims, include `[Inference]` with note about observed patterns

## Quick Reference

### Essential Files

- `turbo.json` - Build pipeline configuration
- `pnpm-workspace.yaml` - Monorepo package definitions
- `packages/css/src/` - Design tokens, recipes, utilities (Panda CSS)
- `packages/react/src/components/` - Core component library
- `developer-notes/` - Comprehensive documentation:
  - `ARCHITECT.md` - Detailed architecture
  - `GUIDELINE.md` - Component development guide
  - `CONTRIBUTING.md` - Setup and workflow
  - `CODEQUALITY.md` - Quality standards

### Common Issues

- **Styles not updating**: Run `pnpm clean && pnpm dev`
- **Import errors**: Check `~/*` path aliases in tsconfig.json
- **Build failures**: Verify Turbo dependency graph (upstream packages built first)
- **Test failures**: Ensure `pnpm build` completes before running tests

---

**For comprehensive details**, refer to `developer-notes/GUIDELINE.md` (417 lines) which contains:

- Detailed component file structure patterns
- Complete testing guidelines with examples
- Storybook documentation standards
- Full accessibility requirements
- Writing style and tone guidelines

**For how to write stories in Storybook, see `developer-notes/STORYBOOK_GUIDELINES.md`.**
**For tone guidelines, see `developer-notes/TONE_GUIDELINES.md`.**
**For writing style guidelines, see `developer-notes/WRITING_STYLE.md`.**
**For architecture details, see `developer-notes/ARCHITECT.md`.**
