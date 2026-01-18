/**
 * Example: Real-time Collaboration Component
 *
 * This component demonstrates how to use the useWatchTestCase hook
 * for real-time updates when multiple users are editing the same test case.
 */

import { useUpdateTestCase, useWatchTestCase } from '@/hooks';
import { Box, Button, Stack, Text, Textarea } from '@chakra-ui/react';
import { useEffect, useState } from 'react';

interface CollaborativeEditorProps {
  testCaseId: string;
  currentUserId: string;
}

export function CollaborativeEditor({
  testCaseId,
  currentUserId,
}: CollaborativeEditorProps) {
  const { testCase, isLoading } = useWatchTestCase(testCaseId);
  const { update, isPending } = useUpdateTestCase({
    onSuccess: () => {
      console.log('Test case updated!');
    },
  });

  const [localContent, setLocalContent] = useState('');
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  // Sync remote changes to local state
  useEffect(() => {
    if (testCase && !hasUnsavedChanges) {
      setLocalContent(testCase.content);
    }
  }, [testCase, hasUnsavedChanges]);

  const handleContentChange = (value: string) => {
    setLocalContent(value);
    setHasUnsavedChanges(true);
  };

  const handleSave = () => {
    update({
      id: testCaseId,
      updates: { content: localContent },
    });
    setHasUnsavedChanges(false);
  };

  if (isLoading) {
    return <Text>Loading...</Text>;
  }

  if (!testCase) {
    return <Text>Test case not found</Text>;
  }

  const isOwner = testCase.userId === currentUserId;

  return (
    <Stack gap={4}>
      <Box>
        <Text fontWeight="bold">{testCase.name}</Text>
        <Text fontSize="sm" color="gray.600">
          Last updated: {new Date(testCase.updatedAt).toLocaleString()}
        </Text>
        {!isOwner && (
          <Text fontSize="sm" color="orange.600">
            ⚠️ You are viewing someone else's test case
          </Text>
        )}
      </Box>

      <Textarea
        value={localContent}
        onChange={(e) => handleContentChange(e.target.value)}
        height="400px"
        fontFamily="monospace"
        readOnly={!isOwner}
      />

      {isOwner && (
        <Stack direction="row" gap={2}>
          <Button
            onClick={handleSave}
            colorScheme="blue"
            loading={isPending}
            disabled={!hasUnsavedChanges || isPending}
          >
            Save Changes
          </Button>
          {hasUnsavedChanges && (
            <Text fontSize="sm" color="orange.600" alignSelf="center">
              You have unsaved changes
            </Text>
          )}
        </Stack>
      )}
    </Stack>
  );
}
