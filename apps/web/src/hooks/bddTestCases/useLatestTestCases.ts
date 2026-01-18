import { BddTestCaseType, getLatestTestCases } from '@/services';
import { useQuery, UseQueryOptions } from '@tanstack/react-query';

export const useLatestTestCases = (
  limit: number = 10,
  options?: Omit<
    UseQueryOptions<BddTestCaseType[], Error>,
    'queryKey' | 'queryFn'
  >,
) => {
  const { data, error, isLoading, refetch, isRefetching } = useQuery<
    BddTestCaseType[],
    Error
  >({
    queryKey: ['latestTestCases', limit],
    queryFn: async () => {
      return await getLatestTestCases(limit);
    },
    staleTime: 60000, // 1 minute
    ...options,
  });

  return {
    testCases: data || [],
    error,
    isLoading,
    refetch,
    isRefetching,
  };
};
