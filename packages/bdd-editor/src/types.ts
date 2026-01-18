export interface BDDEditorProps {
  /**
   * The initial value of the editor
   */
  value?: string;

  /**
   * Callback fired when the editor content changes
   */
  onChange?: (value: string | undefined) => void;

  /**
   * Height of the editor
   * @default "500px"
   */
  height?: string | number;

  /**
   * Width of the editor
   * @default "100%"
   */
  width?: string | number;

  /**
   * Editor theme
   * @default "vs-dark"
   */
  theme?: 'vs-dark' | 'light' | 'vs';

  /**
   * Whether the editor is read-only
   * @default false
   */
  readOnly?: boolean;

  /**
   * Whether to show line numbers
   * @default true
   */
  lineNumbers?: 'on' | 'off' | 'relative' | 'interval';

  /**
   * Language for syntax highlighting
   * @default "gherkin"
   */
  language?: string;

  /**
   * Additional CSS class name
   */
  className?: string;

  /**
   * Placeholder text when editor is empty
   */
  placeholder?: string;
}

export interface BDDTemplate {
  name: string;
  description: string;
  content: string;
}
