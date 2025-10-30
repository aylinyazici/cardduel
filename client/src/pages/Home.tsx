import { useState, useEffect, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Sparkles, Minus, Plus, Settings } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import BattleHeader from "@/components/BattleHeader";
import FantasyCard from "@/components/FantasyCard";
import BattleProgress from "@/components/BattleProgress";
import VictoryModal from "@/components/VictoryModal";
import ImageUploader from "@/components/ImageUploader";

import cardClashLogo from "@assets/logo_1761669205177.png";
import deck1 from "@assets/deck 1_1761669196097.png";
import deck2 from "@assets/deck 2_1761669201158.png";
import deck3 from "@assets/deck 3_1761669203227.png";
import woodenBackground from "@assets/background_1761669193656.jpg";
import playerAvatar from "@assets/generated_images/Player_hero_portrait_fantasy_1a9202d7.png";
import opponentAvatars from "@assets/generated_images/Opponent_villain_portraits_collection_977e0dd7.png";

type GameState = "setup" | "searching" | "battle" | "victory";

interface Deck {
  id: string;
  name: string;
  imageUrl: string;
}

const DECKS: Deck[] = [
  {
    id: "deck1",
    name: "Deck 1",
    imageUrl: deck1,
  },
  {
    id: "deck2",
    name: "Deck 2",
    imageUrl: deck2,
  },
  {
    id: "deck3",
    name: "Deck 3",
    imageUrl: deck3,
  },
];

const BET_AMOUNTS = [5, 10, 25, 50, 100, 250];
const generatePower = () => Math.floor(Math.random() * 100) + 1;

// Fantasy opponent names for searching animation
const OPPONENT_NAMES = [
  "Shadow Wizard",
  "Mystic Knight",
  "Dark Sorcerer",
  "Storm Mage",
  "Fire Warlock",
  "Ice Queen",
  "Thunder Lord",
  "Chaos Druid",
  "Arcane Master",
  "Rune Keeper",
  "Crystal Sage",
  "Void Walker",
  "Phoenix Rider",
  "Dragon Tamer",
  "Soul Reaper"
];

export default function Home() {
  const [gameState, setGameState] = useState<GameState>("setup");
  const [selectedDeck, setSelectedDeck] = useState<Deck | null>(null);
  const [credits, setCredits] = useState(1000);
  const [currentBet, setCurrentBet] = useState(25);
  const [currentRound, setCurrentRound] = useState(0);
  const [totalRounds] = useState(10);
  const [playerWins, setPlayerWins] = useState(0);
  const [opponentWins, setOpponentWins] = useState(0);
  const [creditsWon, setCreditsWon] = useState(0);
  const [roundResults, setRoundResults] = useState<Array<{ round: number; playerWon: boolean; roundEarnings: number }>>([]);
  
  const [playerPower, setPlayerPower] = useState<number | null>(null);
  const [opponentPower, setOpponentPower] = useState<number | null>(null);
  const [cardsRevealed, setCardsRevealed] = useState(false);
  const [showWinAnimation, setShowWinAnimation] = useState(false);
  const [lastRoundEarnings, setLastRoundEarnings] = useState(0);
  const [selectedOpponent, setSelectedOpponent] = useState<string>("");
  const [wheelOffset, setWheelOffset] = useState(0);

  // Custom image states (persisted)
  const [customLogo, setCustomLogo] = useState<string | null>(null);
  const [customDeck1, setCustomDeck1] = useState<string | null>(null);
  const [customDeck2, setCustomDeck2] = useState<string | null>(null);
  const [customDeck3, setCustomDeck3] = useState<string | null>(null);
  const [customBackground, setCustomBackground] = useState<string | null>(null);
  
  // Temporary image states (for dialog editing)
  const [tempLogo, setTempLogo] = useState<string | null>(null);
  const [tempDeck1, setTempDeck1] = useState<string | null>(null);
  const [tempDeck2, setTempDeck2] = useState<string | null>(null);
  const [tempDeck3, setTempDeck3] = useState<string | null>(null);
  const [tempBackground, setTempBackground] = useState<string | null>(null);
  
  const [settingsOpen, setSettingsOpen] = useState(false);

  // Stable particle positions for searching screen (prevents re-render jitter)
  const particles = useMemo(() => {
    return [...Array(20)].map(() => ({
      startX: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1920),
      startY: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1080),
      endX: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1920),
      endY: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1080),
      duration: 3 + Math.random() * 2,
    }));
  }, []); // Empty dependency array ensures particles are only created once

  // Load custom images from localStorage on mount
  useEffect(() => {
    const savedLogo = localStorage.getItem("customLogo");
    const savedDeck1 = localStorage.getItem("customDeck1");
    const savedDeck2 = localStorage.getItem("customDeck2");
    const savedDeck3 = localStorage.getItem("customDeck3");
    const savedBackground = localStorage.getItem("customBackground");
    
    if (savedLogo) setCustomLogo(savedLogo);
    if (savedDeck1) setCustomDeck1(savedDeck1);
    if (savedDeck2) setCustomDeck2(savedDeck2);
    if (savedDeck3) setCustomDeck3(savedDeck3);
    if (savedBackground) setCustomBackground(savedBackground);
  }, []);

  // Opponent spinning wheel animation when searching - FPS independent
  useEffect(() => {
    if (gameState === "searching") {
      let animationId: number;
      const totalDuration = 2500; // Total animation time in ms
      const startTime = performance.now();
      const totalDistance = 3000; // Total pixels to travel
      
      const animateWheel = (currentTime: number) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / totalDuration, 1);
        
        // Ease out cubic for deceleration
        const easeOut = 1 - Math.pow(1 - progress, 3);
        
        // Calculate offset based on time, not frames (FPS independent)
        const currentOffset = totalDistance * easeOut;
        setWheelOffset(currentOffset);
        
        // Update selected opponent based on wheel position
        const itemHeight = 224; // Height of each opponent slot (56px card height × 4)
        const currentIndex = Math.floor(currentOffset / itemHeight) % OPPONENT_NAMES.length;
        setSelectedOpponent(OPPONENT_NAMES[currentIndex]);
        
        // Continue animation if not done
        if (progress < 1) {
          animationId = requestAnimationFrame(animateWheel);
        }
      };
      
      // Start the animation
      animationId = requestAnimationFrame(animateWheel);
      
      return () => {
        if (animationId) cancelAnimationFrame(animationId);
      };
    } else {
      // Reset when not searching
      setWheelOffset(0);
      setSelectedOpponent("");
    }
  }, [gameState]);

  // Initialize temp state when dialog opens
  const handleOpenSettings = (open: boolean) => {
    if (open) {
      setTempLogo(customLogo);
      setTempDeck1(customDeck1);
      setTempDeck2(customDeck2);
      setTempDeck3(customDeck3);
      setTempBackground(customBackground);
    }
    setSettingsOpen(open);
  };

  // Save changes permanently
  const handleSaveImages = () => {
    // Save to state
    setCustomLogo(tempLogo);
    setCustomDeck1(tempDeck1);
    setCustomDeck2(tempDeck2);
    setCustomDeck3(tempDeck3);
    setCustomBackground(tempBackground);
    
    // Save to localStorage
    if (tempLogo) localStorage.setItem("customLogo", tempLogo);
    else localStorage.removeItem("customLogo");
    
    if (tempDeck1) localStorage.setItem("customDeck1", tempDeck1);
    else localStorage.removeItem("customDeck1");
    
    if (tempDeck2) localStorage.setItem("customDeck2", tempDeck2);
    else localStorage.removeItem("customDeck2");
    
    if (tempDeck3) localStorage.setItem("customDeck3", tempDeck3);
    else localStorage.removeItem("customDeck3");
    
    if (tempBackground) localStorage.setItem("customBackground", tempBackground);
    else localStorage.removeItem("customBackground");
    
    // Close dialog
    setSettingsOpen(false);
  };

  // Get actual images to use (custom or default)
  const actualLogo = customLogo || cardClashLogo;
  const actualDeck1 = customDeck1 || deck1;
  const actualDeck2 = customDeck2 || deck2;
  const actualDeck3 = customDeck3 || deck3;
  const actualBackground = customBackground || woodenBackground;

  // Update DECKS array with custom images
  const actualDecks: Deck[] = [
    {
      id: "deck1",
      name: "Deck 1",
      imageUrl: actualDeck1,
    },
    {
      id: "deck2",
      name: "Deck 2",
      imageUrl: actualDeck2,
    },
    {
      id: "deck3",
      name: "Deck 3",
      imageUrl: actualDeck3,
    },
  ];

  const handleStartBattle = () => {
    if (selectedDeck && currentBet > 0 && currentBet <= credits) {
      setCredits(credits - currentBet);
      setGameState("searching");
      
      // Wheel spins for 2500ms, then show matched opponent for 2000ms before battle
      setTimeout(() => {
        setGameState("battle");
        setCurrentRound(1);
        setPlayerWins(0);
        setOpponentWins(0);
        setCreditsWon(0);
        setRoundResults([]);
        startNewRound();
      }, 4500);
    }
  };

  const startNewRound = () => {
    setPlayerPower(null);
    setOpponentPower(null);
    setCardsRevealed(false);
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
            roundEarnings = Math.round(currentBet * 0.5);
            setCreditsWon(prev => {
              const newTotal = prev + roundEarnings;
              
              // Auto-advance to next round after 2 seconds
              setTimeout(() => {
                if (currentRound < totalRounds) {
                  setCurrentRound(currentRound + 1);
                  startNewRound();
                } else {
                  // Use functional update to include all winnings
                  setCredits(c => c + newTotal);
                  setGameState("victory");
                }
              }, 2000);
              
              return newTotal;
            });
            setLastRoundEarnings(roundEarnings);
            setShowWinAnimation(true);
            
            setTimeout(() => {
              setShowWinAnimation(false);
            }, 2000);
          } else {
            setOpponentWins(prev => prev + 1);
            
            // Auto-advance to next round after 2 seconds (for losses too)
            setTimeout(() => {
              if (currentRound < totalRounds) {
                setCurrentRound(currentRound + 1);
                startNewRound();
              } else {
                setCredits(c => c + creditsWon);
                setGameState("victory");
              }
            }, 2000);
          }
          
          setRoundResults(prev => [...prev, { round: currentRound, playerWon, roundEarnings }]);
        }, 1000);
      }, 100);
    }
  };

  const handleReturnToArena = () => {
    setCurrentBet(Math.min(25, credits));
    setGameState("setup");
  };

  const handleChangeDeck = () => {
    setSelectedDeck(null);
    setCurrentBet(Math.min(25, credits));
    setGameState("setup");
  };

  const adjustBet = (delta: number) => {
    const newBet = Math.max(5, Math.min(credits, currentBet + delta));
    setCurrentBet(newBet);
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
          backgroundImage: gameState === "setup" ? `url(${actualBackground})` : `url(${actualBackground})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {gameState !== "setup" && (
          <div className="absolute inset-0 bg-background/60 backdrop-blur-sm"></div>
        )}

        <div className="relative z-10 flex flex-col h-full">
          {/* Header with small logo or battle header */}
          {gameState === "setup" ? (
            <div className="flex items-center justify-between px-8 py-4 border-b border-primary/20 bg-gradient-to-b from-card/80 to-transparent">
              <img 
                src={actualLogo} 
                alt="Card Clash" 
                className="h-12 w-auto drop-shadow-[0_0_20px_rgba(168,85,247,0.5)]"
                data-testid="img-card-clash-logo"
              />
              <div className="flex items-center gap-4">
                <Dialog open={settingsOpen} onOpenChange={handleOpenSettings}>
                  <DialogTrigger asChild>
                    <Button variant="outline" size="icon" data-testid="button-settings">
                      <Settings className="w-4 h-4" />
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle>Customize Images</DialogTitle>
                    </DialogHeader>
                    <div className="grid grid-cols-2 gap-4 py-4">
                      <ImageUploader
                        label="Logo"
                        currentImage={tempLogo || actualLogo}
                        onImageChange={setTempLogo}
                        onReset={() => setTempLogo(null)}
                        aspectRatio="auto"
                      />
                      <ImageUploader
                        label="Background"
                        currentImage={tempBackground || actualBackground}
                        onImageChange={setTempBackground}
                        onReset={() => setTempBackground(null)}
                        aspectRatio="16/9"
                      />
                      <ImageUploader
                        label="Deck 1"
                        currentImage={tempDeck1 || actualDeck1}
                        onImageChange={setTempDeck1}
                        onReset={() => setTempDeck1(null)}
                        aspectRatio="3/4"
                      />
                      <ImageUploader
                        label="Deck 2"
                        currentImage={tempDeck2 || actualDeck2}
                        onImageChange={setTempDeck2}
                        onReset={() => setTempDeck2(null)}
                        aspectRatio="3/4"
                      />
                      <ImageUploader
                        label="Deck 3"
                        currentImage={tempDeck3 || actualDeck3}
                        onImageChange={setTempDeck3}
                        onReset={() => setTempDeck3(null)}
                        aspectRatio="3/4"
                      />
                    </div>
                    <div className="flex items-center justify-end gap-3 pt-4 border-t">
                      <Button 
                        variant="outline" 
                        onClick={() => setSettingsOpen(false)}
                        data-testid="button-cancel"
                      >
                        Cancel
                      </Button>
                      <Button 
                        onClick={handleSaveImages}
                        data-testid="button-save"
                      >
                        Save Changes
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
                <div className="text-right">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">Credits</p>
                  <p className="font-mono text-2xl font-bold text-primary" data-testid="text-credits-balance">{credits}</p>
                </div>
                <Sparkles className="w-8 h-8 text-primary" />
              </div>
            </div>
          ) : (
            <BattleHeader
              essence={credits}
              currentWager={gameState === "battle" ? currentBet : 0}
              currentRound={currentRound}
              totalRounds={gameState === "battle" ? totalRounds : 0}
              deckName={selectedDeck?.name}
            />
          )}

          <main className="flex-1 relative" style={{ overflow: 'clip' }}>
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
                        {actualDecks.map((deck, index) => {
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
                              onClick={() => setSelectedDeck(selectedDeck?.id === deck.id ? null : deck)}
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
                                      
                                      <div className="flex items-center justify-center">
                                        <h3 className="font-display text-xl font-bold" data-testid={`text-deck-name-${deck.id}`}>
                                          {deck.name}
                                        </h3>
                                      </div>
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
                            {/* Bet adjustment */}
                            <div className="flex flex-col gap-2">
                              <h3 className="font-display text-lg font-bold text-center">Place Bet</h3>
                              <div className="flex items-center justify-center gap-4">
                                <Button
                                  size="icon"
                                  variant="outline"
                                  onClick={() => adjustBet(-5)}
                                  disabled={currentBet <= 5}
                                  data-testid="button-decrease-bet"
                                >
                                  <Minus className="w-4 h-4" />
                                </Button>
                                <div className="text-center min-w-[120px]">
                                  <div className="font-mono text-3xl font-bold text-primary" data-testid="text-current-bet">
                                    {currentBet}
                                  </div>
                                  <p className="text-xs text-muted-foreground uppercase tracking-wider">Credits</p>
                                </div>
                                <Button
                                  size="icon"
                                  variant="outline"
                                  onClick={() => adjustBet(5)}
                                  disabled={currentBet >= credits}
                                  data-testid="button-increase-bet"
                                >
                                  <Plus className="w-4 h-4" />
                                </Button>
                              </div>
                            </div>

                            {/* Quick bet buttons */}
                            <div className="flex flex-col gap-2">
                              <p className="text-xs text-muted-foreground text-center uppercase tracking-wider">Quick Bet</p>
                              <div className="grid grid-cols-6 gap-1.5">
                                {BET_AMOUNTS.map((amount) => (
                                  <Button
                                    key={amount}
                                    variant="secondary"
                                    size="sm"
                                    onClick={() => setCurrentBet(Math.min(amount, credits))}
                                    disabled={amount > credits}
                                    className="font-mono font-bold text-xs px-2"
                                    data-testid={`button-bet-${amount}`}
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
                                disabled={currentBet <= 0 || currentBet > credits}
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
                  className="absolute inset-0 flex flex-col items-center justify-center px-8"
                >
                  {/* Animated background particles */}
                  <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    {particles.map((particle, i) => (
                      <motion.div
                        key={i}
                        className="absolute w-2 h-2 bg-primary/20 rounded-full"
                        initial={{
                          x: particle.startX,
                          y: particle.startY,
                        }}
                        animate={{
                          x: particle.endX,
                          y: particle.endY,
                        }}
                        transition={{
                          duration: particle.duration,
                          repeat: Infinity,
                          repeatType: "reverse",
                        }}
                      />
                    ))}
                  </div>

                  {/* Title with glow effect */}
                  <motion.div
                    initial={{ y: -50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ type: "spring", delay: 0.1 }}
                    className="mb-12 text-center relative"
                  >
                    <h2 className="font-display text-5xl font-bold bg-gradient-to-r from-primary via-purple-400 to-primary bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(168,85,247,0.8)]" data-testid="text-searching">
                      Searching for Opponent
                    </h2>
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute inset-0 bg-primary/20 blur-3xl -z-10"
                    />
                  </motion.div>
                  
                  {/* VS Battle Cards Layout */}
                  <div className="flex items-center justify-center gap-24 mb-12">
                    {/* Player Card (Left) */}
                    <motion.div
                      initial={{ x: -200, opacity: 0, rotateY: -90 }}
                      animate={{ x: 0, opacity: 1, rotateY: 0 }}
                      transition={{ type: "spring", stiffness: 80, delay: 0.3 }}
                      className="relative"
                    >
                      {/* Ornate frame */}
                      <div className="relative bg-gradient-to-br from-blue-900/50 via-blue-800/30 to-blue-900/50 p-1 rounded-xl shadow-[0_0_60px_rgba(59,130,246,0.6)] backdrop-blur-sm border-2 border-blue-400/50">
                        <div className="relative bg-gradient-to-br from-slate-900 to-slate-800 rounded-lg p-4">
                          {/* Avatar with ornate border */}
                          <div className="relative mb-3">
                            <motion.div
                              animate={{ 
                                boxShadow: [
                                  "0 0 30px rgba(59,130,246,0.6)",
                                  "0 0 50px rgba(59,130,246,0.9)",
                                  "0 0 30px rgba(59,130,246,0.6)",
                                ]
                              }}
                              transition={{ duration: 2, repeat: Infinity }}
                              className="w-56 h-56 rounded-lg overflow-hidden border-4 border-blue-400"
                            >
                              <img 
                                src={playerAvatar} 
                                alt="Player" 
                                className="w-full h-full object-cover"
                              />
                            </motion.div>
                            {/* Corner decorations */}
                            <div className="absolute -top-2 -left-2 w-4 h-4 border-t-4 border-l-4 border-blue-300"></div>
                            <div className="absolute -top-2 -right-2 w-4 h-4 border-t-4 border-r-4 border-blue-300"></div>
                            <div className="absolute -bottom-2 -left-2 w-4 h-4 border-b-4 border-l-4 border-blue-300"></div>
                            <div className="absolute -bottom-2 -right-2 w-4 h-4 border-b-4 border-r-4 border-blue-300"></div>
                          </div>
                          
                          {/* Name plate */}
                          <div className="bg-gradient-to-r from-blue-600 to-blue-500 rounded-md py-2 px-4 text-center border-2 border-blue-300/50">
                            <div className="font-display text-2xl font-bold text-white drop-shadow-lg">
                              HERO
                            </div>
                            <div className="text-xs text-blue-100 font-medium uppercase tracking-wider">
                              Your Champion
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      {/* Floating glow effect */}
                      <motion.div
                        animate={{ opacity: [0.5, 0.8, 0.5] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="absolute inset-0 bg-blue-500/20 blur-3xl -z-10 rounded-xl"
                      />
                    </motion.div>

                    {/* VS Badge (Center) */}
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: "spring", stiffness: 150, delay: 0.6 }}
                      className="relative z-10"
                    >
                      <motion.div
                        animate={{ 
                          rotate: [0, 5, -5, 0],
                          scale: [1, 1.1, 1]
                        }}
                        transition={{ duration: 3, repeat: Infinity }}
                        className="relative"
                      >
                        <div className="bg-gradient-to-br from-purple-600 via-pink-500 to-purple-600 p-6 rounded-full shadow-[0_0_60px_rgba(168,85,247,1)] border-4 border-yellow-400">
                          <div className="font-display text-6xl font-black text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)]">
                            VS
                          </div>
                        </div>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                          className="absolute inset-0 bg-gradient-to-r from-purple-500/50 to-pink-500/50 blur-2xl -z-10 rounded-full"
                        />
                      </motion.div>
                    </motion.div>

                    {/* Opponent Card (Right) */}
                    <motion.div
                      initial={{ x: 200, opacity: 0, rotateY: 90 }}
                      animate={{ x: 0, opacity: 1, rotateY: 0 }}
                      transition={{ type: "spring", stiffness: 80, delay: 0.3 }}
                      className="relative"
                    >
                      {/* Ornate frame */}
                      <div className="relative bg-gradient-to-br from-red-900/50 via-red-800/30 to-red-900/50 p-1 rounded-xl shadow-[0_0_60px_rgba(239,68,68,0.6)] backdrop-blur-sm border-2 border-red-400/50">
                        <div className="relative bg-gradient-to-br from-slate-900 to-slate-800 rounded-lg p-4">
                          {/* Avatar wheel with ornate border */}
                          <div className="relative mb-3">
                            <motion.div
                              animate={{ 
                                boxShadow: [
                                  "0 0 30px rgba(239,68,68,0.6)",
                                  "0 0 50px rgba(239,68,68,0.9)",
                                  "0 0 30px rgba(239,68,68,0.6)",
                                ]
                              }}
                              transition={{ duration: 2, repeat: Infinity }}
                              className="relative w-56 h-56 rounded-lg overflow-hidden border-4 border-red-400"
                            >
                              {/* Vertical spinning wheel */}
                              <div 
                                className="absolute left-0 right-0 top-0"
                                style={{
                                  transform: `translateY(-${wheelOffset % (OPPONENT_NAMES.length * 224)}px)`,
                                  transition: 'transform 0.05s linear'
                                }}
                              >
                                {[...Array(3)].map((_, copyIndex) => (
                                  <div key={copyIndex}>
                                    {OPPONENT_NAMES.map((name, index) => (
                                      <div
                                        key={`${copyIndex}-${index}`}
                                        className="h-56 flex items-center justify-center"
                                      >
                                        <img 
                                          src={opponentAvatars} 
                                          alt={name}
                                          className="w-full h-full object-cover"
                                          style={{
                                            objectPosition: `${(index % 3) * 50}% ${Math.floor(index / 3) * 50}%`
                                          }}
                                        />
                                      </div>
                                    ))}
                                  </div>
                                ))}
                              </div>
                            </motion.div>
                            {/* Corner decorations */}
                            <div className="absolute -top-2 -left-2 w-4 h-4 border-t-4 border-l-4 border-red-300"></div>
                            <div className="absolute -top-2 -right-2 w-4 h-4 border-t-4 border-r-4 border-red-300"></div>
                            <div className="absolute -bottom-2 -left-2 w-4 h-4 border-b-4 border-l-4 border-red-300"></div>
                            <div className="absolute -bottom-2 -right-2 w-4 h-4 border-b-4 border-r-4 border-red-300"></div>
                          </div>
                          
                          {/* Name plate */}
                          <div className="bg-gradient-to-r from-red-600 to-red-500 rounded-md py-2 px-4 text-center border-2 border-red-300/50 min-h-[4.5rem] flex flex-col justify-center">
                            <div className="font-display text-2xl font-bold text-white drop-shadow-lg uppercase">
                              {selectedOpponent || "???"}
                            </div>
                            <div className="text-xs text-red-100 font-medium uppercase tracking-wider">
                              Dark Challenger
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      {/* Floating glow effect */}
                      <motion.div
                        animate={{ opacity: [0.5, 0.8, 0.5] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="absolute inset-0 bg-red-500/20 blur-3xl -z-10 rounded-xl"
                      />
                    </motion.div>
                  </div>

                  {/* Elegant progress bar */}
                  <div className="max-w-3xl w-full mx-auto">
                    <div className="relative">
                      <div className="h-3 bg-slate-800/50 rounded-full border-2 border-primary/30 overflow-hidden backdrop-blur-sm">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: "100%" }}
                          transition={{ duration: 4.5, ease: "linear" }}
                          className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-red-500 shadow-[0_0_20px_rgba(168,85,247,0.8)] relative overflow-hidden"
                        >
                          <motion.div
                            animate={{ x: ["0%", "100%"] }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                            style={{ width: "30%" }}
                          />
                        </motion.div>
                      </div>
                      {/* Progress label */}
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="text-center mt-3 text-sm font-medium text-muted-foreground"
                      >
                        Matching opponent...
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              )}

              {gameState === "battle" && selectedDeck && (
                <motion.div
                  key="battle"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute inset-0 flex flex-col px-6 py-4 overflow-visible"
                >
                  {/* Side-by-side battle layout */}
                  <div className="flex-1 flex items-center justify-center gap-12 min-h-0 overflow-visible">
                    {/* Left side - Opponent */}
                    <motion.div
                      initial={{ x: -100, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ type: "spring", stiffness: 100 }}
                      className="flex flex-col items-center gap-4"
                    >
                      <h2 className="font-display text-2xl font-bold drop-shadow-[0_3px_10px_rgba(0,0,0,0.9)] text-white">
                        Opponent's Card
                      </h2>
                      
                      <div className="w-48">
                        <FantasyCard
                          power={opponentPower || undefined}
                          deckBackUrl={selectedDeck.imageUrl}
                          isRevealed={cardsRevealed}
                          isLoser={cardsRevealed && opponentPower !== null && playerPower !== null ? opponentPower < playerPower : undefined}
                          isWinner={cardsRevealed && opponentPower !== null && playerPower !== null ? opponentPower > playerPower : undefined}
                          isPlayer={false}
                          deckType={selectedDeck.id}
                        />
                      </div>

                      {/* Remaining opponent deck cards */}
                      <div className="flex flex-col items-center gap-2">
                        <div className="text-sm font-medium text-muted-foreground">
                          Remaining Cards
                        </div>
                        <div className="flex gap-0.5">
                          {[...Array(Math.max(0, totalRounds - currentRound))].map((_, i) => (
                            <div
                              key={i}
                              className="w-3 h-4 bg-card border border-border/50 rounded-sm"
                              style={{
                                transform: `translateX(${-i * 2}px)`,
                                zIndex: totalRounds - currentRound - i,
                              }}
                            />
                          ))}
                        </div>
                        <div className="text-xs font-bold text-foreground">
                          {Math.max(0, totalRounds - currentRound)} / {totalRounds}
                        </div>
                      </div>
                    </motion.div>

                    {/* Center - Battle Progress */}
                    <div className="flex-shrink-0 max-w-md">
                      <BattleProgress
                        results={roundResults}
                        playerWins={playerWins}
                        opponentWins={opponentWins}
                        essenceWon={creditsWon}
                      />
                    </div>

                    {/* Right side - Player */}
                    <motion.div
                      initial={{ x: 100, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ type: "spring", stiffness: 100 }}
                      className="flex flex-col items-center gap-4 relative"
                    >
                      <h2 className="font-display text-2xl font-bold drop-shadow-[0_3px_10px_rgba(0,0,0,0.9)] text-white">
                        Your Card
                      </h2>
                      
                      <div className="w-48 relative">
                        {/* Win animation */}
                        <AnimatePresence>
                          {showWinAnimation && (
                            <>
                              <motion.div
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{ scale: 1.1, opacity: 1 }}
                                exit={{ scale: 1, opacity: 0 }}
                                transition={{ duration: 0.5 }}
                                className="absolute inset-0 border-6 border-green-500 rounded-lg shadow-[0_0_30px_rgba(34,197,94,0.8)] z-10 pointer-events-none"
                              ></motion.div>
                              <motion.div
                                initial={{ y: -15, opacity: 0, scale: 0.5 }}
                                animate={{ y: -50, opacity: 1, scale: 1 }}
                                exit={{ y: -70, opacity: 0 }}
                                transition={{ duration: 1.5, ease: "easeOut" }}
                                className="absolute top-0 left-1/2 -translate-x-1/2 z-20 pointer-events-none"
                              >
                                <div className="font-display text-xl font-bold text-green-400 drop-shadow-[0_0_15px_rgba(34,197,94,0.9)]">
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
                          isPlayer={true}
                          deckType={selectedDeck.id}
                        />
                      </div>

                      {/* Remaining player deck cards */}
                      <div className="flex flex-col items-center gap-2">
                        <div className="text-sm font-medium text-muted-foreground">
                          Remaining Cards
                        </div>
                        <div className="flex gap-0.5">
                          {[...Array(Math.max(0, totalRounds - currentRound))].map((_, i) => (
                            <div
                              key={i}
                              className="w-3 h-4 bg-card border border-border/50 rounded-sm"
                              style={{
                                transform: `translateX(${-i * 2}px)`,
                                zIndex: totalRounds - currentRound - i,
                              }}
                            />
                          ))}
                        </div>
                        <div className="text-xs font-bold text-foreground">
                          {Math.max(0, totalRounds - currentRound)} / {totalRounds}
                        </div>
                      </div>
                    </motion.div>
                  </div>

                  {/* Draw cards button (no next round button - auto-advances) */}
                  <div className="flex justify-center py-2">
                    {!playerPower && (
                      <Button
                        size="lg"
                        onClick={handleDrawCards}
                        className="px-10 py-3 text-base font-display shadow-[0_0_30px_rgba(168,85,247,0.7)] hover:shadow-[0_0_40px_rgba(168,85,247,0.9)]"
                        data-testid="button-draw-cards"
                      >
                        <Sparkles className="w-4 h-4 mr-2" />
                        DRAW CARDS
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
          totalPayout={creditsWon}
          onReturnToArena={handleReturnToArena}
          onChangeDeck={handleChangeDeck}
        />
      </div>
    </div>
  );
}
