import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { RefreshCw, Sparkles, Flame, Star, Moon, Minus, Plus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import BattleHeader from "@/components/BattleHeader";
import FantasyCard from "@/components/FantasyCard";
import BattleProgress from "@/components/BattleProgress";
import VictoryModal from "@/components/VictoryModal";

import cardClashLogo from "@assets/generated_images/Card_Clash_compact_header_logo_f574e334.png";
import elementalDeck from "@assets/generated_images/Elemental_Fire_deck_back_design_d5695981.png";
import celestialDeck from "@assets/generated_images/Celestial_Oracle_deck_back_design_9a096d88.png";
import shadowDeck from "@assets/generated_images/Shadow_Realm_deck_back_design_936d16bd.png";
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
  const [roundResults, setRoundResults] = useState<Array<{ round: number; playerWon: boolean; roundEarnings: number }>>([]);
  
  const [playerPower, setPlayerPower] = useState<number | null>(null);
  const [opponentPower, setOpponentPower] = useState<number | null>(null);
  const [cardsRevealed, setCardsRevealed] = useState(false);
  const [roundComplete, setRoundComplete] = useState(false);
  const [showWinAnimation, setShowWinAnimation] = useState(false);
  const [lastRoundEarnings, setLastRoundEarnings] = useState(0);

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
    setShowWinAnimation(false);
    setLastRoundEarnings(0);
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
          let roundEarnings = 0;
          
          if (playerWon) {
            setPlayerWins(prev => prev + 1);
            roundEarnings = Math.floor(currentWager * 0.5);
            setEssenceWon(prev => prev + roundEarnings);
            setLastRoundEarnings(roundEarnings);
            setShowWinAnimation(true);
            
            setTimeout(() => {
              setShowWinAnimation(false);
            }, 2000);
          } else {
            setOpponentWins(prev => prev + 1);
          }
          
          setRoundResults(prev => [...prev, { round: currentRound, playerWon, roundEarnings }]);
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
    <div className="min-h-screen w-full bg-background flex items-center justify-center overflow-hidden">
      {/* 16:9 aspect ratio container - NO SCROLLING */}
      <div 
        className="relative bg-background shadow-2xl overflow-hidden"
        style={{
          width: "100vw",
          height: "100vh",
          maxWidth: "177.78vh",
          maxHeight: "56.25vw",
          aspectRatio: "16/9",
          backgroundImage: gameState !== "setup" ? `url(${arenaBackground})` : "none",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {gameState !== "setup" && (
          <div className="absolute inset-0 bg-background/70 backdrop-blur-sm"></div>
        )}

        <div className="relative z-10 flex flex-col h-full">
          {/* Header with small logo or battle header */}
          {gameState === "setup" ? (
            <div className="flex items-center justify-between px-8 py-4 border-b border-primary/20 bg-gradient-to-b from-card/80 to-transparent">
              <img 
                src={cardClashLogo} 
                alt="Card Clash" 
                className="h-12 w-auto drop-shadow-[0_0_20px_rgba(168,85,247,0.5)]"
                data-testid="img-card-clash-logo"
              />
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">Soul Essence</p>
                  <p className="font-mono text-2xl font-bold text-primary" data-testid="text-essence-balance">{essence}</p>
                </div>
                <Sparkles className="w-8 h-8 text-primary" />
              </div>
            </div>
          ) : (
            <BattleHeader
              essence={essence}
              currentWager={gameState === "battle" ? currentWager : 0}
              currentRound={currentRound}
              totalRounds={gameState === "battle" ? totalRounds : 0}
              deckName={selectedDeck?.name}
              deckIcon={selectedDeck?.icon}
            />
          )}

          <main className="flex-1 relative overflow-hidden">
            <AnimatePresence mode="wait">
              {gameState === "setup" && (
                <motion.div
                  key="setup"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-full flex flex-col"
                >
                  {/* Main content area - decks and betting in one view */}
                  <div className="flex-1 flex flex-col justify-between px-8 py-6">
                    {/* 3D Deck Boxes - Compact */}
                    <div className="flex-1 flex items-center justify-center">
                      <div className="grid grid-cols-3 gap-8 max-w-5xl w-full" style={{ perspective: "1500px" }}>
                        {DECKS.map((deck, index) => {
                          const Icon = deck.icon;
                          const isSelected = selectedDeck?.id === deck.id;
                          
                          return (
                            <motion.div
                              key={deck.id}
                              initial={{ y: -100, opacity: 0, rotateX: 20 }}
                              animate={{ 
                                y: 0, 
                                opacity: 1, 
                                rotateX: 0,
                              }}
                              whileHover={{
                                y: -15,
                                rotateX: -5,
                                transition: { duration: 0.3 }
                              }}
                              transition={{ 
                                delay: index * 0.15, 
                                type: "spring",
                                stiffness: 100,
                                damping: 15
                              }}
                              className="relative group cursor-pointer"
                              style={{ 
                                transformStyle: "preserve-3d",
                              }}
                              onClick={() => setSelectedDeck(deck)}
                              data-testid={`card-deck-${deck.id}`}
                            >
                              {/* 3D Deck Box Effect - 6 stacked cards for compact view */}
                              <div className="relative">
                                {[...Array(6)].map((_, i) => (
                                  <div
                                    key={i}
                                    className="absolute inset-0 rounded-lg bg-gradient-to-br from-card to-card/80 border-2 border-border/30 shadow-xl"
                                    style={{
                                      transform: `translateZ(-${(i + 1) * 1.5}px) translateY(${i * 0.8}px)`,
                                      opacity: 1 - (i * 0.12),
                                    }}
                                  ></div>
                                ))}
                                
                                {/* Front card with image */}
                                <Card
                                  className={`relative transition-all duration-500 ${
                                    isSelected
                                      ? "ring-4 ring-primary shadow-[0_0_40px_rgba(168,85,247,0.8),0_25px_50px_rgba(0,0,0,0.6)]" 
                                      : "shadow-[0_20px_50px_rgba(0,0,0,0.5)] group-hover:shadow-[0_25px_60px_rgba(0,0,0,0.7)]"
                                  }`}
                                  style={{
                                    transform: isSelected 
                                      ? "translateZ(15px) translateY(-20px)" 
                                      : "translateZ(0px) translateY(0)",
                                    transformStyle: "preserve-3d",
                                  }}
                                >
                                  <div className="p-4">
                                    <div className="flex flex-col items-center gap-3">
                                      {/* Deck image */}
                                      <div className="relative w-full aspect-[3/4] rounded-md overflow-hidden bg-muted shadow-xl">
                                        <img
                                          src={deck.imageUrl}
                                          alt={`${deck.name} deck`}
                                          className="w-full h-full object-cover"
                                          data-testid={`img-deck-${deck.id}`}
                                        />
                                      </div>
                                      
                                      <div className="flex items-center gap-2">
                                        <Icon className="w-5 h-5 text-primary" />
                                        <h3 className="font-display text-lg font-bold" data-testid={`text-deck-name-${deck.id}`}>
                                          {deck.name}
                                        </h3>
                                      </div>
                                      <p className="text-xs text-muted-foreground text-center font-serif italic leading-tight" data-testid={`text-deck-description-${deck.id}`}>
                                        {deck.description}
                                      </p>
                                    </div>
                                  </div>
                                </Card>
                              </div>
                            </motion.div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Betting controls - integrated into layout (not fixed) */}
                    <AnimatePresence>
                      {selectedDeck && (
                        <motion.div
                          initial={{ y: 100, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          exit={{ y: 100, opacity: 0 }}
                          transition={{ type: "spring", damping: 20 }}
                          className="border-t-2 border-primary/30 bg-gradient-to-t from-card/95 to-card/80 backdrop-blur-lg py-6"
                        >
                          <div className="grid grid-cols-3 gap-8 items-center max-w-5xl mx-auto">
                            {/* Wager adjustment */}
                            <div className="flex flex-col gap-2">
                              <h3 className="font-display text-lg font-bold text-center">Place Your Wager</h3>
                              <div className="flex items-center justify-center gap-4">
                                <Button
                                  size="icon"
                                  variant="outline"
                                  onClick={() => adjustWager(-5)}
                                  disabled={currentWager <= 5}
                                  data-testid="button-decrease-wager"
                                >
                                  <Minus className="w-4 h-4" />
                                </Button>
                                <div className="text-center min-w-[120px]">
                                  <div className="font-mono text-3xl font-bold text-primary" data-testid="text-current-wager">
                                    {currentWager}
                                  </div>
                                  <p className="text-xs text-muted-foreground uppercase tracking-wider">Soul Essence</p>
                                </div>
                                <Button
                                  size="icon"
                                  variant="outline"
                                  onClick={() => adjustWager(5)}
                                  disabled={currentWager >= essence}
                                  data-testid="button-increase-wager"
                                >
                                  <Plus className="w-4 h-4" />
                                </Button>
                              </div>
                            </div>

                            {/* Quick wager buttons */}
                            <div className="flex flex-col gap-2">
                              <p className="text-xs text-muted-foreground text-center uppercase tracking-wider">Quick Wager</p>
                              <div className="grid grid-cols-6 gap-1.5">
                                {ESSENCE_AMOUNTS.map((amount) => (
                                  <Button
                                    key={amount}
                                    variant="secondary"
                                    size="sm"
                                    onClick={() => setCurrentWager(Math.min(amount, essence))}
                                    disabled={amount > essence}
                                    className="font-mono font-bold text-xs px-2"
                                    data-testid={`button-essence-${amount}`}
                                  >
                                    {amount}
                                  </Button>
                                ))}
                              </div>
                            </div>

                            {/* Start battle button */}
                            <div className="flex justify-center">
                              <Button
                                size="lg"
                                onClick={handleStartBattle}
                                disabled={currentWager <= 0 || currentWager > essence}
                                className="px-12 py-5 text-lg font-display shadow-[0_0_30px_rgba(168,85,247,0.6)] hover:shadow-[0_0_40px_rgba(168,85,247,0.8)]"
                                data-testid="button-start-battle"
                              >
                                <Sparkles className="w-5 h-5 mr-2" />
                                Enter Battle
                              </Button>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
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
                  <div className="text-center space-y-12">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    >
                      <Sparkles className="w-32 h-32 text-primary mx-auto drop-shadow-[0_0_30px_rgba(168,85,247,0.8)]" />
                    </motion.div>
                    <h2 className="font-display text-6xl font-bold drop-shadow-[0_4px_12px_rgba(0,0,0,0.9)]" data-testid="text-searching">
                      Searching for Opponent...
                    </h2>
                    <div className="max-w-2xl mx-auto">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 2.5 }}
                        className="h-3 bg-primary rounded-full shadow-[0_0_20px_rgba(168,85,247,0.8)]"
                      ></motion.div>
                    </div>
                  </div>
                </motion.div>
              )}

              {gameState === "battle" && selectedDeck && (
                <motion.div
                  key="battle"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute inset-0 flex flex-col"
                >
                  {/* Full-width table battle layout */}
                  <div className="flex-1 flex flex-col justify-between w-full px-12 py-8">
                    {/* Opponent zone (top of table) */}
                    <div className="text-center">
                      <h2 className="font-display text-2xl font-bold mb-8 drop-shadow-[0_3px_10px_rgba(0,0,0,0.9)] text-white">
                        Opponent's Power
                      </h2>
                      <div className="flex justify-center">
                        <motion.div
                          initial={{ y: -150, opacity: 0, rotateX: -20 }}
                          animate={{ y: 0, opacity: 1, rotateX: 0 }}
                          transition={{ type: "spring", stiffness: 100 }}
                          className="w-56"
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

                    {/* Center table - battle progress */}
                    <div className="my-6 max-w-4xl mx-auto w-full">
                      <BattleProgress
                        results={roundResults}
                        playerWins={playerWins}
                        opponentWins={opponentWins}
                        essenceWon={essenceWon}
                      />
                    </div>

                    {/* Player zone (bottom of table) with win animation */}
                    <div className="text-center relative">
                      <h2 className="font-display text-2xl font-bold mb-8 drop-shadow-[0_3px_10px_rgba(0,0,0,0.9)] text-white">
                        Your Power
                      </h2>
                      <div className="flex justify-center">
                        <motion.div
                          initial={{ y: 150, opacity: 0, rotateX: 20 }}
                          animate={{ y: 0, opacity: 1, rotateX: 0 }}
                          transition={{ type: "spring", stiffness: 100 }}
                          className="w-56 relative"
                        >
                          {/* Win animation */}
                          <AnimatePresence>
                            {showWinAnimation && (
                              <>
                                <motion.div
                                  initial={{ scale: 0.8, opacity: 0 }}
                                  animate={{ scale: 1.1, opacity: 1 }}
                                  exit={{ scale: 1, opacity: 0 }}
                                  transition={{ duration: 0.5 }}
                                  className="absolute inset-0 border-8 border-green-500 rounded-lg shadow-[0_0_40px_rgba(34,197,94,0.8)] z-10 pointer-events-none"
                                ></motion.div>
                                <motion.div
                                  initial={{ y: -20, opacity: 0, scale: 0.5 }}
                                  animate={{ y: -80, opacity: 1, scale: 1.2 }}
                                  exit={{ y: -100, opacity: 0 }}
                                  transition={{ duration: 1.5, ease: "easeOut" }}
                                  className="absolute top-0 left-1/2 -translate-x-1/2 z-20 pointer-events-none"
                                >
                                  <div className="font-display text-4xl font-bold text-green-400 drop-shadow-[0_0_20px_rgba(34,197,94,0.9)]">
                                    +${lastRoundEarnings}
                                  </div>
                                </motion.div>
                              </>
                            )}
                          </AnimatePresence>
                          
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

                  {/* Fixed bottom action bar */}
                  <div className="fixed bottom-0 left-0 right-0 flex justify-center py-8 bg-gradient-to-t from-background/95 via-background/90 to-transparent backdrop-blur-md border-t border-primary/20" style={{ zIndex: 50 }}>
                    {!roundComplete && (
                      <Button
                        size="lg"
                        onClick={handleDrawCards}
                        disabled={!!playerPower}
                        className="px-20 py-6 text-2xl font-display shadow-[0_0_40px_rgba(168,85,247,0.7)] hover:shadow-[0_0_60px_rgba(168,85,247,0.9)]"
                        data-testid="button-draw-cards"
                      >
                        <Sparkles className="w-7 h-7 mr-3" />
                        DRAW CARDS
                      </Button>
                    )}
                    {roundComplete && (
                      <Button
                        size="lg"
                        onClick={handleNextRound}
                        className="px-20 py-6 text-2xl font-display shadow-[0_0_40px_rgba(168,85,247,0.7)] hover:shadow-[0_0_60px_rgba(168,85,247,0.9)]"
                        data-testid="button-next-round"
                      >
                        {currentRound < totalRounds ? (
                          <>
                            <RefreshCw className="w-7 h-7 mr-3" />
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
    </div>
  );
}
