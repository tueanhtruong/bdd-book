import {
  BddTestCaseType,
  updateTestCase as updateTestCaseService,
} from '@/services';
import { useMutation, UseMutationOptions } from '@tanstack/react-query';

type UpdateTestCasePayload = {
  id: string;
  updates: Partial<Omit<BddTestCaseType, 'id' | 'createdAt' | 'userId'>>;
};

export const useUpdateTestCase = (
  options?: UseMutationOptions<boolean, Error, UpdateTestCasePayload>,
) => {
  const { data, mutate, mutateAsync, error, reset, isPending } = useMutation<
    boolean,
    Error,
    UpdateTestCasePayload
  >({
    mutationFn: async ({ id, updates }: UpdateTestCasePayload) => {
      const result = await updateTestCaseService(id, updates);
      if (!result) {
        throw new Error('Failed to update test case');
      }
      return result;
    },
    ...options,
  });

  return {
    data,
    update: mutate,
    updateAsync: mutateAsync,
    isPending,
    error,
    reset,
  };
};
