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
  elemental: "from-orange-600 to-red-600",
  celestial: "from-blue-600 to-purple-600",
  shadow: "from-purple-600 to-gray-900",
};

const DECK_GLOWS = {
  elemental: "shadow-[0_0_30px_rgba(251,146,60,0.5)]",
  celestial: "shadow-[0_0_30px_rgba(147,51,234,0.5)]",
  shadow: "shadow-[0_0_30px_rgba(139,92,246,0.5)]",
};

export default function FantasyCard({
  power,
  deckBackUrl,
  isRevealed,
  isWinner = false,
  isLoser = false,
  deckType = "elemental",
}: FantasyCardProps) {
  const gradientClass = DECK_COLORS[deckType as keyof typeof DECK_COLORS] || DECK_COLORS.elemental;
  const glowClass = DECK_GLOWS[deckType as keyof typeof DECK_GLOWS] || DECK_GLOWS.elemental;

  return (
    <div className="relative w-full max-w-xs aspect-[3/4]" data-testid="card-container">
      <motion.div
        className="w-full h-full relative"
        animate={{ rotateY: isRevealed ? 180 : 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        style={{ transformStyle: "preserve-3d" }}
      >
        <div
          className={`absolute inset-0 rounded-md overflow-hidden ${isRevealed ? glowClass : ""}`}
          style={{ backfaceVisibility: "hidden" }}
        >
          <img
            src={deckBackUrl}
            alt="Card back"
            className="w-full h-full object-cover"
            data-testid="card-back"
          />
        </div>

        <div
          className={`absolute inset-0 rounded-md overflow-hidden ${
            isWinner ? "ring-4 ring-green-500 shadow-[0_0_40px_rgba(34,197,94,0.6)]" : 
            isLoser ? "ring-4 ring-red-500 shadow-[0_0_40px_rgba(239,68,68,0.6)]" : 
            glowClass
          }`}
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
        >
          <div className={`w-full h-full bg-gradient-to-br ${gradientClass} flex flex-col items-center justify-center p-8 relative`} data-testid="card-face">
            <div className="absolute inset-0 bg-card/20 backdrop-blur-sm"></div>
            
            <div className="relative z-10 text-center">
              <p className="text-sm font-serif italic text-white/80 mb-2">Power</p>
              <div className="font-mono text-8xl font-bold text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]" data-testid="card-power">
                {power}
              </div>
            </div>

            {isWinner && (
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.3, type: "spring" }}
                className="absolute top-4 left-1/2 -translate-x-1/2 bg-green-500 text-white px-6 py-2 rounded-full text-lg font-bold shadow-lg"
                data-testid="badge-winner"
              >
                VICTORY
              </motion.div>
            )}
            {isLoser && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3 }}
                className="absolute top-4 left-1/2 -translate-x-1/2 bg-red-500 text-white px-6 py-2 rounded-full text-lg font-bold shadow-lg"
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
