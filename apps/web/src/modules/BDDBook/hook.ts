import { BddTestCaseType, getUserTestCases, upsertTestCase } from '@/services';
import {
  useMutation,
  UseMutationOptions,
  useQuery,
  UseQueryOptions,
} from '@tanstack/react-query';

export const useGetTreeData = (
  options?: Partial<UseQueryOptions<unknown, Error, BddTestCaseType[]>> & {
    userId?: string;
  },
) => {
  const { data, error, refetch, isFetching, isFetchedAfterMount } = useQuery<
    unknown,
    Error,
    BddTestCaseType[]
  >({
    queryKey: ['bddTreeData'],
    queryFn: () => {
      return getUserTestCases(options?.userId!);
    },
    ...options,
  });
  return {
    data: data ?? [],
    isFetching,
    error,
    refetch,
    isFetchedAfterMount,
  };
};

export const useUpsertBddData = (
  options?: UseMutationOptions<boolean, Error, [BddTestCaseType[], string]>,
) => {
  const { data, mutate, error, reset, isPending } = useMutation<
    boolean,
    Error,
    [BddTestCaseType[], string]
  >({
    mutationFn: (payload) => {
      return upsertTestCase(...payload);
    },
    ...options,
  });
  return {
    data,
    upsert: mutate,
    isPending,
    error,
    reset,
  };
};
