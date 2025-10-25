import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Search, Plus } from "lucide-react";

interface Team {
  id: string;
  name: string;
  currentScore: number;
}

interface ScoreEntryFormProps {
  teams?: Team[];
  par?: number;
  onSubmit?: (teamId: string, newScore: number) => void;
}

export default function ScoreEntryForm({
  teams = [],
  par = 72,
  onSubmit,
}: ScoreEntryFormProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTeam, setSelectedTeam] = useState<Team | null>(null);
  const [scoreInput, setScoreInput] = useState("");

  const filteredTeams = teams.filter((team) =>
    team.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSubmitScore = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedTeam && scoreInput) {
      const newScore = parseInt(scoreInput);
      console.log(`Updated ${selectedTeam.name} score to ${newScore}`);
      onSubmit?.(selectedTeam.id, newScore);
      setScoreInput("");
      setSelectedTeam(null);
      setSearchQuery("");
    }
  };

  const scoreToPar = scoreInput
    ? parseInt(scoreInput) - par
    : selectedTeam
    ? selectedTeam.currentScore - par
    : 0;
  const scoreDisplay = scoreToPar === 0 ? "E" : scoreToPar > 0 ? `+${scoreToPar}` : `${scoreToPar}`;

  return (
    <Card className="w-full max-w-2xl mx-auto" data-testid="form-score-entry">
      <CardHeader>
        <CardTitle className="text-3xl font-serif">Update Team Score</CardTitle>
        <CardDescription>Search for a team and enter their current score</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmitScore} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="teamSearch">Search Team</Label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                id="teamSearch"
                placeholder="Type team name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
                data-testid="input-team-search"
              />
            </div>
          </div>

          {searchQuery && filteredTeams.length > 0 && !selectedTeam && (
            <Card className="border-muted">
              <CardContent className="p-0">
                <div className="max-h-48 overflow-y-auto">
                  {filteredTeams.map((team) => (
                    <button
                      key={team.id}
                      type="button"
                      onClick={() => {
                        setSelectedTeam(team);
                        setSearchQuery(team.name);
                        setScoreInput(team.currentScore.toString());
                      }}
                      className="w-full p-4 text-left hover-elevate border-b border-border last:border-0"
                      data-testid={`button-select-team-${team.id}`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-medium">{team.name}</span>
                        <Badge variant="secondary">
                          Current: {team.currentScore}
                        </Badge>
                      </div>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {selectedTeam && (
            <>
              <div className="space-y-2">
                <Label htmlFor="score">Total Score</Label>
                <Input
                  id="score"
                  type="number"
                  min="0"
                  max="200"
                  placeholder="Enter total score"
                  value={scoreInput}
                  onChange={(e) => setScoreInput(e.target.value)}
                  required
                  data-testid="input-score"
                />
              </div>

              {scoreInput && (
                <div className="p-4 bg-muted rounded-md">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Score to Par:</span>
                    <span className="text-2xl font-bold tabular-nums">{scoreDisplay}</span>
                  </div>
                </div>
              )}

              <div className="flex gap-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setSelectedTeam(null);
                    setScoreInput("");
                    setSearchQuery("");
                  }}
                  className="flex-1"
                  data-testid="button-cancel"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="flex-1"
                  disabled={!scoreInput}
                  data-testid="button-submit-score"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Update Score
                </Button>
              </div>
            </>
          )}
        </form>
      </CardContent>
    </Card>
  );
}
