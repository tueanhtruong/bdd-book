import { BddTestCaseType, watchTestCase } from '@/services';
import { useEffect, useState } from 'react';

export const useWatchTestCase = (id: string | undefined) => {
  const [testCase, setTestCase] = useState<BddTestCaseType | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!id) {
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError(null);

    const unsubscribe = watchTestCase(id, (data) => {
      setTestCase(data);
      setIsLoading(false);
    });

    return () => {
      unsubscribe();
    };
  }, [id]);

  return {
    testCase,
    isLoading,
    error,
  };
};
