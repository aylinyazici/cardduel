import { motion } from "framer-motion";

export type CardSuit = "hearts" | "diamonds" | "clubs" | "spades";
export type CardValue = "A" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9" | "10" | "J" | "Q" | "K";

interface PlayingCardProps {
  suit?: CardSuit;
  value?: CardValue;
  deckBackUrl: string;
  isRevealed: boolean;
  isWinner?: boolean;
  isLoser?: boolean;
}

const SUIT_SYMBOLS = {
  hearts: "♥",
  diamonds: "♦",
  clubs: "♣",
  spades: "♠",
};

const SUIT_COLORS = {
  hearts: "text-red-500",
  diamonds: "text-red-500",
  clubs: "text-foreground",
  spades: "text-foreground",
};

export default function PlayingCard({
  suit,
  value,
  deckBackUrl,
  isRevealed,
  isWinner = false,
  isLoser = false,
}: PlayingCardProps) {
  return (
    <div className="relative w-full max-w-xs aspect-[3/4]" data-testid="card-container">
      <motion.div
        className="w-full h-full relative preserve-3d"
        animate={{ rotateY: isRevealed ? 180 : 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        style={{ transformStyle: "preserve-3d" }}
      >
        <div
          className="absolute inset-0 backface-hidden rounded-md overflow-hidden shadow-lg"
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
          className={`absolute inset-0 backface-hidden rounded-md shadow-lg bg-card border-2 ${
            isWinner ? "border-green-500" : isLoser ? "border-red-500" : "border-border"
          }`}
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
        >
          {suit && value && (
            <div className="w-full h-full flex flex-col items-center justify-center p-8" data-testid="card-face">
              <div className={`text-8xl font-mono font-bold ${SUIT_COLORS[suit]}`} data-testid="card-value">
                {value}
              </div>
              <div className={`text-6xl ${SUIT_COLORS[suit]}`} data-testid="card-suit">
                {SUIT_SYMBOLS[suit]}
              </div>
            </div>
          )}
          {isWinner && (
            <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-green-500 text-white px-4 py-1 rounded-full text-sm font-bold" data-testid="badge-winner">
              WIN
            </div>
          )}
          {isLoser && (
            <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-red-500 text-white px-4 py-1 rounded-full text-sm font-bold" data-testid="badge-loser">
              LOSE
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
