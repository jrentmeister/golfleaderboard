interface LiveIndicatorProps {
  className?: string;
}

export default function LiveIndicator({ className = "" }: LiveIndicatorProps) {
  return (
    <div className={`flex items-center gap-2 ${className}`} data-testid="indicator-live">
      <div className="relative">
        <div className="w-2 h-2 bg-accent rounded-full animate-pulse-gold"></div>
        <div className="absolute inset-0 w-2 h-2 bg-accent rounded-full opacity-75 animate-ping"></div>
      </div>
      <span className="text-sm font-semibold text-accent uppercase tracking-wide">Live</span>
    </div>
  );
}
