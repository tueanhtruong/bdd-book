/**
 * Example: Test Case List Component
 *
 * This component demonstrates how to fetch and display a user's test cases
 * using the useUserTestCases hook.
 */

import { useDeleteTestCase, useUserTestCases } from '@/hooks';
import { Box, Button, Heading, Spinner, Stack, Text } from '@chakra-ui/react';
import { useQueryClient } from '@tanstack/react-query';
import { FiTrash2 } from 'react-icons/fi';

interface TestCaseListProps {
  userId: string;
  onSelectTestCase?: (content: string) => void;
}

export function TestCaseList({ userId, onSelectTestCase }: TestCaseListProps) {
  const queryClient = useQueryClient();
  const { testCases, isLoading } = useUserTestCases(userId);
  const { delete: deleteTestCase, isPending: isDeleting } = useDeleteTestCase({
    onSuccess: () => {
      // Invalidate queries to refetch the list
      queryClient.invalidateQueries({ queryKey: ['userTestCases', userId] });
    },
  });

  if (isLoading) {
    return (
      <Box p={4} textAlign="center">
        <Spinner size="lg" />
        <Text mt={2}>Loading test cases...</Text>
      </Box>
    );
  }

  if (testCases.length === 0) {
    return (
      <Box p={4} textAlign="center">
        <Text color="gray.500">No test cases yet. Create your first one!</Text>
      </Box>
    );
  }

  return (
    <Stack gap={3}>
      <Heading size="md">Your Test Cases ({testCases.length})</Heading>
      {testCases.map((testCase) => (
        <Box
          key={testCase.id}
          p={4}
          borderWidth={1}
          borderRadius="md"
          bg="white"
          _hover={{ bg: 'gray.50' }}
          cursor="pointer"
          onClick={() => onSelectTestCase?.(testCase.content)}
        >
          <Stack direction="row" justifyContent="space-between">
            <Box flex={1}>
              <Text fontWeight="bold">{testCase.name}</Text>
              {testCase.description && (
                <Text fontSize="sm" color="gray.600">
                  {testCase.description}
                </Text>
              )}
              <Text fontSize="xs" color="gray.500" mt={1}>
                Updated: {new Date(testCase.updatedAt).toLocaleDateString()}
              </Text>
              {testCase.category && (
                <Text fontSize="xs" color="blue.600" mt={1}>
                  {testCase.category}
                </Text>
              )}
            </Box>
            <Button
              size="sm"
              colorScheme="red"
              variant="ghost"
              onClick={(e) => {
                e.stopPropagation();
                if (
                  confirm('Are you sure you want to delete this test case?')
                ) {
                  deleteTestCase(testCase.id);
                }
              }}
              loading={isDeleting}
              disabled={isDeleting}
            >
              <FiTrash2 />
            </Button>
          </Stack>
        </Box>
      ))}
    </Stack>
  );
}
