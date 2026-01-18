import { BddTestCaseType, searchTestCases } from '@/services';
import { useQuery, UseQueryOptions } from '@tanstack/react-query';

export const useSearchTestCases = (
  userId: string | undefined,
  searchTerm: string,
  options?: Omit<
    UseQueryOptions<BddTestCaseType[], Error>,
    'queryKey' | 'queryFn'
  >,
) => {
  const { data, error, isLoading, refetch, isRefetching } = useQuery<
    BddTestCaseType[],
    Error
  >({
    queryKey: ['searchTestCases', userId, searchTerm],
    queryFn: async () => {
      if (!userId || !searchTerm.trim()) return [];
      return await searchTestCases(userId, searchTerm);
    },
    enabled: !!userId && !!searchTerm.trim(),
    staleTime: 10000, // 10 seconds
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
