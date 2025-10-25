import { useQuery, useMutation } from "@tanstack/react-query";
import Header from "@/components/Header";
import ScoreEntryForm from "@/components/ScoreEntryForm";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Event, Team } from "@shared/schema";

export default function ScoreEntry() {
  const { toast } = useToast();

  const { data: event } = useQuery<Event>({
    queryKey: ["/api/events/active"],
  });

  const { data: teams = [] } = useQuery<Team[]>({
    queryKey: ["/api/events", event?.id, "teams"],
    enabled: !!event?.id,
  });

  const updateScoreMutation = useMutation({
    mutationFn: async ({ teamId, score }: { teamId: string; score: number }) => {
      return await apiRequest<Team>(`/api/teams/${teamId}/score`, {
        method: "PATCH",
        body: JSON.stringify({ score }),
        headers: { "Content-Type": "application/json" },
      });
    },
    onSuccess: (updatedTeam) => {
      queryClient.invalidateQueries({ queryKey: ["/api/events"] });
      toast({
        title: "Score Updated!",
        description: `${updatedTeam.name} score updated to ${updatedTeam.currentScore}`,
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update score. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleScoreUpdate = (teamId: string, newScore: number) => {
    updateScoreMutation.mutate({ teamId, score: newScore });
  };

  const teamsForForm = teams.map((team) => ({
    id: team.id,
    name: team.name,
    currentScore: team.currentScore,
  }));

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="py-12 px-4">
        {event ? (
          <ScoreEntryForm
            teams={teamsForForm}
            par={event.par}
            onSubmit={handleScoreUpdate}
          />
        ) : (
          <div className="max-w-4xl mx-auto text-center py-20">
            <h2 className="text-2xl font-serif font-bold mb-4">No Active Tournament</h2>
            <p className="text-muted-foreground">
              Create a tournament first to start updating scores.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
