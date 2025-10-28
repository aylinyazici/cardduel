import { motion } from "framer-motion";

interface FantasyCardProps {
  power?: number;
  deckBackUrl: string;
  isRevealed: boolean;
  isWinner?: boolean;
  isLoser?: boolean;
  deckType?: string;
  isPlayer?: boolean;
}

const DECK_COLORS = {
  deck1: "from-blue-600 to-blue-800",
  deck2: "from-red-600 to-red-800",
  deck3: "from-green-600 to-green-800",
};

const DECK_GLOWS = {
  deck1: "shadow-[0_0_30px_rgba(59,130,246,0.5)]",
  deck2: "shadow-[0_0_30px_rgba(239,68,68,0.5)]",
  deck3: "shadow-[0_0_30px_rgba(34,197,94,0.5)]",
};

export default function FantasyCard({
  power,
  deckBackUrl,
  isRevealed,
  isWinner = false,
  isLoser = false,
  deckType = "deck1",
  isPlayer = false,
}: FantasyCardProps) {
  const gradientClass = DECK_COLORS[deckType as keyof typeof DECK_COLORS] || DECK_COLORS.deck1;
  const glowClass = DECK_GLOWS[deckType as keyof typeof DECK_GLOWS] || DECK_GLOWS.deck1;

  // Calculate slap direction: player card moves right, opponent card moves left
  const slapDirection = isPlayer ? 1 : -1;
  const slapDistance = 180; // pixels to move - increased for more dramatic effect

  return (
    <div className="relative w-full max-w-xs aspect-[3/4] overflow-visible" data-testid="card-container">
      <motion.div
        className="w-full h-full relative"
        initial={false}
        animate={{ 
          rotateY: isRevealed ? 180 : 0,
          // Dramatic slap animation for winner - moves towards opponent with windup
          // Return to default position when not winning
          x: isWinner && isRevealed ? [0, -10 * slapDirection, slapDistance * slapDirection] : 0,
          y: isWinner && isRevealed ? [0, 5, -40] : 0,
          z: isWinner && isRevealed ? [0, 0, 150] : 0,
          scale: isWinner && isRevealed ? [1, 0.95, 1.3] : 1,
          rotateZ: isWinner && isRevealed ? [0, 2 * slapDirection, -10 * slapDirection] : 0,
        }}
        transition={{ 
          rotateY: {
            duration: 0.6,
            ease: "easeOut",
          },
          // Slap animation - dramatic spring with windup
          x: isWinner && isRevealed ? {
            delay: 0.7,
            times: [0, 0.15, 1],
            duration: 0.8,
            ease: [0.34, 1.56, 0.64, 1],
          } : {
            duration: 0.4,
            ease: "easeOut"
          },
          y: isWinner && isRevealed ? {
            delay: 0.7,
            times: [0, 0.2, 1],
            duration: 0.7,
            ease: "easeOut",
          } : {
            duration: 0.4,
            ease: "easeOut"
          },
          z: isWinner && isRevealed ? {
            delay: 0.7,
            times: [0, 0.3, 1],
            duration: 0.6,
            ease: "easeOut",
          } : {
            duration: 0.4,
            ease: "easeOut"
          },
          scale: isWinner && isRevealed ? {
            delay: 0.7,
            times: [0, 0.1, 1],
            duration: 0.7,
            ease: "easeOut",
          } : {
            duration: 0.4,
            ease: "easeOut"
          },
          rotateZ: isWinner && isRevealed ? {
            delay: 0.7,
            times: [0, 0.2, 1],
            duration: 0.7,
            ease: [0.34, 1.56, 0.64, 1],
          } : {
            duration: 0.4,
            ease: "easeOut"
          }
        }}
        style={{ transformStyle: "preserve-3d" }}
      >
        <div
          className={`absolute inset-0 rounded-md ${isRevealed ? glowClass : ""}`}
          style={{ backfaceVisibility: "hidden" }}
        >
          <img
            src={deckBackUrl}
            alt="Card back"
            className="w-full h-full object-cover rounded-md"
            data-testid="card-back"
          />
        </div>

        <div
          className={`absolute inset-0 rounded-md ${
            isWinner ? "shadow-[0_0_40px_rgba(34,197,94,0.9),0_0_0_4px_rgba(34,197,94,1)]" : 
            isLoser ? "shadow-[0_0_40px_rgba(239,68,68,0.9),0_0_0_4px_rgba(239,68,68,1)]" : 
            glowClass
          }`}
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
        >
          <div className={`w-full h-full bg-gradient-to-br ${gradientClass} flex flex-col items-center justify-center p-8 relative rounded-md`} data-testid="card-face">
            <div className="absolute inset-0 bg-card/20 backdrop-blur-sm rounded-md"></div>
            
            <div className="relative z-10 text-center">
              <p className="text-sm font-serif italic text-white/80 mb-2">Power</p>
              <div className="font-mono text-8xl font-bold text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]" data-testid="card-power">
                {power}
              </div>
            </div>

            {/* Victory/Defeat badges - positioned OUTSIDE overflow to prevent clipping */}
            {isWinner && (
              <motion.div
                initial={{ scale: 0, rotate: -180, y: -100, opacity: 0 }}
                animate={{ 
                  scale: [0, 1.2, 1],
                  rotate: [-180, 20, 0],
                  y: [-100, -10, 0],
                  opacity: [0, 1, 1]
                }}
                transition={{ 
                  delay: 1.0,
                  duration: 0.6,
                  times: [0, 0.6, 1],
                  ease: "easeOut"
                }}
                className="absolute -top-8 left-1/2 -translate-x-1/2 bg-green-500 text-white px-6 py-2 rounded-full text-lg font-bold shadow-[0_0_30px_rgba(34,197,94,0.8)] z-50"
                data-testid="badge-winner"
              >
                VICTORY
              </motion.div>
            )}
            {isLoser && (
              <motion.div
                initial={{ scale: 0, y: -100, opacity: 0 }}
                animate={{ 
                  scale: [0, 1.15, 1],
                  y: [-100, -5, 0],
                  opacity: [0, 1, 1]
                }}
                transition={{ 
                  delay: 1.0,
                  duration: 0.5,
                  times: [0, 0.6, 1],
                  ease: "easeOut"
                }}
                className="absolute -top-8 left-1/2 -translate-x-1/2 bg-red-500 text-white px-6 py-2 rounded-full text-lg font-bold shadow-[0_0_30px_rgba(239,68,68,0.8)] z-50"
                data-testid="badge-loser"
              >
                DEFEAT
              </motion.div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
