import { motion } from "framer-motion";

interface FantasyCardProps {
  power?: number;
  deckBackUrl: string;
  isRevealed: boolean;
  isWinner?: boolean;
  isLoser?: boolean;
  deckType?: string;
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
}: FantasyCardProps) {
  const gradientClass = DECK_COLORS[deckType as keyof typeof DECK_COLORS] || DECK_COLORS.deck1;
  const glowClass = DECK_GLOWS[deckType as keyof typeof DECK_GLOWS] || DECK_GLOWS.deck1;

  return (
    <div className="relative w-full max-w-xs aspect-[3/4]" data-testid="card-container">
      <motion.div
        className="w-full h-full relative"
        animate={{ 
          rotateY: isRevealed ? 180 : 0,
          // Slap animation for winner - move forward and rotate slightly
          ...(isWinner && isRevealed ? {
            z: 100,
            scale: 1.15,
            rotateZ: -5,
          } : {}),
        }}
        transition={{ 
          duration: 0.5, 
          ease: "easeOut",
          // Additional spring animation for the slap effect
          ...(isWinner && isRevealed ? {
            type: "spring",
            stiffness: 200,
            damping: 15,
            delay: 0.5,
          } : {})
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
            isWinner ? "ring-4 ring-green-500 shadow-[0_0_40px_rgba(34,197,94,0.6)]" : 
            isLoser ? "ring-4 ring-red-500 shadow-[0_0_40px_rgba(239,68,68,0.6)]" : 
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
                initial={{ scale: 0, rotate: -180, y: -100 }}
                animate={{ scale: 1, rotate: 0, y: 0 }}
                transition={{ delay: 0.8, type: "spring", stiffness: 300, damping: 20 }}
                className="absolute -top-6 left-1/2 -translate-x-1/2 bg-green-500 text-white px-6 py-2 rounded-full text-lg font-bold shadow-lg z-50"
                data-testid="badge-winner"
              >
                VICTORY
              </motion.div>
            )}
            {isLoser && (
              <motion.div
                initial={{ scale: 0, y: -100 }}
                animate={{ scale: 1, y: 0 }}
                transition={{ delay: 0.8, type: "spring" }}
                className="absolute -top-6 left-1/2 -translate-x-1/2 bg-red-500 text-white px-6 py-2 rounded-full text-lg font-bold shadow-lg z-50"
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
