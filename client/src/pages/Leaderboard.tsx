import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import Header from "@/components/Header";
import LeaderboardTable from "@/components/LeaderboardTable";
import { getSocket, joinEvent } from "@/lib/socket";
import type { Event, Team } from "@shared/schema";

export default function Leaderboard() {
  const [updatedTeamIds, setUpdatedTeamIds] = useState<Set<string>>(new Set());

  const { data: event } = useQuery<Event>({
    queryKey: ["/api/events/active"],
  });

  const { data: teams = [], refetch } = useQuery<Team[]>({
    queryKey: ["/api/events", event?.id, "teams"],
    enabled: !!event?.id,
  });

  useEffect(() => {
    if (!event?.id) return;

    const socket = getSocket();
    joinEvent(event.id);

    socket.on("score-updated", (updatedTeam: Team) => {
      setUpdatedTeamIds((prev) => new Set(prev).add(updatedTeam.id));
      setTimeout(() => {
        setUpdatedTeamIds((prev) => {
          const next = new Set(prev);
          next.delete(updatedTeam.id);
          return next;
        });
      }, 3000);
      refetch();
    });

    socket.on("team-added", () => {
      refetch();
    });

    return () => {
      socket.off("score-updated");
      socket.off("team-added");
    };
  }, [event?.id, refetch]);

  const teamsWithUpdateFlag = teams.map((team) => ({
    id: team.id,
    name: team.name,
    score: team.currentScore,
    playerNames: team.playerNames || [],
    isUpdated: updatedTeamIds.has(team.id),
  }));

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="py-12 px-4">
        {event ? (
          <LeaderboardTable
            teams={teamsWithUpdateFlag}
            par={event.par}
            tournamentName={event.name}
            courseName={event.courseName}
            isLive={true}
          />
        ) : (
          <div className="max-w-4xl mx-auto text-center py-20">
            <h2 className="text-2xl font-serif font-bold mb-4">No Active Tournament</h2>
            <p className="text-muted-foreground">
              There are no active tournaments at the moment. Create one to get started!
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
