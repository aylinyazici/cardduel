import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRightFromLine, Sparkles } from "lucide-react";
import GameHeader from "@/components/GameHeader";
import DeckSelectionCard from "@/components/DeckSelectionCard";
import BettingInterface from "@/components/BettingInterface";
import PlayingCard, { type CardSuit, type CardValue } from "@/components/PlayingCard";
import MatchProgress from "@/components/MatchProgress";
import ResultsModal from "@/components/ResultsModal";

import classicDeck from "@assets/generated_images/Classic_deck_card_back_19b04c8f.png";
import royalDeck from "@assets/generated_images/Royal_deck_card_back_52110fea.png";
import neonDeck from "@assets/generated_images/Neon_deck_card_back_f2da17a0.png";

type GameState = "deck-selection" | "betting" | "playing" | "results";

interface Deck {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
}

const DECKS: Deck[] = [
  {
    id: "classic",
    name: "Classic",
    description: "Traditional elegance meets timeless casino style",
    imageUrl: classicDeck,
  },
  {
    id: "royal",
    name: "Royal",
    description: "Luxury and prestige in every card",
    imageUrl: royalDeck,
  },
  {
    id: "neon",
    name: "Neon",
    description: "Futuristic energy and cyberpunk vibes",
    imageUrl: neonDeck,
  },
];

const SUITS: CardSuit[] = ["hearts", "diamonds", "clubs", "spades"];
const VALUES: CardValue[] = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];

const getCardScore = (value: CardValue): number => {
  if (value === "A") return 14;
  if (value === "K") return 13;
  if (value === "Q") return 12;
  if (value === "J") return 11;
  return parseInt(value);
};

const drawRandomCard = () => ({
  suit: SUITS[Math.floor(Math.random() * SUITS.length)],
  value: VALUES[Math.floor(Math.random() * VALUES.length)],
});

export default function Home() {
  const [gameState, setGameState] = useState<GameState>("deck-selection");
  const [selectedDeck, setSelectedDeck] = useState<Deck | null>(null);
  const [credits, setCredits] = useState(1000);
  const [currentBet, setCurrentBet] = useState(10);
  const [currentRound, setCurrentRound] = useState(0);
  const [totalRounds] = useState(10);
  const [playerWins, setPlayerWins] = useState(0);
  const [aiWins, setAiWins] = useState(0);
  const [creditsWon, setCreditsWon] = useState(0);
  const [roundResults, setRoundResults] = useState<Array<{ round: number; playerWon: boolean }>>([]);
  
  const [playerCard, setPlayerCard] = useState<{ suit: CardSuit; value: CardValue } | null>(null);
  const [aiCard, setAiCard] = useState<{ suit: CardSuit; value: CardValue } | null>(null);
  const [cardsRevealed, setCardsRevealed] = useState(false);
  const [roundComplete, setRoundComplete] = useState(false);

  const handleDeckSelect = (deck: Deck) => {
    setSelectedDeck(deck);
  };

  const handlePlaceBet = () => {
    if (selectedDeck && currentBet > 0 && currentBet <= credits) {
      setCredits(credits - currentBet);
      setGameState("playing");
      setCurrentRound(1);
      setPlayerWins(0);
      setAiWins(0);
      setCreditsWon(0);
      setRoundResults([]);
      startNewRound();
    }
  };

  const startNewRound = () => {
    setPlayerCard(null);
    setAiCard(null);
    setCardsRevealed(false);
    setRoundComplete(false);
  };

  const handleDrawCard = () => {
    if (!playerCard && !aiCard) {
      const pCard = drawRandomCard();
      const aCard = drawRandomCard();
      setPlayerCard(pCard);
      setAiCard(aCard);
      
      setTimeout(() => {
        setCardsRevealed(true);
        
        setTimeout(() => {
          const playerScore = getCardScore(pCard.value);
          const aiScore = getCardScore(aCard.value);
          const playerWon = playerScore > aiScore;
          
          if (playerWon) {
            setPlayerWins(prev => prev + 1);
            const winAmount = Math.floor(currentBet * 0.5);
            setCreditsWon(prev => prev + winAmount);
          } else {
            setAiWins(prev => prev + 1);
          }
          
          setRoundResults(prev => [...prev, { round: currentRound, playerWon }]);
          setRoundComplete(true);
        }, 800);
      }, 100);
    }
  };

  const handleNextRound = () => {
    if (currentRound < totalRounds) {
      setCurrentRound(currentRound + 1);
      startNewRound();
    } else {
      setCredits(credits + creditsWon);
      setGameState("results");
    }
  };

  const handlePlayAgain = () => {
    setCurrentBet(Math.min(10, credits));
    setGameState("betting");
  };

  const handleChangeDeck = () => {
    setSelectedDeck(null);
    setCurrentBet(Math.min(10, credits));
    setGameState("deck-selection");
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <GameHeader
        credits={credits}
        currentBet={gameState === "playing" ? currentBet : 0}
        currentRound={currentRound}
        totalRounds={gameState === "playing" ? totalRounds : 0}
        deckName={selectedDeck?.name}
      />

      <main className="flex-1 flex items-center justify-center p-4 md:p-8 overflow-auto">
        {gameState === "deck-selection" && (
          <div className="w-full max-w-6xl space-y-8">
            <div className="text-center space-y-4">
              <h1 className="font-display text-5xl md:text-6xl font-bold" data-testid="text-game-title">
                Card Duel Casino
              </h1>
              <p className="text-lg text-muted-foreground" data-testid="text-game-subtitle">
                Choose your deck and face the AI in a battle of cards
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {DECKS.map((deck) => (
                <DeckSelectionCard
                  key={deck.id}
                  name={deck.name}
                  description={deck.description}
                  imageUrl={deck.imageUrl}
                  onSelect={() => handleDeckSelect(deck)}
                  isSelected={selectedDeck?.id === deck.id}
                />
              ))}
            </div>

            {selectedDeck && (
              <div className="flex justify-center">
                <Button
                  size="lg"
                  onClick={() => setGameState("betting")}
                  className="px-12"
                  data-testid="button-continue-to-betting"
                >
                  Continue to Betting
                </Button>
              </div>
            )}
          </div>
        )}

        {gameState === "betting" && selectedDeck && (
          <div className="w-full max-w-md">
            <div className="text-center mb-8">
              <h2 className="font-display text-3xl font-bold mb-2">Place Your Bet</h2>
              <p className="text-muted-foreground">
                Win credits for each round you win
              </p>
            </div>
            <BettingInterface
              currentBet={currentBet}
              balance={credits}
              onBetChange={setCurrentBet}
              onPlaceBet={handlePlaceBet}
            />
          </div>
        )}

        {gameState === "playing" && selectedDeck && (
          <div className="w-full max-w-6xl space-y-8">
            <div className="text-center">
              <h2 className="font-display text-2xl font-bold mb-4">AI Opponent</h2>
              <div className="flex justify-center">
                <div className="w-64">
                  <PlayingCard
                    suit={aiCard?.suit}
                    value={aiCard?.value}
                    deckBackUrl={selectedDeck.imageUrl}
                    isRevealed={cardsRevealed}
                    isLoser={cardsRevealed && aiCard && playerCard ? getCardScore(aiCard.value) < getCardScore(playerCard.value) : undefined}
                    isWinner={cardsRevealed && aiCard && playerCard ? getCardScore(aiCard.value) > getCardScore(playerCard.value) : undefined}
                  />
                </div>
              </div>
            </div>

            <MatchProgress
              results={roundResults}
              playerWins={playerWins}
              aiWins={aiWins}
              creditsWon={creditsWon}
            />

            <div className="text-center">
              <h2 className="font-display text-2xl font-bold mb-4">Your Card</h2>
              <div className="flex justify-center">
                <div className="w-64">
                  <PlayingCard
                    suit={playerCard?.suit}
                    value={playerCard?.value}
                    deckBackUrl={selectedDeck.imageUrl}
                    isRevealed={cardsRevealed}
                    isWinner={cardsRevealed && playerCard && aiCard ? getCardScore(playerCard.value) > getCardScore(aiCard.value) : undefined}
                    isLoser={cardsRevealed && playerCard && aiCard ? getCardScore(playerCard.value) < getCardScore(aiCard.value) : undefined}
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-center">
              {!roundComplete && (
                <Button
                  size="lg"
                  onClick={handleDrawCard}
                  disabled={!!playerCard}
                  className="px-16 text-lg"
                  data-testid="button-draw-card"
                >
                  <Sparkles className="w-5 h-5 mr-2" />
                  Draw Card
                </Button>
              )}
              {roundComplete && (
                <Button
                  size="lg"
                  onClick={handleNextRound}
                  className="px-16 text-lg"
                  data-testid="button-next-round"
                >
                  {currentRound < totalRounds ? (
                    <>
                      <ArrowRightFromLine className="w-5 h-5 mr-2" />
                      Next Round
                    </>
                  ) : (
                    "View Results"
                  )}
                </Button>
              )}
            </div>
          </div>
        )}
      </main>

      <ResultsModal
        isOpen={gameState === "results"}
        playerWins={playerWins}
        aiWins={aiWins}
        totalPayout={creditsWon}
        onPlayAgain={handlePlayAgain}
        onChangeDeck={handleChangeDeck}
      />
    </div>
  );
}
