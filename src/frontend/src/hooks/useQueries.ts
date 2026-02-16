import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';

// This file is reserved for React Query hooks that interact with the backend.
// Since the numerology calculations are performed entirely on the frontend,
// no backend queries are needed for the core functionality.

export function useBackendExample() {
  const { actor, isFetching } = useActor();

  return useQuery({
    queryKey: ['example'],
    queryFn: async () => {
      if (!actor) return null;
      // Example: return actor.someMethod();
      return null;
    },
    enabled: !!actor && !isFetching,
  });
}
