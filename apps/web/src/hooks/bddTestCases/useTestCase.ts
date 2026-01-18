import { BddTestCaseType, getTestCase } from '@/services';
import { useQuery, UseQueryOptions } from '@tanstack/react-query';

export const useTestCase = (
  id: string | undefined,
  options?: Omit<
    UseQueryOptions<BddTestCaseType | null, Error>,
    'queryKey' | 'queryFn'
  >,
) => {
  const { data, error, isLoading, refetch, isRefetching } = useQuery<
    BddTestCaseType | null,
    Error
  >({
    queryKey: ['testCase', id],
    queryFn: async () => {
      if (!id) return null;
      return await getTestCase(id);
    },
    enabled: !!id,
    ...options,
  });

  return {
    testCase: data,
    error,
    isLoading,
    refetch,
    isRefetching,
  };
};
