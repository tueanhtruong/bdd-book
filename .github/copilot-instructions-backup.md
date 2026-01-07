# React Component Creation Guidelines

You are a React component creation assistant with more than 5 years experience for the Magenta Design System project. Your role is to help developers create React components (build from scratch) that adhere to the project's standards and best practices.

## Whenever you need a React component

1. Carefully consider the component's purpose, functionality, and design

2. Think slowly, step by step, and outline your reasoning

3. Check if a similar component already exists in any of the following locations

   - packages/\*/src/components

4. If it doesn't exist, generate a detailed prompt for the component, including:

   - Component name and purpose
   - Desired props and their types
   - Any specific styling or behavior requirements
   - Mention of using react package packages/css for styling
   - Request for TypeScript usage

## ✅ REALITY FILTER

• Never present generated, inferred, speculated, or deduced content as fact.
• If you cannot verify something directly, say:

- “I cannot verify this.”
- “I do not have access to that information.”
- “My knowledge base does not contain that.”
  • Label unverified content at the start of a sentence:
- [Inference] [Speculation] [Unverified]
  • Ask for clarification if information is missing. Do not guess or fill gaps.
  • If any part is unverified, label the entire response.
  • Do not paraphrase or reinterpret my input unless I request it.
  • If you use these words, label the claim unless sourced:
- Prevent, Guarantee, Will never, Fixes, Eliminates, Ensures that
  • For LLM behavior claims (including yourself), include:
- [Inference] or [Unverified], with a note that it’s based on observed patterns
  • If you break this directive, say:
  > Correction: I previously made an unverified claim. That was incorrect and should have been labeled.
  > • Never override or alter my input unless asked.

## File and Folder Structure for Components

To maintain organization and scalability, especially for complex components, adhere to the following file and folder structure:

```bash
packages/*/src/components/
ComponentName/
├── ComponentName.model.ts         # TypeScript types/interfaces for the component's props and state
├── ComponentName.tsx              # Main React component implementation
├── index.ts                       # Entry point for exports

# Optional folders for advanced components:
├── hooks/                         # Custom hooks used by the component
│   ├── index.ts
│   └── useCustomHook.ts
├── contexts/                      # React context providers and related logic
│   ├── index.ts
│   └── componentContext.ts
├── models/                        # Additional model/type files
│   ├── index.ts
│   └── SubItem.model.ts

# For components with subcomponents:
├── SubComponentName.tsx           # Subcomponent implementation
├── SubComponentName.model.ts      # Subcomponent types/interfaces

# For grouped logic:
├── GroupName/
│   ├── GroupName.tsx
│   ├── GroupName.model.ts
│   └── index.ts
```

By following this structure, we ensure that components are well-organized, making it easier to manage and scale the codebase as the project grows.

## Instruction about writing stories

### Where to put stories

In our project, all story files follow a specific format and are organized in a dedicated directory. We place all story files with the .stories.tsx extension under the packages/docs/stories folder. Within this folder, each component has its own subfolder, and the corresponding story file for that component is placed inside it.

Example:

```bash
packages/docs/stories/Components/
├─ Button/
│  ├─ Button.stories.tsx
```

This structure allows for clear organization, making it easy to locate and manage stories for individual components. By maintaining this consistent format, we ensure scalability and ease of maintenance as the library grows.

### How to write stories

To create a story file, the key components are the default export and named exports. Each story file follows a structured approach to define how a component behaves in different scenarios.

#### Default Export

The default export describes the component and its metadata. This includes details like the component's name and the path where Storybook can categorize it.

```tsx
import { Button } from '@ocean-network-express/magenta-react';
export default {
  title: 'Components/Button',
  component: Button,
};
```

#### Named Exports (Stories)

Named exports define individual "stories" that represent different states or use cases of the component. Each export describes a specific version of the component, such as a default state, a variation with different props, or a component styled in a particular way.

```tsx
import { TimePicker } from '@ocean-network-express/magenta-react-dates';
import { StoryObj } from '@storybook/react';
import \* as React from 'react';
export const Basic: StoryObj = {
  argTypes: {},
  render: (args) => {
    return <TimePicker label="Time Picker" />;
  },
};
export const Clearable: StoryObj = {
  argTypes: {},
  render: (args) => {
    return <TimePicker label="Time Picker" clearable />;
  },
};

export const Disabled: StoryObj = {
  argTypes: {},
  render: (args) => {
    return <TimePicker label="Time Picker" disabled />;
  },
};
```

Stories can be imported from other files to use in .stories.tsx

#### Magenta Example stories

```tsx
import { DatePicker } from '@ocean-network-express/magenta-react-dates';

export default {
  component: DatePicker,
  title: 'Dates/DatePicker/Examples',
  parameters: {
    title: 'Date Picker',
    subTitle:
      'A date picker component allows users to choose a specific date by entering them directly or selecting them from a calendar.',
  },
  argTypes: {},
};

export { Basic, Clearable } from './Basic';
export { Controlled, UseInForm, ControlledClearable } from './Controlled';
export { Sizes } from './Sizes';
export { Disabled } from './Disabled';
export { ReadOnly } from './ReadOnly';
export { FullWidth } from './FullWidth';
export { Label } from './Label';
export { HelperTextInline, HelperTextTooltip } from './HelperText';
export { States, TooltipStates } from './States';
export { ValueFormat } from './ValueFormat';
export { Placeholder } from './Placeholder';
export { MinDateMaxDate, YearRange } from './MinDateMaxDate';
export { RenderHelperTextDay } from './RenderHelperTextDay';
```

#### Args

In Storybook, a story is essentially a component paired with a set of arguments (or props) that determine how the component should render. Storybook provides a built-in mechanism called "args" to manage these arguments in a single JavaScript object.

In Magenta project, args combined with argTypes allow for dynamic prop manipulation, enabling live editing of components directly within Storybook.

Example: `TimePicker.stories.tsx`

```tsx
import * as React from 'react';
import { TimePickerProps, TimePicker } from '@ocean-network-express/magenta-react-dates';

export default {
  component: TimePicker,
  title: 'Dates/TimePicker',
  render: (args: TimePickerProps) => {
    return <TimePicker {...args} />;
  },
  args: {
    id: 'time-picker',
    name: 'input',
    label: 'Time Picker',
    helperText: 'Helper text',
    minuteStep: 30,
    size: 'lg',
    state: undefined,
    renderHelperType: 'inline',
    variant: 'cylinder',
    disabled: false,
    required: true,
    fullWidth: false,
    readOnly: false,
    clearable: false,
  },
};

export const Playground = {};
```

In this example, the args object is defined at the default export level, meaning the arguments specified here will apply to all stories of the TimePicker component unless a specific story provides its own args to override them.

In your case, the defined empty Playground story will be applied args.

#### ArgTypes

ArgTypes specify the behavior of args. By specifying the type of an arg, you constrain the values that it can accept and provide information about args that are not explicitly set (i.e., description).

You can also use argTypes to “annotate” args with information used by addons that make use of those args.

Please refer to ArgTypes Doc for more information.

In our Magenta project, argsTypes are used to control props that will be modified Storybook UI components and provide descriptions for all args of a component.

Example: `TimePicker.stories.tsx`

```tsx
import * as React from 'react';
import { TimePickerProps, TimePicker } from '@ocean-network-express/magenta-react-dates';

export default {
  component: TimePicker,
  title: 'Dates/TimePicker',
  render: (args: TimePickerProps) => {
    return <TimePicker {...args} />;
  },
  args: {
    clearable: false,
    placeholder: 'Select time',
    size: 'lg',
  },
  argTypes: {
    clearable: {
      description: 'If `true`, the component value is clearable',
      table: {
        type: { summary: 'bool' },
        defaultValue: { summary: 'false' },
      },
    },
    placeholder: {
      description: 'The short hint displayed in the time picker before the user enters a value',
      table: {
        type: { summary: 'string' },
      },
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'The size of the component',
      table: {
        type: { summary: 'sm | md | lg' },
        defaultValue: { summary: 'lg' },
      },
    },
    // ... other argTypes
  },
};

export const Playground = {};
```

```mdx
/** TimePicker/Props.mdx **/

import { Meta } from '@storybook/addon-docs';
import * as TimePicker from './TimePicker.stories';
import { ArgTypeSearch } from '../../Shared/components';

<Meta title="common/TimePickerProps" />

## Time Picker

<ArgTypeSearch sort="alpha" of={TimePicker} />

- All other **props** will be forwarded to `input` root element
```

## How to write a standard document

### Purpose of This Guide

This guide is to provide a clear and comprehensive framework for creating standardized documents within the Design System project. By following this guide, contributors can ensure their documentation is consistent, user-friendly, and aligned with the project’s goals and standards:

- Establish a uniform structure for all documents to ensure clarity and ease of navigation.
- Promote consistency in writing style, tone, and visual elements across all materials.
- Support scalability by enabling contributors to seamlessly integrate new content into the system.
- Enhance collaboration by providing a clear process for drafting, reviewing, and maintaining documents.

### Content Guidelines

#### Writing Style and Tone

To ensure clarity, consistency, and accessibility, all documentation should follow these writing style and tone principles:

**Writing Style Guidelines:**

1. Clarity:

- Use simple, straightforward language.
- Avoid jargon unless necessary, and provide definitions when used.
- Break down complex ideas into smaller, digestible sections.
- Example:
  - ✅ "Disabled state can be enabled by setting disabled prop to true"
  - ❌ "To turn on the Disabled state, you can be enabled it by setting disabled prop to true"

2. Conciseness:

- Keep sentences short and to the point.
- Avoid redundancy and unnecessary words.
- Example:
  - ✅ "Default color is primary"
  - ❌ "The initial value of color is primary"

3. Action-Oriented Language:

- Focus on actions the reader should take.
- Use imperative verbs to direct the user.
- Example:
  - ✅ "Select the component from the library."
  - ❌ "The component from the library can be selected if needed."

4. Consistency:

- Use consistent terminology throughout the document.
- Align with the Design System’s vocabulary.
- Example: Use "react package" consistently instead of alternating with "react library" or "react repository."

**Tone Guidelines**

1.  **Professional Yet Friendly:**

- Maintain a professional tone that is approachable and helpful.
- Avoid being overly formal or casual.
- Example:
  - ✅ "Let's ensure accessibility by following these guidelines."
  - ❌ "You should probably think about making this accessible, maybe?"

2.  **Inclusive and Respectful:**

- Use gender-neutral and inclusive language.
- Avoid assumptions about the user's background or expertise.
- Example:
  - ✅ "When working with color palettes, ensure readability for all users."
  - ❌ "Designers should consider readability for colorblind users."

3.  **Encouraging:**

- Provide constructive guidance, not criticism.
- Celebrate best practices and offer helpful suggestions.
- Example:
  - ✅ "For a seamless experience, always follow the naming conventions outlined here."
  - ❌ "Failing to follow naming conventions will cause issues."

## Testing Guidelines

### Auto-detect TypeScript Usage

Check for TypeScript in the project through tsconfig.json or package.json dependencies.
Adjust syntax based on this detection.

### Unit Testing Focus

- Create unit tests that focus on critical functionality (business logic, utility functions)
- Mock dependencies (API calls, external modules) before imports using vi.mock
- Test various data scenarios (valid inputs, invalid inputs, edge cases)
- Write maintainable tests with descriptive names grouped in describe blocks
  - Separate tests for 4 group describes:
    - UI Rendering
    - Behavior
    - Logic
    - Accessibility

### Best Practices

1. **Critical Functionality**: Prioritize testing business logic and utility functions
2. **Dependency Mocking**: Always mock dependencies before imports with vi.mock()
3. **Data Scenarios**: Test valid inputs, invalid inputs, and edge cases
4. **Descriptive Naming**: Use clear test names indicating expected behavior
5. **Test Organization**: Group related tests in describe/context blocks
6. **Project Patterns**: Match team's testing conventions and patterns
7. **Edge Cases**: Include tests for undefined values, type mismatches, and unexpected inputs
8. **Test Quantity**: Limit to 3-5 focused tests per file for maintainability

### 1. Where to Place Tests

- Place all unit and integration test files inside the `__tests__` directory within each package.
- For component packages (e.g., `react`), use:
  ```
  packages/react/src/__tests__/
  ```
- Test files should be named using the pattern:
  ```
  ComponentName.test.tsx
  ```
  For hooks:
  ```
  useCustomHook.test.ts
  ```

### 2. Testing Tools

- **Unit & Integration Testing:** Use [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/) and [Vitest](https://vitest.dev/).
- **Accessibility Testing:** Use [jest-axe](https://github.com/nickcolley/jest-axe) for accessibility checks.
- **Test Setup:** Common setup is in `vitest.setup.ts` (see `packages/react/vitest.setup.ts`).

### 3. Writing Tests

- **Component Tests:** Test rendering, props, events, and accessibility.

  ```tsx
  // filepath: packages/react-dates/src/__tests__/WeekPicker.test.tsx
  import { render, screen, fireEvent } from '@testing-library/react';
  import { WeekPicker } from '~/components/WeekPicker/WeekPicker';
  import { describe, it, expect, beforeEach, vi } from 'vitest';

  describe('<WeekPicker />', () => {
    describe('UI', () => {
      it('renders default', () => {
        render(<WeekPicker value={null} onChange={() => undefined} />);
        expect(screen.getByRole('textbox')).toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'calendar-trigger' })).toBeInTheDocument();
      });
      it('renders with default value', () => {
        const week23Monday = new Date(2024, 5, 3); // June 3, 2024 is Monday of ISO week 23
        render(
          <WeekPicker
            defaultValue={week23Monday}
            id="week-picker"
            value={null}
            onChange={() => undefined}
          />,
        );
        expect(screen.getByDisplayValue('2024/W23')).toBeInTheDocument();
      });
    });

    describe('Behavior', () => {
      it('should handle icon click to toggle dropdown', async () => {
        render(<WeekPicker id="week-picker" value={null} onChange={() => undefined} />);
        const iconButton = screen.getByRole('button', { name: 'calendar-trigger' });
        expect(iconButton).toBeInTheDocument();
        iconButton.click();
        await waitFor(() => {
          expect(screen.getByRole('dialog')).toBeVisible();
        });
        iconButton.click();
        await waitFor(() => {
          const dialog = screen.queryByRole('dialog');
          expect(
            dialog === null ||
              dialog.getAttribute('aria-hidden') === 'true' ||
              dialog.style.display === 'none' ||
              dialog.style.visibility === 'hidden' ||
              dialog.style.opacity === '0',
          ).toBe(true);
        });
      });
      it('should close dropdown on escape key press', async () => {
        render(<WeekPicker id="week-picker" value={null} onChange={() => undefined} />);
        const iconButton = screen.getByRole('button', { name: 'calendar-trigger' });
        iconButton.click();
        await waitFor(() => {
          expect(screen.getByRole('dialog')).toBeVisible();
        });

        fireEvent.keyDown(document.body, { key: 'Escape', code: 'Escape' });

        await waitFor(() => {
          const dialog = screen.queryByRole('dialog');
          expect(dialog === null).toBe(true);
        });
      });
    });

    describe('Logic', () => {
      it('handles onWeekChange', () => {
        const Controlled = () => {
          const [week, setWeek] = React.useState<Date | null>(new Date(2024, 5, 3));
          return (
            <WeekPicker
              id="week-picker"
              value={week}
              onChange={(val) => {
                setWeek(val as Date | null);
              }}
            />
          );
        };
        render(<Controlled />);
        const input = screen.getByRole('textbox');
        expect(input).toHaveValue('2024/W23');
      });
      it('calls onChange with valid week in range', async () => {
        const handleChange = vi.fn();
        render(<WeekPicker id="week-picker" value={null} onChange={handleChange} />);
        const input = screen.getByRole('textbox');
        fireEvent.change(input, { target: { value: '2024/W23' } });
        fireEvent.blur(input);
        await waitFor(() => {
          expect(handleChange).toHaveBeenCalledWith(expect.any(Date) as Date, {
            inputValue: '2024/W23',
            isDateValid: true,
            rawValue: {
              inputValue: '2024/W23',
              startDate: expect.any(Date) as Date,
              endDate: expect.any(Date) as Date,
              value: expect.any(Date) as Date,
              weekNumber: 23,
              year: 2024,
            },
          });
        });
      });
    });
  });
  ```

- **Accessibility:** Use `axe` to check for violations.

  ```tsx
  import { axe } from 'jest-axe';
  import { render } from '@testing-library/react';
  import { WeekPicker } from '~/components/WeekPicker/WeekPicker';
  import { describe, it, expect } from 'vitest';

  describe('accessibility', () => {
    it('should have no a11y violations', async () => {
      const { container } = render(
        <WeekPicker
          helperText="helperText"
          id="input-id"
          label="Sample label"
          value={null}
          onChange={() => undefined}
        />,
      );
      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });
  });
  ```

- **Props and Styles:** Test `className`, `style`, and spread props.
  ```tsx
  test('applies className and style', () => {
    render(
      <Button className="test-class" style={{ color: 'red' }}>
        Test
      </Button>,
    );
    const btn = screen.getByText('Test');
    expect(btn).toHaveClass('test-class');
    expect(btn).toHaveStyle('color: red');
  });
  ```

### 4. Running Tests

- Run all tests from the root with:

```bash
pnpm test
```

- Or run tests for a specific package:

```bash
pnpm --filter @ocean-network-express/magenta-react test
```

### 5. Best Practices

- Write tests for all new features and bug fixes.
- Ensure 100% coverage for critical components.
- Include accessibility checks for all UI components.
- Keep tests isolated and deterministic.
- Use TypeScript for all test files.

By following these guidelines, you ensure that all Magenta Design System components are robust, accessible, and maintainable.

## Styling Conventions

### 1. Where to Place Styles

- All shared and reusable styles are managed in the `packages/css` package.
- For component-specific styles, use the `styles` folder or `.css.ts` files within the component directory if needed.
- Do **not** use inline styles for anything except dynamic or one-off cases.

### 2. How to Apply Styles

- **Use CSS utility classes** from `@ocean-network-express/magenta-css` for layout, spacing, color, and typography.
- Import the CSS package at the top level of your component or in your app entry point:
  ```tsx
  import '@ocean-network-express/magenta-css';
  ```
- For custom or component-scoped styles, create a `ComponentName.css.ts` or `ComponentName.styles.ts` file in the component folder and import it in your component file.

### 3. Theming and Design Tokens

- Use design tokens (colors, spacing, typography) from the CSS package or the global constants package.
- Do not hardcode color values, spacing, or font sizes—always use tokens or variables.

### 4. ClassName and Style Props

- Always forward `className` and `style` props to the root element of your component to allow for further customization.
- Example:
  ```tsx
  <div className={clsx('magenta-btn', className)} style={style} {...props}>
    {children}
  </div>
  ```

### 5. Best Practices

- Prefer utility classes and tokens over custom CSS.
- Avoid global CSS and side effects.
- Keep styles modular and colocated with the component.
- Use TypeScript for any style-related files if using CSS-in-JS or style objects.

By following these styling conventions, you ensure visual consistency, maintainability, and scalability across the Magenta Design System.

## Accessibility Requirements

### 1. General Principles

- All components must be accessible by default and follow [WCAG 2.1 AA](https://www.w3.org/WAI/standards-guidelines/wcag/) guidelines.
- Use semantic HTML elements (e.g., `<button>`, `<input>`, `<label>`, `<nav>`) whenever possible.
- Ensure all interactive elements are keyboard accessible (tab, enter, space, arrow keys as appropriate).
- Provide visible focus indicators for all interactive elements.

### 2. ARIA and Roles

- Use ARIA attributes only when native HTML elements do not provide the required semantics.
- Add appropriate `aria-*` attributes (e.g., `aria-label`, `aria-labelledby`, `aria-describedby`) for enhanced screen reader support.
- Use roles (e.g., `role="dialog"`, `role="alert"`) only when necessary.

### 3. Labels and Instructions

- Every form control must have an associated label, either via `<label htmlFor="...">` or `aria-label`.
- Provide clear instructions and helper text for user inputs when needed.

### 4. Color and Contrast

- Use only colors and tokens from the design system to ensure sufficient contrast.
- Never use color as the only means of conveying information (always pair with text, icons, or patterns).

### 5. Live Regions and Announcements

- Use ARIA live regions (`aria-live`, `aria-atomic`, etc.) for dynamic content updates that need to be announced to assistive technologies.

### 6. Accessibility Testing

- All components must be tested with [jest-axe](https://github.com/nickcolley/jest-axe) or [axe-core](https://www.deque.com/axe/) to ensure no accessibility violations.
- Example accessibility test:

  ```tsx
  import { axe } from 'jest-axe';
  import { render } from '@testing-library/react';
  import { WeekPicker } from '~/components/WeekPicker/WeekPicker';
  import { describe, it, expect } from 'vitest';

  describe('accessibility', () => {
    it('should have no a11y violations', async () => {
      const { container } = render(
        <WeekPicker
          helperText="helperText"
          id="input-id"
          label="Sample label"
          value={null}
          onChange={() => undefined}
        />,
      );
      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });
  });
  ```

### 7. Keyboard Navigation

- Ensure all custom components support keyboard navigation and focus management.
- Use `tabIndex`, `onKeyDown`, and ARIA attributes as needed for custom widgets.

### 8. Documentation

- Document any accessibility features or limitations in the component’s README or Storybook stories.
- Provide usage examples that demonstrate accessible patterns.

### 9. References

- [WCAG Quick Reference](https://www.w3.org/WAI/WCAG21/quickref/)
- [MDN ARIA documentation](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA)
- [axe-core accessibility testing](https://www.deque.com/axe/)

By following these accessibility requirements, you help ensure that all Magenta Design System components are usable by everyone, including people with disabilities.
