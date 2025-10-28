import { motion } from "framer-motion";

interface RoundResult {
  round: number;
  playerWon: boolean;
}

interface BattleProgressProps {
  results: RoundResult[];
  playerWins: number;
  opponentWins: number;
  essenceWon: number;
}

export default function BattleProgress({
  results,
  playerWins,
  opponentWins,
  essenceWon,
}: BattleProgressProps) {
  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-center gap-8 flex-wrap">
        <div className="text-center">
          <p className="text-sm text-muted-foreground mb-1 font-serif italic">Your Victories</p>
          <p className="font-mono text-4xl font-bold text-green-400" data-testid="text-player-wins">
            {playerWins}
          </p>
        </div>
        <div className="text-center">
          <p className="text-sm text-muted-foreground mb-1 font-serif italic">Opponent Victories</p>
          <p className="font-mono text-4xl font-bold text-red-400" data-testid="text-opponent-wins">
            {opponentWins}
          </p>
        </div>
        <div className="text-center">
          <p className="text-sm text-muted-foreground mb-1 font-serif italic">Essence Won</p>
          <p className="font-mono text-4xl font-bold text-primary" data-testid="text-essence-won">
            +{essenceWon}
          </p>
        </div>
      </div>

      {results.length > 0 && (
        <div className="flex items-center justify-center gap-3 flex-wrap" data-testid="round-history">
          {results.map((result, index) => (
            <motion.div
              key={index}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              className={`w-10 h-10 rounded-full flex items-center justify-center font-mono font-bold text-sm ${
                result.playerWon
                  ? "bg-green-500/20 text-green-400 ring-2 ring-green-500"
                  : "bg-red-500/20 text-red-400 ring-2 ring-red-500"
              }`}
              data-testid={`orb-round-${index}`}
            >
              {result.round}
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
