'use client';

import {
  Box,
  Button,
  Flex,
  Heading,
  Input,
  MenuContent,
  MenuItem,
  MenuPositioner,
  MenuRoot,
  MenuTrigger,
  Portal,
  Stack,
  Text,
} from '@chakra-ui/react';
import React, { useState } from 'react';
import {
  FiChevronDown,
  FiChevronRight,
  FiFile,
  FiFilePlus,
  FiFolder,
  FiFolderPlus,
  FiMoreVertical,
  FiSearch,
  FiTrash2,
  FiX,
} from 'react-icons/fi';
import { ConfirmDialog } from './ConfirmDialog';
import { useBDDBook } from './context';
import { TreeNode } from './types';

// Helper function to highlight matching text
const highlightText = (text: string, searchTerm: string) => {
  if (!searchTerm.trim()) return text;

  const parts = text.split(new RegExp(`(${searchTerm})`, 'gi'));
  return (
    <>
      {parts.map((part, index) =>
        part.toLowerCase() === searchTerm.toLowerCase() ? (
          <Text
            as="span"
            key={index}
            bg="yellow.200"
            color="gray.900"
            fontWeight="bold"
          >
            {part}
          </Text>
        ) : (
          <Text as="span" key={index}>
            {part}
          </Text>
        ),
      )}
    </>
  );
};

// Tree Node Component
interface TreeNodeItemProps {
  node: TreeNode;
  level?: number;
  path?: string[];
  searchTerm: string;
  activeFileId: string | null;
  showNewItemInput: { parentId: string; type: 'file' | 'folder' } | null;
  newItemName: string;
  setNewItemName: (name: string) => void;
  toggleFolder: (nodeId: string) => void;
  selectFile: (node: TreeNode, path?: string[]) => void;
  addNewItem: (parentId: string, type: 'file' | 'folder') => void;
  createNewItem: () => void;
  cancelNewItem: () => void;
  deleteNode: (nodeId: string) => void;
  onRequestDelete: (
    nodeId: string,
    nodeName: string,
    nodeType: 'file' | 'folder',
  ) => void;
}

const TreeNodeItem: React.FC<TreeNodeItemProps> = ({
  node,
  level = 0,
  path = [],
  searchTerm,
  activeFileId,
  showNewItemInput,
  newItemName,
  setNewItemName,
  toggleFolder,
  selectFile,
  addNewItem,
  createNewItem,
  cancelNewItem,
  deleteNode,
  onRequestDelete,
}) => {
  const isSelected = node.type === 'file' && activeFileId === node.id;
  const paddingLeft = level * 16 + 8;
  const currentPath = [...path, node.name];

  if (node.type === 'folder') {
    return (
      <Box key={node.id}>
        <Flex
          cursor="pointer"
          bg={isSelected ? 'blue.100' : 'transparent'}
          _hover={{ bg: 'gray.100' }}
          alignItems="center"
          gap={2}
          borderRadius="md"
          transition="all 0.2s"
          justifyContent="space-between"
        >
          <Flex
            p={2}
            pl={`${paddingLeft}px`}
            alignItems="center"
            gap={2}
            flex={1}
            onClick={() => toggleFolder(node.id)}
          >
            <Box fontSize="sm">
              {node.isExpanded ? <FiChevronDown /> : <FiChevronRight />}
            </Box>
            <Box fontSize="md" color="blue.600">
              <FiFolder />
            </Box>
            <Text fontSize="sm" fontWeight="medium" color="gray.800">
              {highlightText(node.name, searchTerm)}
            </Text>
          </Flex>
          {!node.readonly && (
            <MenuRoot>
              <MenuTrigger asChild>
                <Box
                  as="button"
                  p={1}
                  borderRadius="sm"
                  _hover={{ bg: 'blue.100' }}
                  fontSize="lg"
                  color="gray.600"
                  onClick={(e) => e.stopPropagation()}
                >
                  <FiMoreVertical />
                </Box>
              </MenuTrigger>
              <Portal>
                <MenuPositioner>
                  <MenuContent>
                    <MenuItem
                      value="new-file"
                      onClick={(e: React.MouseEvent) => {
                        e.stopPropagation();
                        addNewItem(node.id, 'file');
                      }}
                    >
                      <Flex alignItems="center" gap={2}>
                        <FiFilePlus />
                        <Text>New File</Text>
                      </Flex>
                    </MenuItem>
                    <MenuItem
                      value="new-folder"
                      onClick={(e: React.MouseEvent) => {
                        e.stopPropagation();
                        addNewItem(node.id, 'folder');
                      }}
                    >
                      <Flex alignItems="center" gap={2}>
                        <FiFolderPlus />
                        <Text>New Folder</Text>
                      </Flex>
                    </MenuItem>
                    <MenuItem
                      value="delete"
                      onClick={(e: React.MouseEvent) => {
                        e.stopPropagation();
                        onRequestDelete(node.id, node.name, 'folder');
                      }}
                      color="red.600"
                      _hover={{ bg: 'red.50' }}
                    >
                      <Flex alignItems="center" gap={2}>
                        <FiTrash2 />
                        <Text>Delete</Text>
                      </Flex>
                    </MenuItem>
                  </MenuContent>
                </MenuPositioner>
              </Portal>
            </MenuRoot>
          )}
        </Flex>
        {node.isExpanded && (
          <Box>
            {/* Show new item input if creating under this folder */}
            {showNewItemInput?.parentId === node.id && (
              <Box pl={`${paddingLeft + 16}px`} py={1}>
                <Flex gap={2} alignItems="center">
                  <Box
                    fontSize="sm"
                    color={
                      showNewItemInput.type === 'folder'
                        ? 'blue.600'
                        : 'green.600'
                    }
                  >
                    {showNewItemInput.type === 'folder' ? (
                      <FiFolder />
                    ) : (
                      <FiFile />
                    )}
                  </Box>
                  <Input
                    size="xs"
                    placeholder={`New ${showNewItemInput.type} name`}
                    value={newItemName}
                    onChange={(e) => setNewItemName(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') createNewItem();
                      if (e.key === 'Escape') cancelNewItem();
                    }}
                    autoFocus
                    flex={1}
                  />
                  <Button
                    size="xs"
                    colorScheme="green"
                    onClick={createNewItem}
                    disabled={!newItemName.trim()}
                  >
                    ✓
                  </Button>
                  <Button size="xs" variant="ghost" onClick={cancelNewItem}>
                    ✕
                  </Button>
                </Flex>
              </Box>
            )}
            {node.children?.map((child) => (
              <TreeNodeItem
                key={child.id}
                node={child}
                level={level + 1}
                path={currentPath}
                searchTerm={searchTerm}
                activeFileId={activeFileId}
                showNewItemInput={showNewItemInput}
                newItemName={newItemName}
                setNewItemName={setNewItemName}
                toggleFolder={toggleFolder}
                selectFile={selectFile}
                addNewItem={addNewItem}
                createNewItem={createNewItem}
                cancelNewItem={cancelNewItem}
                deleteNode={deleteNode}
                onRequestDelete={onRequestDelete}
              />
            ))}
          </Box>
        )}
      </Box>
    );
  }

  return (
    <Flex
      key={node.id}
      cursor="pointer"
      bg={isSelected ? 'blue.100' : 'transparent'}
      _hover={{ bg: 'gray.100' }}
      alignItems="center"
      gap={2}
      borderRadius="md"
      transition="all 0.2s"
      justifyContent="space-between"
    >
      <Flex
        alignItems="center"
        gap={2}
        flex={1}
        p={2}
        pl={`${paddingLeft}px`}
        onClick={() => selectFile(node, path)}
      >
        <Box fontSize="md" color={node.readonly ? 'yellow.600' : 'green.600'}>
          {node.readonly ? '🔒' : <FiFile />}
        </Box>
        <Box flex={1}>
          <Flex alignItems="center" gap={2}>
            <Text
              fontSize="sm"
              color="gray.800"
              fontWeight={isSelected ? 'bold' : 'normal'}
            >
              {highlightText(node.name, searchTerm)}
            </Text>
            {node.readonly && (
              <Text
                fontSize="xs"
                bg="yellow.100"
                color="yellow.800"
                px={1.5}
                py={0.5}
                borderRadius="sm"
                fontWeight="semibold"
              >
                Template
              </Text>
            )}
          </Flex>
          {node.description && (
            <Text fontSize="xs" color="gray.500">
              {highlightText(node.description, searchTerm)}
            </Text>
          )}
        </Box>
      </Flex>
      {!node.readonly && (
        <MenuRoot>
          <MenuTrigger asChild>
            <Box
              as="button"
              p={1}
              borderRadius="sm"
              _hover={{ bg: 'blue.100' }}
              fontSize="lg"
              color="gray.600"
              onClick={(e) => e.stopPropagation()}
            >
              <FiMoreVertical />
            </Box>
          </MenuTrigger>
          <Portal>
            <MenuPositioner>
              <MenuContent>
                <MenuItem
                  value="delete"
                  onClick={(e: React.MouseEvent) => {
                    e.stopPropagation();
                    onRequestDelete(node.id, node.name, 'file');
                  }}
                  color="red.600"
                  _hover={{ bg: 'red.50' }}
                >
                  <Flex alignItems="center" gap={2}>
                    <FiTrash2 />
                    <Text>Delete</Text>
                  </Flex>
                </MenuItem>
              </MenuContent>
            </MenuPositioner>
          </Portal>
        </MenuRoot>
      )}
    </Flex>
  );
};

export const FileExplorer: React.FC = () => {
  const {
    searchTerm,
    setSearchTerm,
    treeData,
    openFiles,
    activeFileId,
    showNewItemInput,
    newItemName,
    setNewItemName,
    toggleFolder,
    selectFile,
    addNewItem,
    createNewItem,
    cancelNewItem,
    deleteNode,
    filterTree,
  } = useBDDBook();

  // Delete confirmation dialog state
  const [deleteDialogState, setDeleteDialogState] = useState<{
    isOpen: boolean;
    nodeId: string;
    nodeName: string;
    nodeType: 'file' | 'folder';
  }>({
    isOpen: false,
    nodeId: '',
    nodeName: '',
    nodeType: 'file',
  });

  const handleRequestDelete = (
    nodeId: string,
    nodeName: string,
    nodeType: 'file' | 'folder',
  ) => {
    setDeleteDialogState({
      isOpen: true,
      nodeId,
      nodeName,
      nodeType,
    });
  };

  const handleConfirmDelete = () => {
    deleteNode(deleteDialogState.nodeId);
  };

  const handleCloseDialog = () => {
    setDeleteDialogState({
      isOpen: false,
      nodeId: '',
      nodeName: '',
      nodeType: 'file',
    });
  };

  const filteredTreeData = searchTerm
    ? filterTree(treeData, searchTerm)
    : treeData;

  return (
    <Box
      width="350px"
      minWidth="350px"
      maxHeight="calc(100vh - 200px)"
      overflowY="auto"
      borderWidth={1}
      borderRadius="lg"
      bg="white"
      borderColor="gray.200"
      boxShadow="md"
      position="sticky"
      top="20px"
    >
      <Box p={4} borderBottomWidth={1} borderColor="gray.200" bg="gray.50">
        <Heading size="md" mb={3}>
          Explorer
        </Heading>
        {/* Search Box */}
        <Box position="relative">
          <Input
            placeholder="Search files and folders..."
            size="sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            pl={8}
            pr={searchTerm ? 8 : 3}
          />
          <Box
            position="absolute"
            left={2}
            top="50%"
            transform="translateY(-50%)"
            color="gray.400"
          >
            <FiSearch />
          </Box>
          {searchTerm && (
            <Box
              as="button"
              position="absolute"
              right={2}
              top="50%"
              transform="translateY(-50%)"
              color="gray.500"
              _hover={{ color: 'gray.700' }}
              cursor="pointer"
              onClick={() => setSearchTerm('')}
              p={1}
              borderRadius="sm"
            >
              <FiX />
            </Box>
          )}
        </Box>
        {searchTerm && (
          <Text fontSize="xs" color="gray.600" mt={2}>
            Searching for:{' '}
            <Text as="span" fontWeight="bold">
              {searchTerm}
            </Text>
          </Text>
        )}
      </Box>

      <Box p={3}>
        {/* Tree View */}
        {filteredTreeData.length > 0 ? (
          <Stack gap={0}>
            {filteredTreeData.map((node) => (
              <TreeNodeItem
                key={node.id}
                node={node}
                level={0}
                path={[]}
                searchTerm={searchTerm}
                activeFileId={activeFileId}
                showNewItemInput={showNewItemInput}
                newItemName={newItemName}
                setNewItemName={setNewItemName}
                toggleFolder={toggleFolder}
                selectFile={selectFile}
                addNewItem={addNewItem}
                createNewItem={createNewItem}
                cancelNewItem={cancelNewItem}
                deleteNode={deleteNode}
                onRequestDelete={handleRequestDelete}
              />
            ))}
          </Stack>
        ) : (
          <Box p={4} textAlign="center">
            <Text fontSize="sm" color="gray.500" mb={1}>
              {searchTerm ? 'No results found' : 'No files found'}
            </Text>
            {searchTerm && (
              <Text fontSize="xs" color="gray.400">
                Try a different search term
              </Text>
            )}
          </Box>
        )}
      </Box>

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={deleteDialogState.isOpen}
        onClose={handleCloseDialog}
        onConfirm={handleConfirmDelete}
        title={`Delete ${
          deleteDialogState.nodeType === 'folder' ? 'Folder' : 'File'
        }`}
        message={`Are you sure you want to delete "${
          deleteDialogState.nodeName
        }"?${
          deleteDialogState.nodeType === 'folder'
            ? ' This will also delete all files and folders inside it.'
            : ''
        }`}
        confirmText="Delete"
        cancelText="Cancel"
        confirmColorScheme="red"
      />
    </Box>
  );
};
