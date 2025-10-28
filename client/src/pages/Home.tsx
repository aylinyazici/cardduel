import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { RefreshCw, Sparkles, Flame, Star, Moon, Minus, Plus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import BattleHeader from "@/components/BattleHeader";
import FantasyCard from "@/components/FantasyCard";
import BattleProgress from "@/components/BattleProgress";
import VictoryModal from "@/components/VictoryModal";

import elementalDeck from "@assets/generated_images/Elemental_fantasy_deck_back_74677378.png";
import celestialDeck from "@assets/generated_images/Celestial_fantasy_deck_back_2e7bf2ee.png";
import shadowDeck from "@assets/generated_images/Shadow_fantasy_deck_back_0bac402c.png";
import arenaBackground from "@assets/generated_images/Fantasy_battle_arena_background_9563a7b9.png";

type GameState = "setup" | "searching" | "battle" | "victory";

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

const ESSENCE_AMOUNTS = [5, 10, 25, 50, 100, 250];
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
      setGameState("searching");
      
      setTimeout(() => {
        setGameState("battle");
        setCurrentRound(1);
        setPlayerWins(0);
        setOpponentWins(0);
        setEssenceWon(0);
        setRoundResults([]);
        startNewRound();
      }, 3000);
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

  const adjustWager = (delta: number) => {
    const newWager = Math.max(5, Math.min(essence, currentWager + delta));
    setCurrentWager(newWager);
  };

  return (
    <div 
      className="min-h-screen flex flex-col bg-background relative overflow-hidden"
      style={{
        backgroundImage: gameState !== "setup" ? `url(${arenaBackground})` : "none",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      {gameState !== "setup" && (
        <div className="absolute inset-0 bg-background/70 backdrop-blur-sm"></div>
      )}

      <div className="relative z-10 flex flex-col h-screen">
        <BattleHeader
          essence={essence}
          currentWager={gameState === "battle" ? currentWager : 0}
          currentRound={currentRound}
          totalRounds={gameState === "battle" ? totalRounds : 0}
          deckName={selectedDeck?.name}
          deckIcon={selectedDeck?.icon}
        />

        <main className="flex-1 relative overflow-hidden">
          <AnimatePresence mode="wait">
            {gameState === "setup" && (
              <motion.div
                key="setup"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 flex flex-col"
              >
                <div className="flex-1 flex items-center justify-center px-8 py-12">
                  <div className="w-full max-w-7xl">
                    <div className="text-center mb-12">
                      <h1 className="font-display text-6xl font-bold mb-4" data-testid="text-game-title">
                        Fantasy Card Battle Arena
                      </h1>
                      <p className="text-xl text-muted-foreground font-serif italic">
                        Choose Your Mystical Deck
                      </p>
                    </div>

                    <div className="grid grid-cols-3 gap-12 perspective-1000">
                      {DECKS.map((deck, index) => {
                        const Icon = deck.icon;
                        return (
                          <motion.div
                            key={deck.id}
                            initial={{ y: -100, opacity: 0, rotateX: 20 }}
                            animate={{ y: 0, opacity: 1, rotateX: 0 }}
                            transition={{ delay: index * 0.15, type: "spring" }}
                            className="relative"
                            style={{ transformStyle: "preserve-3d" }}
                          >
                            <Card
                              className={`p-8 cursor-pointer transition-all duration-300 transform hover:scale-105 hover:shadow-2xl ${
                                selectedDeck?.id === deck.id 
                                  ? "ring-4 ring-primary shadow-[0_0_40px_rgba(168,85,247,0.6)]" 
                                  : "hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
                              }`}
                              onClick={() => setSelectedDeck(deck)}
                              data-testid={`card-deck-${deck.id}`}
                              style={{
                                transform: selectedDeck?.id === deck.id ? "translateY(-20px)" : "translateY(0)",
                              }}
                            >
                              <div className="flex flex-col items-center gap-6">
                                <div className="w-full aspect-[3/4] rounded-md overflow-hidden bg-muted shadow-xl">
                                  <img
                                    src={deck.imageUrl}
                                    alt={`${deck.name} deck`}
                                    className="w-full h-full object-cover"
                                    data-testid={`img-deck-${deck.id}`}
                                  />
                                </div>
                                <div className="flex items-center gap-3">
                                  <Icon className="w-6 h-6 text-primary" />
                                  <h3 className="font-display text-3xl font-bold" data-testid={`text-deck-name-${deck.id}`}>
                                    {deck.name}
                                  </h3>
                                </div>
                                <p className="text-base text-muted-foreground text-center font-serif italic" data-testid={`text-deck-description-${deck.id}`}>
                                  {deck.description}
                                </p>
                              </div>
                            </Card>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {selectedDeck && (
                  <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="border-t border-border bg-card/95 backdrop-blur-md"
                  >
                    <div className="max-w-7xl mx-auto px-8 py-8">
                      <div className="flex items-center justify-between gap-12">
                        <div className="flex-1">
                          <h3 className="font-display text-2xl font-bold mb-4">Place Your Wager</h3>
                          <div className="flex items-center gap-6">
                            <Button
                              size="icon"
                              variant="outline"
                              onClick={() => adjustWager(-5)}
                              disabled={currentWager <= 5}
                              className="h-12 w-12"
                              data-testid="button-decrease-wager"
                            >
                              <Minus className="w-5 h-5" />
                            </Button>
                            <div className="text-center">
                              <div className="font-mono text-5xl font-bold text-primary" data-testid="text-current-wager">
                                {currentWager}
                              </div>
                              <p className="text-xs text-muted-foreground mt-1">Soul Essence</p>
                            </div>
                            <Button
                              size="icon"
                              variant="outline"
                              onClick={() => adjustWager(5)}
                              disabled={currentWager >= essence}
                              className="h-12 w-12"
                              data-testid="button-increase-wager"
                            >
                              <Plus className="w-5 h-5" />
                            </Button>
                          </div>
                        </div>

                        <div className="flex-1">
                          <p className="text-sm text-muted-foreground mb-3 text-center">Quick Wager</p>
                          <div className="grid grid-cols-6 gap-2">
                            {ESSENCE_AMOUNTS.map((amount) => (
                              <Button
                                key={amount}
                                variant="secondary"
                                onClick={() => setCurrentWager(Math.min(amount, essence))}
                                disabled={amount > essence}
                                className="font-mono font-bold"
                                data-testid={`button-essence-${amount}`}
                              >
                                {amount}
                              </Button>
                            ))}
                          </div>
                        </div>

                        <div className="flex-shrink-0">
                          <Button
                            size="lg"
                            onClick={handleStartBattle}
                            disabled={currentWager <= 0 || currentWager > essence}
                            className="px-16 py-6 text-xl font-display shadow-[0_0_30px_rgba(168,85,247,0.5)]"
                            data-testid="button-start-battle"
                          >
                            Enter Battle Arena
                          </Button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            )}

            {gameState === "searching" && (
              <motion.div
                key="searching"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <div className="text-center space-y-8">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  >
                    <Sparkles className="w-24 h-24 text-primary mx-auto" />
                  </motion.div>
                  <h2 className="font-display text-5xl font-bold" data-testid="text-searching">
                    Searching for Opponent...
                  </h2>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 2.5 }}
                    className="h-2 bg-primary rounded-full max-w-md mx-auto"
                  ></motion.div>
                </div>
              </motion.div>
            )}

            {gameState === "battle" && selectedDeck && (
              <motion.div
                key="battle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute inset-0 flex flex-col p-8"
              >
                <div className="flex-1 flex flex-col justify-between max-w-7xl mx-auto w-full">
                  <div className="text-center">
                    <h2 className="font-display text-2xl font-bold mb-8 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
                      Opponent's Power
                    </h2>
                    <div className="flex justify-center">
                      <motion.div
                        initial={{ y: -100, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ type: "spring" }}
                        className="w-64"
                      >
                        <FantasyCard
                          power={opponentPower || undefined}
                          deckBackUrl={selectedDeck.imageUrl}
                          isRevealed={cardsRevealed}
                          isLoser={cardsRevealed && opponentPower !== null && playerPower !== null ? opponentPower < playerPower : undefined}
                          isWinner={cardsRevealed && opponentPower !== null && playerPower !== null ? opponentPower > playerPower : undefined}
                          deckType={selectedDeck.id}
                        />
                      </motion.div>
                    </div>
                  </div>

                  <div className="my-8">
                    <BattleProgress
                      results={roundResults}
                      playerWins={playerWins}
                      opponentWins={opponentWins}
                      essenceWon={essenceWon}
                    />
                  </div>

                  <div className="text-center">
                    <h2 className="font-display text-2xl font-bold mb-8 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
                      Your Power
                    </h2>
                    <div className="flex justify-center">
                      <motion.div
                        initial={{ y: 100, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ type: "spring" }}
                        className="w-64"
                      >
                        <FantasyCard
                          power={playerPower || undefined}
                          deckBackUrl={selectedDeck.imageUrl}
                          isRevealed={cardsRevealed}
                          isWinner={cardsRevealed && playerPower !== null && opponentPower !== null ? playerPower > opponentPower : undefined}
                          isLoser={cardsRevealed && playerPower !== null && opponentPower !== null ? playerPower < opponentPower : undefined}
                          deckType={selectedDeck.id}
                        />
                      </motion.div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-center mt-8">
                  {!roundComplete && (
                    <Button
                      size="lg"
                      onClick={handleDrawCards}
                      disabled={!!playerPower}
                      className="px-20 py-6 text-2xl font-display shadow-[0_0_30px_rgba(168,85,247,0.6)]"
                      data-testid="button-draw-cards"
                    >
                      <Sparkles className="w-6 h-6 mr-3" />
                      DRAW CARDS
                    </Button>
                  )}
                  {roundComplete && (
                    <Button
                      size="lg"
                      onClick={handleNextRound}
                      className="px-20 py-6 text-2xl font-display shadow-[0_0_30px_rgba(168,85,247,0.6)]"
                      data-testid="button-next-round"
                    >
                      {currentRound < totalRounds ? (
                        <>
                          <RefreshCw className="w-6 h-6 mr-3" />
                          Next Round
                        </>
                      ) : (
                        "View Results"
                      )}
                    </Button>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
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
