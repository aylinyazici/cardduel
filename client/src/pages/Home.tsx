import { useState } from "react";
import { Button } from "@/components/ui/button";
import { RefreshCw, Sparkles, Flame, Star, Moon } from "lucide-react";
import BattleHeader from "@/components/BattleHeader";
import DeckBettingPanel from "@/components/DeckBettingPanel";
import FantasyCard from "@/components/FantasyCard";
import BattleProgress from "@/components/BattleProgress";
import VictoryModal from "@/components/VictoryModal";

import elementalDeck from "@assets/generated_images/Elemental_fantasy_deck_back_74677378.png";
import celestialDeck from "@assets/generated_images/Celestial_fantasy_deck_back_2e7bf2ee.png";
import shadowDeck from "@assets/generated_images/Shadow_fantasy_deck_back_0bac402c.png";
import arenaBackground from "@assets/generated_images/Fantasy_battle_arena_background_9563a7b9.png";

type GameState = "setup" | "battle" | "victory";

interface Deck {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  icon: typeof Flame;
}

const DECKS: Deck[] = [
  {
    id: "elemental",
    name: "Elemental Fury",
    description: "Harness the raw power of fire, water, and earth",
    imageUrl: elementalDeck,
    icon: Flame,
  },
  {
    id: "celestial",
    name: "Celestial Oracle",
    description: "Channel cosmic energies from the stars above",
    imageUrl: celestialDeck,
    icon: Star,
  },
  {
    id: "shadow",
    name: "Shadow Realm",
    description: "Embrace the darkness and wield forbidden magic",
    imageUrl: shadowDeck,
    icon: Moon,
  },
];

const generatePower = () => Math.floor(Math.random() * 100) + 1;

export default function Home() {
  const [gameState, setGameState] = useState<GameState>("setup");
  const [selectedDeck, setSelectedDeck] = useState<Deck | null>(null);
  const [essence, setEssence] = useState(1000);
  const [currentWager, setCurrentWager] = useState(25);
  const [currentRound, setCurrentRound] = useState(0);
  const [totalRounds] = useState(10);
  const [playerWins, setPlayerWins] = useState(0);
  const [opponentWins, setOpponentWins] = useState(0);
  const [essenceWon, setEssenceWon] = useState(0);
  const [roundResults, setRoundResults] = useState<Array<{ round: number; playerWon: boolean }>>([]);
  
  const [playerPower, setPlayerPower] = useState<number | null>(null);
  const [opponentPower, setOpponentPower] = useState<number | null>(null);
  const [cardsRevealed, setCardsRevealed] = useState(false);
  const [roundComplete, setRoundComplete] = useState(false);

  const handleStartBattle = () => {
    if (selectedDeck && currentWager > 0 && currentWager <= essence) {
      setEssence(essence - currentWager);
      setGameState("battle");
      setCurrentRound(1);
      setPlayerWins(0);
      setOpponentWins(0);
      setEssenceWon(0);
      setRoundResults([]);
      startNewRound();
    }
  };

  const startNewRound = () => {
    setPlayerPower(null);
    setOpponentPower(null);
    setCardsRevealed(false);
    setRoundComplete(false);
  };

  const handleDrawCards = () => {
    if (!playerPower && !opponentPower) {
      const pPower = generatePower();
      const oPower = generatePower();
      setPlayerPower(pPower);
      setOpponentPower(oPower);
      
      setTimeout(() => {
        setCardsRevealed(true);
        
        setTimeout(() => {
          const playerWon = pPower > oPower;
          
          if (playerWon) {
            setPlayerWins(prev => prev + 1);
            const winAmount = Math.floor(currentWager * 0.5);
            setEssenceWon(prev => prev + winAmount);
          } else {
            setOpponentWins(prev => prev + 1);
          }
          
          setRoundResults(prev => [...prev, { round: currentRound, playerWon }]);
          setRoundComplete(true);
        }, 1000);
      }, 100);
    }
  };

  const handleNextRound = () => {
    if (currentRound < totalRounds) {
      setCurrentRound(currentRound + 1);
      startNewRound();
    } else {
      setEssence(essence + essenceWon);
      setGameState("victory");
    }
  };

  const handleReturnToArena = () => {
    setCurrentWager(Math.min(25, essence));
    setGameState("setup");
  };

  const handleChangeDeck = () => {
    setSelectedDeck(null);
    setCurrentWager(Math.min(25, essence));
    setGameState("setup");
  };

  return (
    <div 
      className="min-h-screen flex flex-col bg-background relative"
      style={{
        backgroundImage: gameState === "battle" ? `url(${arenaBackground})` : "none",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      {gameState === "battle" && (
        <div className="absolute inset-0 bg-background/70 backdrop-blur-sm"></div>
      )}

      <div className="relative z-10 flex flex-col min-h-screen">
        <BattleHeader
          essence={essence}
          currentWager={gameState === "battle" ? currentWager : 0}
          currentRound={currentRound}
          totalRounds={gameState === "battle" ? totalRounds : 0}
          deckName={selectedDeck?.name}
          deckIcon={selectedDeck?.icon}
        />

        <main className="flex-1 flex items-center justify-center p-4 md:p-8 overflow-auto">
          {gameState === "setup" && (
            <DeckBettingPanel
              decks={DECKS}
              selectedDeck={selectedDeck}
              onDeckSelect={setSelectedDeck}
              currentWager={currentWager}
              balance={essence}
              onWagerChange={setCurrentWager}
              onStartBattle={handleStartBattle}
            />
          )}

          {gameState === "battle" && selectedDeck && (
            <div className="w-full max-w-6xl space-y-8">
              <div className="text-center">
                <h2 className="font-display text-3xl font-bold mb-4 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
                  Mystical Opponent
                </h2>
                <div className="flex justify-center">
                  <div className="w-64">
                    <FantasyCard
                      power={opponentPower || undefined}
                      deckBackUrl={selectedDeck.imageUrl}
                      isRevealed={cardsRevealed}
                      isLoser={cardsRevealed && opponentPower !== null && playerPower !== null ? opponentPower < playerPower : undefined}
                      isWinner={cardsRevealed && opponentPower !== null && playerPower !== null ? opponentPower > playerPower : undefined}
                      deckType={selectedDeck.id}
                    />
                  </div>
                </div>
              </div>

              <BattleProgress
                results={roundResults}
                playerWins={playerWins}
                opponentWins={opponentWins}
                essenceWon={essenceWon}
              />

              <div className="text-center">
                <h2 className="font-display text-3xl font-bold mb-4 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
                  Your Power
                </h2>
                <div className="flex justify-center">
                  <div className="w-64">
                    <FantasyCard
                      power={playerPower || undefined}
                      deckBackUrl={selectedDeck.imageUrl}
                      isRevealed={cardsRevealed}
                      isWinner={cardsRevealed && playerPower !== null && opponentPower !== null ? playerPower > opponentPower : undefined}
                      isLoser={cardsRevealed && playerPower !== null && opponentPower !== null ? playerPower < opponentPower : undefined}
                      deckType={selectedDeck.id}
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-center">
                {!roundComplete && (
                  <Button
                    size="lg"
                    onClick={handleDrawCards}
                    disabled={!!playerPower}
                    className="px-16 text-lg font-display shadow-[0_0_20px_rgba(168,85,247,0.4)]"
                    data-testid="button-draw-cards"
                  >
                    <Sparkles className="w-5 h-5 mr-2" />
                    DRAW CARDS
                  </Button>
                )}
                {roundComplete && (
                  <Button
                    size="lg"
                    onClick={handleNextRound}
                    className="px-16 text-lg font-display shadow-[0_0_20px_rgba(168,85,247,0.4)]"
                    data-testid="button-next-round"
                  >
                    {currentRound < totalRounds ? (
                      <>
                        <RefreshCw className="w-5 h-5 mr-2" />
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
      </div>

      <VictoryModal
        isOpen={gameState === "victory"}
        playerWins={playerWins}
        opponentWins={opponentWins}
        totalPayout={essenceWon}
        onReturnToArena={handleReturnToArena}
        onChangeDeck={handleChangeDeck}
      />
    </div>
  );
}
