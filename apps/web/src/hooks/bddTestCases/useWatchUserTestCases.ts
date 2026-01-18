import { BddTestCaseType, watchUserTestCases } from '@/services';
import { useEffect, useState } from 'react';

export const useWatchUserTestCases = (userId: string | undefined) => {
  const [testCases, setTestCases] = useState<BddTestCaseType[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!userId) {
      setIsLoading(false);
      setTestCases([]);
      return;
    }

    setIsLoading(true);
    setError(null);

    const unsubscribe = watchUserTestCases(userId, (data) => {
      setTestCases(data);
      setIsLoading(false);
    });

    return () => {
      unsubscribe();
    };
  }, [userId]);

  return {
    testCases,
    isLoading,
    error,
  };
};
