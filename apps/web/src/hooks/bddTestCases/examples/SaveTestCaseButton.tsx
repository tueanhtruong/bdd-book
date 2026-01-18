/**
 * Example: Save Test Case Component
 *
 * This component demonstrates how to save the current BDD editor content
 * to Firebase using the useCreateTestCase hook.
 */

import { generateShortID, useCreateTestCase } from '@/hooks';
import { Button } from '@chakra-ui/react';

interface SaveTestCaseButtonProps {
  content: string;
  name: string;
  userId: string;
  category?: string;
  onSuccess?: () => void;
}

export function SaveTestCaseButton({
  content,
  name,
  userId,
  category,
  onSuccess,
}: SaveTestCaseButtonProps) {
  const { create, isPending } = useCreateTestCase({
    onSuccess: () => {
      console.log('Test case saved successfully!');
      onSuccess?.();
    },
    onError: (error) => {
      console.error('Failed to save test case:', error);
      alert('Failed to save test case');
    },
  });

  const handleSave = () => {
    if (!content.trim()) {
      alert('Content cannot be empty');
      return;
    }

    create({
      id: generateShortID(),
      name: name || 'Untitled Test Case',
      content: content,
      userId: userId,
      category: category || 'General',
      tags: [],
      isFavorite: false,
    });
  };

  return (
    <Button
      onClick={handleSave}
      colorScheme="blue"
      loading={isPending}
      disabled={isPending}
    >
      {isPending ? 'Saving...' : 'Save Test Case'}
    </Button>
  );
}
