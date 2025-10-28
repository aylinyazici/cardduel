import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Trophy, RotateCcw, Shuffle } from "lucide-react";
import { motion } from "framer-motion";

interface VictoryModalProps {
  isOpen: boolean;
  playerWins: number;
  opponentWins: number;
  totalPayout: number;
  onReturnToArena: () => void;
  onChangeDeck: () => void;
}

export default function VictoryModal({
  isOpen,
  playerWins,
  opponentWins,
  totalPayout,
  onReturnToArena,
  onChangeDeck,
}: VictoryModalProps) {
  const isVictory = playerWins > opponentWins;
  const isDraw = playerWins === opponentWins;

  return (
    <Dialog open={isOpen}>
      <DialogContent className="sm:max-w-md bg-card/95 backdrop-blur-md border-2 border-primary/30" data-testid="modal-victory">
        <DialogHeader>
          <DialogTitle className="text-center">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", duration: 0.6 }}
              className="flex flex-col items-center gap-4 mb-4"
            >
              <Trophy
                className={`w-20 h-20 ${
                  isVictory ? "text-primary drop-shadow-[0_0_20px_rgba(168,85,247,0.8)]" : 
                  isDraw ? "text-muted-foreground" : 
                  "text-destructive"
                }`}
              />
              <h2 className="font-display text-5xl font-bold" data-testid="text-battle-result">
                {isVictory ? "VICTORY!" : isDraw ? "DRAW!" : "DEFEAT"}
              </h2>
            </motion.div>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-8">
          <div className="flex justify-center gap-12">
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-2 font-serif italic">Your Victories</p>
              <p className="font-mono text-5xl font-bold text-green-400" data-testid="text-final-player-wins">
                {playerWins}
              </p>
            </div>
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-2 font-serif italic">Opponent</p>
              <p className="font-mono text-5xl font-bold text-red-400" data-testid="text-final-opponent-wins">
                {opponentWins}
              </p>
            </div>
          </div>

          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="bg-primary/20 border-2 border-primary rounded-md p-8 text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent"></div>
            <div className="relative z-10">
              <p className="text-sm text-muted-foreground mb-2 font-serif italic">Total Credits Gained</p>
              <p className="font-mono text-6xl font-bold text-primary drop-shadow-[0_0_20px_rgba(168,85,247,0.6)]" data-testid="text-total-payout">
                +{totalPayout}
              </p>
            </div>
          </motion.div>

          <div className="space-y-2">
            <Button
              onClick={onReturnToArena}
              className="w-full"
              size="lg"
              data-testid="button-return-arena"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Return to Arena
            </Button>
            <Button
              onClick={onChangeDeck}
              variant="outline"
              className="w-full"
              data-testid="button-change-deck"
            >
              <Shuffle className="w-4 h-4 mr-2" />
              Select New Deck
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
