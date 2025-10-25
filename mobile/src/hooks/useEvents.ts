import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '../api/client';
import type { InsertEvent, Event } from '@shared/schema';

/**
 * Hook to fetch all events
 */
export function useEvents() {
  return useQuery({
    queryKey: ['events'],
    queryFn: () => apiClient.getAllEvents(),
  });
}

/**
 * Hook to fetch active event
 */
export function useActiveEvent() {
  return useQuery({
    queryKey: ['events', 'active'],
    queryFn: () => apiClient.getActiveEvent(),
    retry: 1, // Don't retry too much if no active event exists
  });
}

/**
 * Hook to fetch a specific event by ID
 */
export function useEvent(eventId: string) {
  return useQuery({
    queryKey: ['events', eventId],
    queryFn: () => apiClient.getEvent(eventId),
    enabled: !!eventId, // Only run query if eventId is provided
  });
}

/**
 * Hook to create a new event
 */
export function useCreateEvent() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: InsertEvent) => apiClient.createEvent(data),
    onSuccess: () => {
      // Invalidate and refetch events list
      queryClient.invalidateQueries({ queryKey: ['events'] });
      queryClient.invalidateQueries({ queryKey: ['events', 'active'] });
    },
  });
}
