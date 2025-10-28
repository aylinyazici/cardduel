import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Trophy, RotateCcw, Shuffle } from "lucide-react";

interface ResultsModalProps {
  isOpen: boolean;
  playerWins: number;
  aiWins: number;
  totalPayout: number;
  onPlayAgain: () => void;
  onChangeDeck: () => void;
}

export default function ResultsModal({
  isOpen,
  playerWins,
  aiWins,
  totalPayout,
  onPlayAgain,
  onChangeDeck,
}: ResultsModalProps) {
  const isVictory = playerWins > aiWins;
  const isDraw = playerWins === aiWins;

  return (
    <Dialog open={isOpen}>
      <DialogContent className="sm:max-w-md" data-testid="modal-results">
        <DialogHeader>
          <DialogTitle className="text-center">
            <div className="flex flex-col items-center gap-4 mb-4">
              <Trophy
                className={`w-16 h-16 ${
                  isVictory ? "text-primary" : isDraw ? "text-muted-foreground" : "text-destructive"
                }`}
              />
              <h2 className="font-display text-4xl font-bold" data-testid="text-match-result">
                {isVictory ? "Victory!" : isDraw ? "Draw!" : "Defeat"}
              </h2>
            </div>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-8">
          <div className="flex justify-center gap-12">
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-2">Your Wins</p>
              <p className="font-mono text-4xl font-bold text-green-500" data-testid="text-final-player-wins">
                {playerWins}
              </p>
            </div>
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-2">AI Wins</p>
              <p className="font-mono text-4xl font-bold text-red-500" data-testid="text-final-ai-wins">
                {aiWins}
              </p>
            </div>
          </div>

          <div className="bg-primary/10 border border-primary rounded-md p-6 text-center">
            <p className="text-sm text-muted-foreground mb-2">Total Payout</p>
            <p className="font-mono text-5xl font-bold text-primary" data-testid="text-total-payout">
              +{totalPayout}
            </p>
            <p className="text-xs text-muted-foreground mt-1">credits</p>
          </div>

          <div className="space-y-2">
            <Button
              onClick={onPlayAgain}
              className="w-full"
              size="lg"
              data-testid="button-play-again"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Play Again
            </Button>
            <Button
              onClick={onChangeDeck}
              variant="outline"
              className="w-full"
              data-testid="button-change-deck"
            >
              <Shuffle className="w-4 h-4 mr-2" />
              Change Deck
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
