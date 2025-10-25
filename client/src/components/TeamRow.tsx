import PositionBadge from "./PositionBadge";
import { Badge } from "@/components/ui/badge";

interface TeamRowProps {
  position: number;
  teamName: string;
  score: number;
  par: number;
  playerNames?: string[];
  isUpdated?: boolean;
}

export default function TeamRow({
  position,
  teamName,
  score,
  par,
  playerNames = [],
  isUpdated = false,
}: TeamRowProps) {
  const scoreToPar = score - par;
  const scoreDisplay = scoreToPar === 0 ? "E" : scoreToPar > 0 ? `+${scoreToPar}` : `${scoreToPar}`;
  
  const scoreColor =
    scoreToPar < 0
      ? "text-chart-1"
      : scoreToPar > 0
      ? "text-chart-4"
      : "text-chart-3";

  return (
    <div
      className={`flex items-center gap-4 p-4 border-b border-border hover-elevate transition-all ${
        isUpdated ? "bg-accent/10" : ""
      }`}
      data-testid={`row-team-${position}`}
    >
      <PositionBadge position={position} />
      
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-lg truncate" data-testid={`text-teamname-${position}`}>
          {teamName}
        </h3>
        {playerNames.length > 0 && (
          <p className="text-sm text-muted-foreground truncate">
            {playerNames.join(", ")}
          </p>
        )}
      </div>

      <div className="flex items-center gap-4">
        <div className="text-right">
          <div className={`text-3xl font-bold tabular-nums ${scoreColor}`} data-testid={`text-score-${position}`}>
            {scoreDisplay}
          </div>
          <div className="text-sm text-muted-foreground">Total: {score}</div>
        </div>
        
        {isUpdated && (
          <Badge variant="secondary" className="bg-accent/20 text-accent-foreground border-accent/30">
            Updated
          </Badge>
        )}
      </div>
    </div>
  );
}
