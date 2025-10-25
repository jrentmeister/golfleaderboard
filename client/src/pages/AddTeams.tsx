import { useLocation } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import Header from "@/components/Header";
import AddTeamsForm from "@/components/AddTeamsForm";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Event, Team } from "@shared/schema";

interface TeamEntry {
  name: string;
  playerNames: string[];
}

export default function AddTeams() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const { data: event } = useQuery<Event>({
    queryKey: ["/api/events/active"],
  });

  const addTeamsMutation = useMutation({
    mutationFn: async (teams: TeamEntry[]) => {
      if (!event?.id) throw new Error("No active event");
      
      const results = await Promise.all(
        teams.map((team) =>
          apiRequest<Team>("/api/teams", {
            method: "POST",
            body: JSON.stringify({
              eventId: event.id,
              name: team.name,
              playerNames: team.playerNames.filter((p) => p.trim()),
              currentScore: 0,
            }),
            headers: { "Content-Type": "application/json" },
          })
        )
      );
      return results;
    },
    onSuccess: (teams) => {
      queryClient.invalidateQueries({ queryKey: ["/api/events"] });
      toast({
        title: "Teams Added!",
        description: `Successfully registered ${teams.length} team${teams.length !== 1 ? "s" : ""}`,
      });
      setTimeout(() => {
        setLocation("/leaderboard");
      }, 1500);
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to add teams. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (teams: TeamEntry[]) => {
    addTeamsMutation.mutate(teams);
  };

  const handleCancel = () => {
    setLocation("/leaderboard");
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="py-12 px-4">
        {event ? (
          <AddTeamsForm onSubmit={handleSubmit} onCancel={handleCancel} />
        ) : (
          <div className="max-w-4xl mx-auto text-center py-20">
            <h2 className="text-2xl font-serif font-bold mb-4">No Active Tournament</h2>
            <p className="text-muted-foreground">
              Create a tournament first before adding teams.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
