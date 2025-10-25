import { Trophy } from "lucide-react";

interface PositionBadgeProps {
  position: number;
  className?: string;
}

export default function PositionBadge({ position, className = "" }: PositionBadgeProps) {
  const isTopThree = position <= 3;
  
  return (
    <div
      className={`flex items-center justify-center font-bold ${
        isTopThree
          ? "w-10 h-10 rounded-full bg-accent text-accent-foreground"
          : "w-10 h-10 text-muted-foreground"
      } ${className}`}
      data-testid={`badge-position-${position}`}
    >
      {isTopThree ? (
        <div className="flex flex-col items-center">
          <Trophy className="w-4 h-4" />
          <span className="text-xs">{position}</span>
        </div>
      ) : (
        <span className="text-lg">{position}</span>
      )}
    </div>
  );
}
