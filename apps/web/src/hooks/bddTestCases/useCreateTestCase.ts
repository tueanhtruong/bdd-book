import {
  BddTestCaseType,
  createTestCase as createTestCaseService,
} from '@/services';
import { useMutation, UseMutationOptions } from '@tanstack/react-query';

type CreateTestCasePayload = Omit<BddTestCaseType, 'createdAt' | 'updatedAt'>;

export const useCreateTestCase = (
  options?: UseMutationOptions<boolean, Error, CreateTestCasePayload>,
) => {
  const { data, mutate, mutateAsync, error, reset, isPending } = useMutation<
    boolean,
    Error,
    CreateTestCasePayload
  >({
    mutationFn: async (testCase: CreateTestCasePayload) => {
      const result = await createTestCaseService(testCase);
      if (!result) {
        throw new Error('Failed to create test case');
      }
      return result;
    },
    ...options,
  });

  return {
    data,
    create: mutate,
    createAsync: mutateAsync,
    isPending,
    error,
    reset,
  };
};
