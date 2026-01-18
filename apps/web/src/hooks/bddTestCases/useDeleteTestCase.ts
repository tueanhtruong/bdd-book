import { deleteTestCase as deleteTestCaseService } from '@/services';
import { useMutation, UseMutationOptions } from '@tanstack/react-query';

export const useDeleteTestCase = (
  options?: UseMutationOptions<boolean, Error, string>,
) => {
  const { data, mutate, mutateAsync, error, reset, isPending } = useMutation<
    boolean,
    Error,
    string
  >({
    mutationFn: async (id: string) => {
      const result = await deleteTestCaseService(id);
      if (!result) {
        throw new Error('Failed to delete test case');
      }
      return result;
    },
    ...options,
  });

  return {
    data,
    delete: mutate,
    deleteAsync: mutateAsync,
    isPending,
    error,
    reset,
  };
};
