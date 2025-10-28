import { Badge } from "@/components/ui/badge";

interface RoundResult {
  round: number;
  playerWon: boolean;
  tie?: boolean;
}

interface MatchProgressProps {
  results: RoundResult[];
  playerWins: number;
  aiWins: number;
  creditsWon: number;
}

export default function MatchProgress({
  results,
  playerWins,
  aiWins,
  creditsWon,
}: MatchProgressProps) {
  return (
    <div className="w-full max-w-4xl mx-auto space-y-4">
      <div className="flex items-center justify-center gap-8 flex-wrap">
        <div className="text-center">
          <p className="text-sm text-muted-foreground mb-1">Your Wins</p>
          <p className="font-mono text-3xl font-bold text-green-500" data-testid="text-player-wins">
            {playerWins}
          </p>
        </div>
        <div className="text-center">
          <p className="text-sm text-muted-foreground mb-1">AI Wins</p>
          <p className="font-mono text-3xl font-bold text-red-500" data-testid="text-ai-wins">
            {aiWins}
          </p>
        </div>
        <div className="text-center">
          <p className="text-sm text-muted-foreground mb-1">Credits Won</p>
          <p className="font-mono text-3xl font-bold text-primary" data-testid="text-credits-won">
            +{creditsWon}
          </p>
        </div>
      </div>

      {results.length > 0 && (
        <div className="flex items-center justify-center gap-2 flex-wrap" data-testid="round-history">
          {results.map((result, index) => (
            <Badge
              key={index}
              variant={result.tie ? "secondary" : result.playerWon ? "default" : "destructive"}
              className="w-8 h-8 rounded-full flex items-center justify-center p-0"
              data-testid={`badge-round-${index}`}
            >
              {result.round}
            </Badge>
          ))}
        </div>
      )}
    </div>
  );
}
