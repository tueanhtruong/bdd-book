'use client';

import { Box, Button, Flex, Input, Stack, Text } from '@chakra-ui/react';
import dynamic from 'next/dynamic';
import React, { useEffect, useRef } from 'react';
import { FiCopy, FiFile, FiFolder, FiSave, FiX } from 'react-icons/fi';
import { useBDDBook } from './context';

// Dynamically import BDD Editor to avoid SSR issues with Monaco
const BDDEditor = dynamic(
  () => import('@bdd-book/bdd-editor').then((mod) => mod.BDDEditor),
  {
    ssr: false,
    loading: () => (
      <Box p={10} textAlign="center" bg="gray.50" borderRadius="lg">
        <Text fontSize="lg" color="gray.600">
          Loading BDD Book Editor...
        </Text>
      </Box>
    ),
  },
);

const theme = 'light'; // Fixed light theme

export const FileEditorSection: React.FC = () => {
  const {
    openFiles,
    activeFileId,
    setActiveFile,
    closeFile,
    updateFileContent,
    updateFileName,
    updateFileDescription,
    saveFileChanges,
    handleCopy,
  } = useBDDBook();

  const editorContainerRef = useRef<HTMLDivElement>(null);

  // Scroll the editor container into view when active file changes
  useEffect(() => {
    if (activeFileId && editorContainerRef.current) {
      editorContainerRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
      });
    }
  }, [activeFileId]);

  // Get the active file
  const activeFile = openFiles.find((f) => f.id === activeFileId) || null;

  if (!activeFile) {
    return (
      <Box
        borderWidth={1}
        borderRadius="lg"
        overflow="hidden"
        boxShadow="xl"
        bg="white"
        borderColor="gray.200"
      >
        <Box
          p={10}
          textAlign="center"
          bg="gray.50"
          borderRadius="lg"
          height="600px"
          display="flex"
          alignItems="center"
          justifyContent="center"
        >
          <Stack gap={3} alignItems="center">
            <Box fontSize="4xl" color="gray.400">
              <FiFolder />
            </Box>
            <Text fontSize="lg" color="gray.600">
              No file selected
            </Text>
            <Text fontSize="sm" color="gray.500">
              Select a test case from the Explorer to start editing
            </Text>
          </Stack>
        </Box>
      </Box>
    );
  }

  return (
    <Box
      ref={editorContainerRef}
      borderWidth={1}
      borderRadius="lg"
      overflow="hidden"
      boxShadow="xl"
      bg="white"
      borderColor="gray.200"
    >
      {/* Tab Bar - Show only if there are open files */}
      {openFiles.length > 0 && (
        <Flex
          bg="gray.100"
          borderBottomWidth={1}
          borderColor="gray.200"
          overflowX="auto"
          css={{
            '&::-webkit-scrollbar': {
              height: '6px',
            },
            '&::-webkit-scrollbar-track': {
              background: 'transparent',
            },
            '&::-webkit-scrollbar-thumb': {
              background: '#CBD5E0',
              borderRadius: '3px',
            },
          }}
        >
          {openFiles.map((file) => {
            const isActive = file.id === activeFileId;
            const hasUnsavedChanges = file.content !== file.originalContent;

            return (
              <Flex
                key={file.id}
                alignItems="center"
                gap={2}
                px={3}
                py={2}
                minWidth="150px"
                maxWidth="250px"
                bg={isActive ? 'white' : 'transparent'}
                borderRightWidth={1}
                borderColor="gray.200"
                cursor="pointer"
                _hover={{ bg: isActive ? 'white' : 'gray.50' }}
                transition="all 0.2s"
                onClick={() => setActiveFile(file.id)}
                position="relative"
              >
                <Box
                  fontSize="sm"
                  color={file.readonly ? 'yellow.600' : 'green.600'}
                  flexShrink={0}
                >
                  {file.readonly ? '🔒' : <FiFile />}
                </Box>
                <Text
                  fontSize="sm"
                  fontWeight={isActive ? 'semibold' : 'normal'}
                  color={isActive ? 'blue.700' : 'gray.700'}
                  truncate
                  flex={1}
                >
                  {file.name}
                  {!file.readonly && hasUnsavedChanges && (
                    <Text as="span" color="orange.500" ml={1}>
                      •
                    </Text>
                  )}
                </Text>
                <Box
                  as="button"
                  fontSize="md"
                  color="gray.500"
                  _hover={{ color: 'red.600', bg: 'red.50' }}
                  borderRadius="sm"
                  p={1}
                  onClick={(e) => {
                    e.stopPropagation();
                    closeFile(file.id, e);
                  }}
                  flexShrink={0}
                >
                  <FiX />
                </Box>
              </Flex>
            );
          })}
        </Flex>
      )}

      {/* File Header */}
      <Box bg="blue.50" p={4} borderBottomWidth={1} borderColor="gray.200">
        {/* Readonly Badge */}
        {activeFile.readonly && (
          <Box
            bg="yellow.100"
            borderColor="yellow.300"
            borderWidth={1}
            borderRadius="md"
            p={2}
            mb={3}
          >
            <Text fontSize="xs" fontWeight="medium" color="yellow.800">
              🔒 This is a template file and cannot be edited. Copy the content
              to create your own test case.
            </Text>
          </Box>
        )}

        <Flex alignItems="center" justifyContent="space-between" mb={3}>
          <Flex alignItems="center" gap={3} flex={1}>
            <Box fontSize="md" color="green.600">
              <FiFile />
            </Box>
            <Text fontSize="sm" color="blue.700">
              {activeFile.path}
            </Text>
            {activeFile.readonly && (
              <Text
                fontSize="xs"
                bg="yellow.200"
                color="yellow.900"
                px={2}
                py={1}
                borderRadius="md"
                fontWeight="semibold"
              >
                READ-ONLY
              </Text>
            )}
          </Flex>
          <Flex gap={2}>
            {!activeFile.readonly && (
              <Button
                onClick={() => saveFileChanges(activeFile.id)}
                colorPalette="green"
                size="xs"
                variant="solid"
                disabled={activeFile.content === activeFile.originalContent}
              >
                <FiSave style={{ marginRight: '6px' }} />
                Save
              </Button>
            )}
            <Button
              onClick={() => handleCopy(activeFile.id)}
              colorPalette="blue"
              size="xs"
              variant="solid"
            >
              <FiCopy style={{ marginRight: '6px' }} />
              Copy
            </Button>
            <Button
              onClick={(e) => closeFile(activeFile.id, e)}
              colorPalette="red"
              size="xs"
              variant="ghost"
            >
              <FiX />
            </Button>
          </Flex>
        </Flex>

        {/* Editable File Name - Disabled for readonly files */}
        <Box mb={2}>
          <Text fontSize="xs" fontWeight="medium" color="blue.800" mb={1}>
            File Name
          </Text>
          <Input
            value={activeFile.name}
            onChange={(e) => updateFileName(activeFile.id, e.target.value)}
            size="xs"
            fontSize="sm"
            bg={activeFile.readonly ? 'gray.100' : 'white'}
            borderColor="blue.200"
            _hover={{
              borderColor: activeFile.readonly ? 'blue.200' : 'blue.300',
            }}
            _focus={{
              borderColor: 'blue.400',
              boxShadow: 'sm',
            }}
            disabled={activeFile.readonly}
            cursor={activeFile.readonly ? 'not-allowed' : 'text'}
          />
        </Box>

        {/* Editable Description - Disabled for readonly files */}
        <Box>
          <Text fontSize="xs" fontWeight="medium" color="blue.800" mb={1}>
            Description
          </Text>
          <Input
            value={activeFile.description || ''}
            onChange={(e) =>
              updateFileDescription(activeFile.id, e.target.value)
            }
            placeholder="Add a description..."
            size="xs"
            fontSize="sm"
            bg={activeFile.readonly ? 'gray.100' : 'white'}
            borderColor="blue.200"
            _hover={{
              borderColor: activeFile.readonly ? 'blue.200' : 'blue.300',
            }}
            _focus={{
              borderColor: 'blue.400',
              boxShadow: 'sm',
            }}
            disabled={activeFile.readonly}
            cursor={activeFile.readonly ? 'not-allowed' : 'text'}
          />
        </Box>
      </Box>

      {/* Editor */}
      <Box>
        <BDDEditor
          value={activeFile.content}
          onChange={(value: string | undefined) =>
            updateFileContent(activeFile.id, value || '')
          }
          height="540px"
          theme={theme}
          placeholder="Start writing your BDD test scenarios..."
          readOnly={activeFile.readonly}
        />
      </Box>
    </Box>
  );
};
