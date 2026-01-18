import { BddTestCaseType, getTestCasesByCategory } from '@/services';
import { useQuery, UseQueryOptions } from '@tanstack/react-query';

export const useTestCasesByCategory = (
  userId: string | undefined,
  category: string | undefined,
  options?: Omit<
    UseQueryOptions<BddTestCaseType[], Error>,
    'queryKey' | 'queryFn'
  >,
) => {
  const { data, error, isLoading, refetch, isRefetching } = useQuery<
    BddTestCaseType[],
    Error
  >({
    queryKey: ['testCasesByCategory', userId, category],
    queryFn: async () => {
      if (!userId || !category) return [];
      return await getTestCasesByCategory(userId, category);
    },
    enabled: !!userId && !!category,
    staleTime: 30000, // 30 seconds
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
