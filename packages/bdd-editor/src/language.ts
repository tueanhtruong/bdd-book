import type { Monaco } from '@monaco-editor/react';

/**
 * Registers the Gherkin language for BDD scenarios
 */
export function registerGherkinLanguage(monaco: Monaco) {
  // Register the language
  monaco.languages.register({ id: 'gherkin' });

  // Define the tokens
  monaco.languages.setMonarchTokensProvider('gherkin', {
    keywords: [
      'Feature',
      'Background',
      'Scenario',
      'Scenario Outline',
      'Examples',
      'Given',
      'When',
      'Then',
      'And',
      'But',
      'Rule',
    ],

    tokenizer: {
      root: [
        // Keywords
        [
          /^\s*(Feature|Background|Scenario|Scenario Outline|Rule):/,
          'keyword.feature',
        ],
        [/^\s*(Given|When|Then|And|But)/, 'keyword.step'],
        [/^\s*Examples:/, 'keyword.examples'],

        // Tags
        [/@[^\s]+/, 'tag'],

        // Comments
        [/#.*$/, 'comment'],

        // Strings
        [/"([^"\\]|\\.)*$/, 'string.invalid'],
        [/'([^'\\]|\\.)*$/, 'string.invalid'],
        [/"/, 'string', '@string_double'],
        [/'/, 'string', '@string_single'],

        // Doc strings
        [/"""/, 'string.docstring', '@docstring'],

        // Table cells
        [/\|/, 'table.delimiter'],
      ],

      string_double: [
        [/[^\\"]+/, 'string'],
        [/\\./, 'string.escape'],
        [/"/, 'string', '@pop'],
      ],

      string_single: [
        [/[^\\']+/, 'string'],
        [/\\./, 'string.escape'],
        [/'/, 'string', '@pop'],
      ],

      docstring: [
        [/[^"]+/, 'string.docstring'],
        [/"""/, 'string.docstring', '@pop'],
        [/"/, 'string.docstring'],
      ],
    },
  });

  // Define the theme
  monaco.editor.defineTheme('gherkin-theme-dark', {
    base: 'vs-dark',
    inherit: true,
    rules: [
      { token: 'keyword.feature', foreground: '569CD6', fontStyle: 'bold' },
      { token: 'keyword.step', foreground: 'C586C0', fontStyle: 'bold' },
      { token: 'keyword.examples', foreground: '4EC9B0', fontStyle: 'bold' },
      { token: 'tag', foreground: 'CE9178' },
      { token: 'comment', foreground: '6A9955' },
      { token: 'string', foreground: 'CE9178' },
      { token: 'string.docstring', foreground: 'D7BA7D' },
      { token: 'table.delimiter', foreground: '808080' },
    ],
    colors: {},
  });

  monaco.editor.defineTheme('gherkin-theme-light', {
    base: 'vs',
    inherit: true,
    rules: [
      { token: 'keyword.feature', foreground: '0000FF', fontStyle: 'bold' },
      { token: 'keyword.step', foreground: 'AF00DB', fontStyle: 'bold' },
      { token: 'keyword.examples', foreground: '008080', fontStyle: 'bold' },
      { token: 'tag', foreground: 'A31515' },
      { token: 'comment', foreground: '008000' },
      { token: 'string', foreground: 'A31515' },
      { token: 'string.docstring', foreground: '795E26' },
      { token: 'table.delimiter', foreground: '808080' },
    ],
    colors: {},
  });

  // Configure language features
  monaco.languages.setLanguageConfiguration('gherkin', {
    comments: {
      lineComment: '#',
    },
    brackets: [
      ['{', '}'],
      ['[', ']'],
      ['(', ')'],
    ],
    autoClosingPairs: [
      { open: '"', close: '"' },
      { open: "'", close: "'" },
      { open: '"""', close: '"""' },
      { open: '{', close: '}' },
      { open: '[', close: ']' },
      { open: '(', close: ')' },
    ],
    surroundingPairs: [
      { open: '"', close: '"' },
      { open: "'", close: "'" },
      { open: '{', close: '}' },
      { open: '[', close: ']' },
      { open: '(', close: ')' },
    ],
  });

  // Register completion provider
  monaco.languages.registerCompletionItemProvider('gherkin', {
    provideCompletionItems: (model, position) => {
      const word = model.getWordUntilPosition(position);
      const range = {
        startLineNumber: position.lineNumber,
        endLineNumber: position.lineNumber,
        startColumn: word.startColumn,
        endColumn: word.endColumn,
      };

      const suggestions: any[] = [
        {
          label: 'Feature',
          kind: monaco.languages.CompletionItemKind.Keyword,
          insertText:
            'Feature: ${1:Feature Name}\n  ${2:Description}\n\n  Scenario: ${3:Scenario Name}\n    Given ${4}\n    When ${5}\n    Then ${6}',
          insertTextRules:
            monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
          documentation: 'Create a new feature',
          range,
        },
        {
          label: 'Scenario',
          kind: monaco.languages.CompletionItemKind.Keyword,
          insertText:
            'Scenario: ${1:Scenario Name}\n  Given ${2}\n  When ${3}\n  Then ${4}',
          insertTextRules:
            monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
          documentation: 'Create a new scenario',
          range,
        },
        {
          label: 'Given',
          kind: monaco.languages.CompletionItemKind.Keyword,
          insertText: 'Given ${1:precondition}',
          insertTextRules:
            monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
          documentation: 'Define a precondition',
          range,
        },
        {
          label: 'When',
          kind: monaco.languages.CompletionItemKind.Keyword,
          insertText: 'When ${1:action}',
          insertTextRules:
            monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
          documentation: 'Define an action',
          range,
        },
        {
          label: 'Then',
          kind: monaco.languages.CompletionItemKind.Keyword,
          insertText: 'Then ${1:expected result}',
          insertTextRules:
            monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
          documentation: 'Define an expected result',
          range,
        },
        {
          label: 'And',
          kind: monaco.languages.CompletionItemKind.Keyword,
          insertText: 'And ${1:additional step}',
          insertTextRules:
            monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
          documentation: 'Add another step',
          range,
        },
        {
          label: 'But',
          kind: monaco.languages.CompletionItemKind.Keyword,
          insertText: 'But ${1:exception}',
          insertTextRules:
            monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
          documentation: 'Add an exception step',
          range,
        },
        {
          label: 'Background',
          kind: monaco.languages.CompletionItemKind.Keyword,
          insertText: 'Background:\n  Given ${1:common precondition}',
          insertTextRules:
            monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
          documentation: 'Define background steps',
          range,
        },
        {
          label: 'Scenario Outline',
          kind: monaco.languages.CompletionItemKind.Keyword,
          insertText:
            'Scenario Outline: ${1:Scenario Name}\n  Given ${2}\n  When ${3}\n  Then ${4}\n\n  Examples:\n    | ${5:param} |\n    | ${6:value} |',
          insertTextRules:
            monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
          documentation: 'Create a scenario outline with examples',
          range,
        },
      ];

      return { suggestions };
    },
  });
}
