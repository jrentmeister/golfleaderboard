import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Plus, X, Upload } from "lucide-react";

interface TeamEntry {
  name: string;
  playerNames: string[];
}

interface AddTeamsFormProps {
  onSubmit?: (teams: TeamEntry[]) => void;
  onCancel?: () => void;
}

export default function AddTeamsForm({ onSubmit, onCancel }: AddTeamsFormProps) {
  const [teams, setTeams] = useState<TeamEntry[]>([
    { name: "", playerNames: ["", ""] },
  ]);

  const addTeam = () => {
    setTeams([...teams, { name: "", playerNames: ["", ""] }]);
  };

  const removeTeam = (index: number) => {
    setTeams(teams.filter((_, i) => i !== index));
  };

  const updateTeamName = (index: number, name: string) => {
    const updated = [...teams];
    updated[index].name = name;
    setTeams(updated);
  };

  const updatePlayerName = (teamIndex: number, playerIndex: number, name: string) => {
    const updated = [...teams];
    updated[teamIndex].playerNames[playerIndex] = name;
    setTeams(updated);
  };

  const addPlayer = (teamIndex: number) => {
    const updated = [...teams];
    updated[teamIndex].playerNames.push("");
    setTeams(updated);
  };

  const removePlayer = (teamIndex: number, playerIndex: number) => {
    const updated = [...teams];
    updated[teamIndex].playerNames = updated[teamIndex].playerNames.filter(
      (_, i) => i !== playerIndex
    );
    setTeams(updated);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validTeams = teams.filter(
      (team) => team.name.trim() && team.playerNames.some((p) => p.trim())
    );
    if (validTeams.length === 0) {
      alert("Please add at least one team with a name");
      return;
    }
    onSubmit?.(validTeams);
  };

  const handleBulkUpload = () => {
    const csvText = prompt(
      "Paste CSV data (format: Team Name, Player 1, Player 2, ...):"
    );
    if (!csvText) return;

    const lines = csvText.trim().split("\n");
    const newTeams: TeamEntry[] = lines.map((line) => {
      const parts = line.split(",").map((s) => s.trim());
      return {
        name: parts[0] || "",
        playerNames: parts.slice(1).filter((p) => p),
      };
    });

    setTeams(newTeams.filter((team) => team.name));
  };

  return (
    <Card className="w-full max-w-4xl mx-auto" data-testid="form-add-teams">
      <CardHeader>
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <CardTitle className="text-3xl font-serif">Add Teams</CardTitle>
            <CardDescription>
              Register teams for your tournament (supports 100+ teams)
            </CardDescription>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleBulkUpload}
            data-testid="button-bulk-upload"
          >
            <Upload className="w-4 h-4 mr-2" />
            Bulk Upload CSV
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
            {teams.map((team, teamIndex) => (
              <Card key={teamIndex} className="border-muted">
                <CardContent className="p-4">
                  <div className="flex items-start gap-4">
                    <div className="flex-1 space-y-4">
                      <div className="flex items-center gap-4">
                        <Badge variant="secondary" className="shrink-0">
                          Team {teamIndex + 1}
                        </Badge>
                        <Input
                          placeholder="Team name"
                          value={team.name}
                          onChange={(e) => updateTeamName(teamIndex, e.target.value)}
                          className="flex-1"
                          data-testid={`input-team-name-${teamIndex}`}
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label className="text-sm text-muted-foreground">Players</Label>
                        {team.playerNames.map((playerName, playerIndex) => (
                          <div key={playerIndex} className="flex items-center gap-2">
                            <Input
                              placeholder={`Player ${playerIndex + 1}`}
                              value={playerName}
                              onChange={(e) =>
                                updatePlayerName(teamIndex, playerIndex, e.target.value)
                              }
                              className="flex-1"
                              data-testid={`input-player-${teamIndex}-${playerIndex}`}
                            />
                            {team.playerNames.length > 1 && (
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                onClick={() => removePlayer(teamIndex, playerIndex)}
                                data-testid={`button-remove-player-${teamIndex}-${playerIndex}`}
                              >
                                <X className="w-4 h-4" />
                              </Button>
                            )}
                          </div>
                        ))}
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => addPlayer(teamIndex)}
                          className="w-full"
                          data-testid={`button-add-player-${teamIndex}`}
                        >
                          <Plus className="w-4 h-4 mr-2" />
                          Add Player
                        </Button>
                      </div>
                    </div>
                    
                    {teams.length > 1 && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => removeTeam(teamIndex)}
                        data-testid={`button-remove-team-${teamIndex}`}
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Button
            type="button"
            variant="outline"
            onClick={addTeam}
            className="w-full"
            data-testid="button-add-team"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Another Team
          </Button>

          <div className="flex gap-3">
            {onCancel && (
              <Button
                type="button"
                variant="outline"
                onClick={onCancel}
                className="flex-1"
                data-testid="button-cancel"
              >
                Cancel
              </Button>
            )}
            <Button type="submit" className="flex-1" data-testid="button-submit-teams">
              Register {teams.length} Team{teams.length !== 1 ? "s" : ""}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
