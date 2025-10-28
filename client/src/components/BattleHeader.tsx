import { Sparkles, Trophy } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface BattleHeaderProps {
  essence: number;
  currentWager: number;
  currentRound: number;
  totalRounds: number;
  deckName?: string;
  deckIcon?: React.ComponentType<{ className?: string }>;
}

export default function BattleHeader({
  essence,
  currentWager,
  currentRound,
  totalRounds,
  deckName,
  deckIcon: Icon,
}: BattleHeaderProps) {
  return (
    <div className="w-full bg-card border-b border-card-border p-4">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-primary" />
          <div>
            <p className="text-xs text-muted-foreground">Soul Essence</p>
            <p className="font-mono text-2xl font-bold" data-testid="text-essence">
              {essence}
            </p>
          </div>
        </div>

        {currentWager > 0 && (
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-primary" />
            <div>
              <p className="text-xs text-muted-foreground">Active Wager</p>
              <p className="font-mono text-2xl font-bold" data-testid="text-wager">
                {currentWager}
              </p>
            </div>
          </div>
        )}

        <div className="flex items-center gap-4">
          {deckName && Icon && (
            <Badge variant="secondary" className="flex items-center gap-2" data-testid="badge-deck">
              <Icon className="w-4 h-4" />
              {deckName}
            </Badge>
          )}
          {totalRounds > 0 && (
            <div>
              <p className="text-xs text-muted-foreground">Round</p>
              <p className="font-mono text-xl font-bold" data-testid="text-round">
                {currentRound} / {totalRounds}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
