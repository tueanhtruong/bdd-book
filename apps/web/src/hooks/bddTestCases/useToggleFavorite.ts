import { toggleFavorite as toggleFavoriteService } from '@/services';
import { useMutation, UseMutationOptions } from '@tanstack/react-query';

type ToggleFavoritePayload = {
  id: string;
  isFavorite: boolean;
};

export const useToggleFavorite = (
  options?: UseMutationOptions<boolean, Error, ToggleFavoritePayload>,
) => {
  const { data, mutate, mutateAsync, error, reset, isPending } = useMutation<
    boolean,
    Error,
    ToggleFavoritePayload
  >({
    mutationFn: async ({ id, isFavorite }: ToggleFavoritePayload) => {
      const result = await toggleFavoriteService(id, isFavorite);
      if (!result) {
        throw new Error('Failed to toggle favorite');
      }
      return result;
    },
    ...options,
  });

  return {
    data,
    toggle: mutate,
    toggleAsync: mutateAsync,
    isPending,
    error,
    reset,
  };
};
