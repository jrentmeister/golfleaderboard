import { Card } from "@/components/ui/card";
import TeamRow from "./TeamRow";
import LiveIndicator from "./LiveIndicator";

interface Team {
  id: string;
  name: string;
  score: number;
  playerNames?: string[];
  isUpdated?: boolean;
}

interface LeaderboardTableProps {
  teams: Team[];
  par: number;
  tournamentName?: string;
  courseName?: string;
  isLive?: boolean;
}

export default function LeaderboardTable({
  teams,
  par,
  tournamentName = "Championship Tournament",
  courseName = "",
  isLive = true,
}: LeaderboardTableProps) {
  const sortedTeams = [...teams].sort((a, b) => {
    // Teams with score 0 (not yet scored) go to the bottom
    if (a.score === 0 && b.score !== 0) return 1;
    if (a.score !== 0 && b.score === 0) return -1;
    
    // Both scored or both unscored - sort by score (lowest first)
    if (a.score !== b.score) {
      return a.score - b.score;
    }
    
    // Same score - sort by name
    return a.name.localeCompare(b.name);
  });

  return (
    <div className="w-full max-w-6xl mx-auto" data-testid="container-leaderboard">
      <Card className="overflow-hidden">
        <div className="bg-primary text-primary-foreground p-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-serif font-bold" data-testid="text-tournament-name">
                {tournamentName}
              </h1>
              {courseName && (
                <p className="text-primary-foreground/80 mt-1">{courseName}</p>
              )}
            </div>
            {isLive && <LiveIndicator />}
          </div>
        </div>

        <div className="divide-y divide-border">
          {sortedTeams.map((team, index) => (
            <TeamRow
              key={team.id}
              position={index + 1}
              teamName={team.name}
              score={team.score}
              par={par}
              playerNames={team.playerNames}
              isUpdated={team.isUpdated}
            />
          ))}
        </div>

        {teams.length === 0 && (
          <div className="p-12 text-center text-muted-foreground">
            <p className="text-lg">No teams have been added yet.</p>
            <p className="text-sm mt-2">Scores will appear here when teams start playing.</p>
          </div>
        )}
      </Card>
    </div>
  );
}
