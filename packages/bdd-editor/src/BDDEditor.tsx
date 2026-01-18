import Editor, { Monaco, OnMount } from '@monaco-editor/react';
import React, { useEffect, useRef, useState } from 'react';
import { registerGherkinLanguage } from './language';
import { BDDEditorProps } from './types';

let languageRegistered = false;

export const BDDEditor: React.FC<BDDEditorProps> = ({
  value = '',
  onChange,
  height = '500px',
  width = '100%',
  theme = 'vs-dark',
  readOnly = false,
  lineNumbers = 'on',
  language = 'gherkin',
  className,
  placeholder = 'Start writing your BDD test cases...',
}) => {
  const editorRef = useRef<any>(null);
  const monacoRef = useRef<Monaco | null>(null);
  const [isReady, setIsReady] = useState(false);

  const handleEditorDidMount: OnMount = (editor, monaco) => {
    editorRef.current = editor;
    monacoRef.current = monaco;
    setIsReady(true);

    // Register Gherkin language if not already registered
    if (!languageRegistered && language === 'gherkin') {
      registerGherkinLanguage(monaco);
      languageRegistered = true;
    }

    // Focus the editor
    editor.focus();
  };

  const handleEditorChange = (value: string | undefined) => {
    if (onChange) {
      onChange(value);
    }
  };

  useEffect(() => {
    if (monacoRef.current && editorRef.current && language === 'gherkin') {
      // Apply custom theme based on the current theme
      const customTheme =
        theme === 'vs-dark' ? 'gherkin-theme-dark' : 'gherkin-theme-light';

      monacoRef.current.editor.setTheme(customTheme);
    }
  }, [theme, language]);

  const editorOptions: any = {
    readOnly,
    lineNumbers,
    minimap: { enabled: false },
    scrollBeyondLastLine: true,
    fontSize: 16,
    wordWrap: 'on',
    automaticLayout: true,
    suggestOnTriggerCharacters: true,
    quickSuggestions: {
      other: true,
      comments: false,
      strings: false,
    },
    parameterHints: {
      enabled: true,
    },
    folding: true,
    renderLineHighlight: 'all',
    scrollbar: {
      verticalScrollbarSize: 10,
      horizontalScrollbarSize: 10,
    },
  };

  return (
    <div
      className={className}
      style={{ height, width, paddingBlock: 8, position: 'relative' }}
    >
      <Editor
        height="100%"
        width="100%"
        language={language}
        value={value}
        theme={theme}
        options={editorOptions}
        onChange={handleEditorChange}
        onMount={handleEditorDidMount}
      />
      {!value && placeholder && (
        <div
          style={{
            position: 'absolute',
            top: 6,
            left: 76,
            pointerEvents: 'none',
            color: '#858585',
            fontFamily: 'monospace',
            fontSize: 14,
            padding: '4px 0',
          }}
        >
          {placeholder}
        </div>
      )}
    </div>
  );
};

BDDEditor.displayName = 'BDDEditor';
