import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';
import { apiClient } from '../api/client';
import type { InsertTeam, Team } from '@shared/schema';

/**
 * Hook to fetch teams for a specific event
 */
export function useTeams(eventId: string) {
  return useQuery({
    queryKey: ['teams', eventId],
    queryFn: () => apiClient.getTeamsByEvent(eventId),
    enabled: !!eventId, // Only run query if eventId is provided
  });
}

/**
 * Hook to create a new team
 */
export function useCreateTeam() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: InsertTeam) => apiClient.createTeam(data),
    onSuccess: (newTeam) => {
      // Optimistically update the teams list
      queryClient.setQueryData<Team[]>(
        ['teams', newTeam.eventId],
        (old) => (old ? [...old, newTeam] : [newTeam])
      );
    },
  });
}

/**
 * Hook to update team score
 */
export function useUpdateTeamScore() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ teamId, score }: { teamId: string; score: number }) =>
      apiClient.updateTeamScore(teamId, score),
    onSuccess: (updatedTeam) => {
      // Optimistically update the team in the cache
      queryClient.setQueryData<Team[]>(
        ['teams', updatedTeam.eventId],
        (old) => {
          if (!old) return [updatedTeam];
          return old.map((team) =>
            team.id === updatedTeam.id ? updatedTeam : team
          );
        }
      );
    },
  });
}

/**
 * Hook to listen for real-time team updates via socket.io
 */
export function useTeamRealtime(eventId: string) {
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!eventId) return;

    // Initialize socket and join event room
    const socket = apiClient.initSocket();
    apiClient.joinEvent(eventId);

    // Listen for new team additions
    const handleTeamAdded = (team: Team) => {
      queryClient.setQueryData<Team[]>(['teams', eventId], (old) => {
        if (!old) return [team];
        // Check if team already exists to prevent duplicates
        const exists = old.some((t) => t.id === team.id);
        return exists ? old : [...old, team];
      });
    };

    // Listen for score updates
    const handleScoreUpdated = (team: Team) => {
      queryClient.setQueryData<Team[]>(['teams', eventId], (old) => {
        if (!old) return [team];
        return old.map((t) => (t.id === team.id ? team : t));
      });
    };

    socket.on('team-added', handleTeamAdded);
    socket.on('score-updated', handleScoreUpdated);

    // Cleanup on unmount
    return () => {
      socket.off('team-added', handleTeamAdded);
      socket.off('score-updated', handleScoreUpdated);
    };
  }, [eventId, queryClient]);
}
