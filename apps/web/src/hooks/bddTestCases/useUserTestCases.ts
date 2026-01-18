import { BddTestCaseType, getUserTestCases } from '@/services';
import { useQuery, UseQueryOptions } from '@tanstack/react-query';

export const useUserTestCases = (
  userId: string | undefined,
  options?: Omit<
    UseQueryOptions<BddTestCaseType[], Error>,
    'queryKey' | 'queryFn'
  >,
) => {
  const { data, error, isLoading, refetch, isRefetching } = useQuery<
    BddTestCaseType[],
    Error
  >({
    queryKey: ['userTestCases', userId],
    queryFn: async () => {
      if (!userId) return [];
      return await getUserTestCases(userId);
    },
    enabled: !!userId,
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
