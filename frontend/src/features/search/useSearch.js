// hooks/useSearch.js
import { useState, useCallback } from 'react';
import SearchApi from './searchApi.js';

export const useSearch = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [results, setResults] = useState(null);

  const executeSearch = useCallback(async (payload) => {
    setIsLoading(true);
    setError(null);
    const controller = new AbortController();

    try {
      const data = await SearchApi(payload, { signal: controller.signal });
      setResults(data.resources);
      return data;
    } catch (err) {
      if (err.name !== 'AbortError') {
        setError(err.message || 'An error occurred during search.');
      }
    } finally {
      setIsLoading(false);
    }

    return () => controller.abort();
  }, []);

  return { executeSearch, isLoading, error, results };
};
