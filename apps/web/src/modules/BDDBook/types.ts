export type TreeNode = {
  id: string;
  name: string;
  type: 'folder' | 'file';
  content?: string;
  description?: string;
  children?: TreeNode[];
  isExpanded?: boolean;
  readonly?: boolean;
};

export type OpenFile = {
  id: string;
  name: string;
  path: string;
  content: string;
  originalContent: string;
  description?: string;
  readonly?: boolean;
};

export type NewItemInput = {
  parentId: string;
  type: 'file' | 'folder';
} | null;
