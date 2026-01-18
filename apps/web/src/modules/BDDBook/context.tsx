'use client';

import { BddTestCaseType } from '@/services';
import React, {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from 'react';
import { useConfig } from '../Config';
import { useUser } from '../User';
import { useGetTreeData, useUpsertBddData } from './hook';
import { NewItemInput, OpenFile, TreeNode } from './types';

interface BDDBookContextValue {
  // State
  openFiles: OpenFile[];
  activeFileId: string | null;
  searchTerm: string;
  showNewItemInput: NewItemInput;
  newItemName: string;
  treeData: TreeNode[];

  // Actions
  setSearchTerm: (term: string) => void;
  setShowNewItemInput: (input: NewItemInput) => void;
  setNewItemName: (name: string) => void;
  toggleFolder: (nodeId: string) => void;
  selectFile: (node: TreeNode, path?: string[]) => void;
  setActiveFile: (fileId: string) => void;
  closeFile: (fileId: string, e?: React.MouseEvent) => void;
  updateFileContent: (fileId: string, content: string) => void;
  updateFileName: (fileId: string, newName: string) => void;
  updateFileDescription: (fileId: string, newDescription: string) => void;
  saveFileChanges: (fileId: string) => void;
  addNewItem: (parentId: string, type: 'file' | 'folder') => void;
  createNewItem: () => void;
  cancelNewItem: () => void;
  deleteNode: (nodeId: string) => void;
  filterTree: (nodes: TreeNode[], term: string) => TreeNode[];
  handleCopy: (fileId: string) => Promise<void>;
}

const BDDBookContext = createContext<BDDBookContextValue | undefined>(
  undefined,
);

export const useBDDBook = () => {
  const context = useContext(BDDBookContext);
  if (!context) {
    throw new Error('useBDDBook must be used within BDDBookProvider');
  }
  return context;
};

interface BDDBookProviderProps {
  children: ReactNode;
}

export const BDDBookProvider: React.FC<BDDBookProviderProps> = ({
  children,
}) => {
  const [openFiles, setOpenFiles] = useState<OpenFile[]>([]);
  const [activeFileId, setActiveFileId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [showNewItemInput, setShowNewItemInput] = useState<NewItemInput>(null);
  const [newItemName, setNewItemName] = useState<string>('');
  const { data: config } = useConfig();
  const { data: user } = useUser();
  const {
    data: treeData,
    refetch: refetchTreeData,
    isFetchedAfterMount: fetchedData,
  } = useGetTreeData({
    userId: user?.id,
    enabled: !!user?.id,
  });
  const { upsert: setTreeData } = useUpsertBddData({
    onSuccess: () => {
      refetchTreeData();
    },
  });

  useEffect(() => {
    if (!user) {
      return;
    }
    if (config?.defaultTemplate) {
      if (!fetchedData) {
        return;
      }
      if (!treeData || treeData.length === 0) {
        console.log('Initializing tree data with default template');
        setTreeData([config.defaultTemplate, user.id]);
      }
    }
  }, [treeData, user, config]);

  // Toggle folder expand/collapse
  const toggleFolder = (nodeId: string) => {
    const toggleNode = (
      nodes: (BddTestCaseType | TreeNode)[],
    ): (BddTestCaseType | TreeNode)[] => {
      return nodes.map((node) => {
        if (node.id === nodeId && node.type === 'folder') {
          return { ...node, isExpanded: !node.isExpanded };
        }
        if (node.children) {
          return { ...node, children: toggleNode(node.children) };
        }
        return node;
      });
    };
    setTreeData([toggleNode(treeData) as BddTestCaseType[], user!.id]);
  };

  // Select file and load content
  const selectFile = (node: TreeNode, path: string[] = []) => {
    if (node.type === 'file' && node.content) {
      const filePath = [...path, node.name].join(' / ');

      // Check if file is already open
      const existingFileIndex = openFiles.findIndex((f) => f.id === node.id);

      if (existingFileIndex !== -1) {
        // File is already open, just set it as active
        setActiveFileId(node.id);
      } else {
        // Open new file and make it active
        const newFile: OpenFile = {
          id: node.id,
          name: node.name,
          path: filePath,
          content: node.content,
          originalContent: node.content,
          description: node.description || '',
          readonly: node.readonly || false,
        };
        setOpenFiles([...openFiles, newFile]);
        setActiveFileId(node.id);
      }
    }
  };

  // Set active file
  const setActiveFile = (fileId: string) => {
    const fileExists = openFiles.find((f) => f.id === fileId);
    if (fileExists) {
      setActiveFileId(fileId);
    }
  };

  // Close a file tab
  const closeFile = (fileId: string, e?: React.MouseEvent) => {
    e?.stopPropagation();

    const fileIndex = openFiles.findIndex((f) => f.id === fileId);
    const newOpenFiles = openFiles.filter((f) => f.id !== fileId);
    setOpenFiles(newOpenFiles);

    // If closing the active file, switch to another file
    if (activeFileId === fileId) {
      if (newOpenFiles.length > 0) {
        // Switch to the previous file if available, otherwise the next one
        const newActiveIndex = fileIndex > 0 ? fileIndex - 1 : 0;
        setActiveFileId(newOpenFiles[newActiveIndex]?.id || null);
      } else {
        setActiveFileId(null);
      }
    }
  };

  // Update content of specific file
  const updateFileContent = (fileId: string, content: string) => {
    setOpenFiles(
      openFiles.map((file) =>
        file.id === fileId ? { ...file, content } : file,
      ),
    );
  };

  // Update file name
  const updateFileName = (fileId: string, newName: string) => {
    setOpenFiles(
      openFiles.map((file) =>
        file.id === fileId ? { ...file, name: newName } : file,
      ),
    );
  };

  // Update file description
  const updateFileDescription = (fileId: string, newDescription: string) => {
    setOpenFiles(
      openFiles.map((file) =>
        file.id === fileId ? { ...file, description: newDescription } : file,
      ),
    );
  };

  // Save file changes back to tree
  const saveFileChanges = (fileId: string) => {
    const file = openFiles.find((f) => f.id === fileId);
    if (!file) return;

    const updateNodeInTree = (nodes: TreeNode[]): TreeNode[] => {
      return nodes.map((node) => {
        if (node.id === fileId && node.type === 'file') {
          return {
            ...node,
            name: file.name,
            content: file.content,
            description: file.description,
          };
        }
        if (node.children) {
          return { ...node, children: updateNodeInTree(node.children) };
        }
        return node;
      });
    };

    setTreeData([updateNodeInTree(treeData) as BddTestCaseType[], user!.id]);

    // Update originalContent to mark as saved
    setOpenFiles(
      openFiles.map((f) =>
        f.id === fileId ? { ...f, originalContent: f.content } : f,
      ),
    );

    alert('File saved successfully!');
  };

  // Add new file or folder
  const addNewItem = (parentId: string, type: 'file' | 'folder') => {
    setShowNewItemInput({ parentId, type });
    setNewItemName('');
  };

  // Create new item
  const createNewItem = () => {
    if (!newItemName.trim() || !showNewItemInput) return;

    const newId = `${showNewItemInput.type}-${Date.now()}`;
    const newNode: TreeNode = {
      id: newId,
      name: newItemName.trim(),
      type: showNewItemInput.type,
      ...(showNewItemInput.type === 'folder' && {
        isExpanded: true,
        children: [],
      }),
      ...(showNewItemInput.type === 'file' && {
        content: `Feature: ${newItemName.trim()}\n\n  Scenario: \n    Given \n    When \n    Then `,
        description: 'Custom test case',
      }),
    };

    const addNodeToTree = (nodes: TreeNode[]): TreeNode[] => {
      return nodes.map((node) => {
        if (node.id === showNewItemInput.parentId && node.type === 'folder') {
          // Expand the parent folder and add the new item
          return {
            ...node,
            isExpanded: true,
            children: [...(node.children || []), newNode],
          };
        }
        if (node.children) {
          return { ...node, children: addNodeToTree(node.children) };
        }
        return node;
      });
    };

    setTreeData([addNodeToTree(treeData) as BddTestCaseType[], user!.id]);
    setShowNewItemInput(null);
    setNewItemName('');
  };

  // Cancel new item creation
  const cancelNewItem = () => {
    setShowNewItemInput(null);
    setNewItemName('');
  };

  // Delete file or folder
  const deleteNode = (nodeId: string) => {
    // Close the file tab if it's open
    const fileToDelete = openFiles.find((f) => f.id === nodeId);
    if (fileToDelete) {
      closeFile(nodeId);
    }

    const deleteFromTree = (nodes: TreeNode[]): TreeNode[] => {
      return nodes
        .filter((node) => node.id !== nodeId)
        .map((node) => {
          if (node.children) {
            return { ...node, children: deleteFromTree(node.children) };
          }
          return node;
        });
    };

    setTreeData([deleteFromTree(treeData) as BddTestCaseType[], user!.id]);
  };

  // Filter tree based on search
  const filterTree = (nodes: TreeNode[], term: string): TreeNode[] => {
    if (!term) return nodes;

    return nodes
      .map((node) => {
        const matchesName = node.name
          .toLowerCase()
          .includes(term.toLowerCase());

        if (node.type === 'file') {
          const matchesDesc = node.description
            ?.toLowerCase()
            .includes(term.toLowerCase());
          return matchesName || matchesDesc ? node : null;
        }

        // For folders, check if folder name matches OR any children match
        if (node.type === 'folder' && node.children) {
          const filteredChildren = filterTree(node.children, term);

          // Show folder if its name matches OR it has matching children
          if (matchesName) {
            // If folder name matches, show it with all its children (unfiltered)
            return { ...node, children: node.children, isExpanded: true };
          } else if (filteredChildren.length > 0) {
            // If folder name doesn't match but children do, show with filtered children
            return { ...node, children: filteredChildren, isExpanded: true };
          }
        }

        return null;
      })
      .filter((node): node is TreeNode => node !== null);
  };

  const handleCopy = async (fileId: string) => {
    const file = openFiles.find((f) => f.id === fileId);
    if (!file) return;

    try {
      await navigator.clipboard.writeText(file.content);
      alert('Content copied to clipboard!');
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const value: BDDBookContextValue = {
    openFiles,
    activeFileId,
    searchTerm,
    showNewItemInput,
    newItemName,
    treeData,
    setSearchTerm,
    setShowNewItemInput,
    setNewItemName,
    toggleFolder,
    selectFile,
    setActiveFile,
    closeFile,
    updateFileContent,
    updateFileName,
    updateFileDescription,
    saveFileChanges,
    addNewItem,
    createNewItem,
    cancelNewItem,
    deleteNode,
    filterTree,
    handleCopy,
  };

  return (
    <BDDBookContext.Provider value={value}>{children}</BDDBookContext.Provider>
  );
};
