import { QueryClient } from '@tanstack/react-query';
import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Configure React Query client with default options
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Keep data fresh for 5 minutes
      staleTime: 5 * 60 * 1000,
      // Cache data for 10 minutes
      gcTime: 10 * 60 * 1000,
      // Retry failed requests 2 times
      retry: 2,
      // Don't refetch on window focus in mobile
      refetchOnWindowFocus: false,
      // Refetch on reconnect to ensure data is up-to-date
      refetchOnReconnect: true,
    },
    mutations: {
      retry: 1,
    },
  },
});

/**
 * Configure AsyncStorage persister for offline support
 */
export const asyncStoragePersister = {
  persistClient: async (client: any) => {
    try {
      await AsyncStorage.setItem(
        'GOLF_LEADERBOARD_QUERY_CACHE',
        JSON.stringify(client)
      );
    } catch (error) {
      console.error('Failed to persist query cache:', error);
    }
  },
  restoreClient: async () => {
    try {
      const cached = await AsyncStorage.getItem('GOLF_LEADERBOARD_QUERY_CACHE');
      return cached ? JSON.parse(cached) : undefined;
    } catch (error) {
      console.error('Failed to restore query cache:', error);
      return undefined;
    }
  },
  removeClient: async () => {
    try {
      await AsyncStorage.removeItem('GOLF_LEADERBOARD_QUERY_CACHE');
    } catch (error) {
      console.error('Failed to remove query cache:', error);
    }
  },
};
