/**
 * useAsync — run an async loader on mount (and when deps change), exposing
 * { data, loading, error, refetch }. Used by screens to read live data with a
 * clean loading state. When Supabase isn't configured the loaders return mock
 * data, so this behaves identically offline.
 */
import { useCallback, useEffect, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';

export function useAsync<T>(
  loader: () => Promise<T>,
  deps: React.DependencyList = [],
  initial?: T,
) {
  const [data, setData] = useState<T | undefined>(initial);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const run = useCallback(async () => {
    setLoading(true);
    try {
      const result = await loader();
      setData(result);
      setError(null);
    } catch (e) {
      setError(e as Error);
    } finally {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  useEffect(() => {
    run();
  }, [run]);

  return { data, loading, error, refetch: run };
}

/** Like useAsync, but re-runs every time the screen regains focus. */
export function useFocusAsync<T>(loader: () => Promise<T>, initial?: T) {
  const [data, setData] = useState<T | undefined>(initial);
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      let active = true;
      setLoading(true);
      loader()
        .then(result => {
          if (active) setData(result);
        })
        .finally(() => {
          if (active) setLoading(false);
        });
      return () => {
        active = false;
      };
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []),
  );

  return { data, loading };
}
