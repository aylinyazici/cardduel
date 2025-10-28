import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Minus, Plus, Flame, Star, Moon } from "lucide-react";

interface Deck {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  icon: typeof Flame;
}

interface DeckBettingPanelProps {
  decks: Deck[];
  selectedDeck: Deck | null;
  onDeckSelect: (deck: Deck) => void;
  currentWager: number;
  balance: number;
  onWagerChange: (amount: number) => void;
  onStartBattle: () => void;
}

const ESSENCE_AMOUNTS = [5, 10, 25, 50, 100, 250];

export default function DeckBettingPanel({
  decks,
  selectedDeck,
  onDeckSelect,
  currentWager,
  balance,
  onWagerChange,
  onStartBattle,
}: DeckBettingPanelProps) {
  const adjustWager = (delta: number) => {
    const newWager = Math.max(5, Math.min(balance, currentWager + delta));
    onWagerChange(newWager);
  };

  return (
    <div className="w-full max-w-6xl space-y-12">
      <div className="text-center space-y-4">
        <h2 className="font-display text-4xl font-bold" data-testid="text-select-deck">
          Choose Your Deck
        </h2>
        <p className="text-lg text-muted-foreground font-serif italic">
          Each deck channels unique mystical energies
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {decks.map((deck) => {
          const Icon = deck.icon;
          return (
            <Card
              key={deck.id}
              className={`p-6 hover-elevate transition-all duration-300 cursor-pointer ${
                selectedDeck?.id === deck.id ? "ring-2 ring-primary shadow-[0_0_30px_rgba(168,85,247,0.4)]" : ""
              }`}
              onClick={() => onDeckSelect(deck)}
              data-testid={`card-deck-${deck.id}`}
            >
              <div className="flex flex-col items-center gap-4">
                <div className="w-full aspect-[3/4] rounded-md overflow-hidden bg-muted relative">
                  <img
                    src={deck.imageUrl}
                    alt={`${deck.name} deck`}
                    className="w-full h-full object-cover"
                    data-testid={`img-deck-${deck.id}`}
                  />
                  {selectedDeck?.id === deck.id && (
                    <div className="absolute inset-0 bg-primary/20 backdrop-blur-[1px] flex items-center justify-center">
                      <Badge className="text-lg px-6 py-2">Selected</Badge>
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <Icon className="w-5 h-5 text-primary" />
                  <h3 className="font-display text-2xl font-bold" data-testid={`text-deck-name-${deck.id}`}>
                    {deck.name}
                  </h3>
                </div>
                <p className="text-sm text-muted-foreground text-center font-serif italic" data-testid={`text-deck-description-${deck.id}`}>
                  {deck.description}
                </p>
              </div>
            </Card>
          );
        })}
      </div>

      {selectedDeck && (
        <Card className="p-8 max-w-2xl mx-auto">
          <div className="space-y-8">
            <div className="text-center">
              <h3 className="font-display text-2xl font-bold mb-2">Place Your Wager</h3>
              <p className="text-sm text-muted-foreground font-serif italic">
                Win essence for each victorious round
              </p>
            </div>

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
              <div className="text-center">
                <div className="font-mono text-6xl font-bold text-primary" data-testid="text-current-wager">
                  {currentWager}
                </div>
                <p className="text-xs text-muted-foreground mt-1">Soul Essence</p>
              </div>
              <Button
                size="icon"
                variant="outline"
                onClick={() => adjustWager(5)}
                disabled={currentWager >= balance}
                data-testid="button-increase-wager"
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>

            <div className="space-y-4">
              <p className="text-sm text-muted-foreground text-center">Quick Wager</p>
              <div className="grid grid-cols-3 gap-2">
                {ESSENCE_AMOUNTS.map((amount) => (
                  <Button
                    key={amount}
                    variant="secondary"
                    onClick={() => onWagerChange(Math.min(amount, balance))}
                    disabled={amount > balance}
                    className="font-mono font-bold"
                    data-testid={`button-essence-${amount}`}
                  >
                    {amount}
                  </Button>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-2">
                <Button
                  variant="outline"
                  onClick={() => onWagerChange(Math.floor(balance / 2))}
                  disabled={balance < 10}
                  data-testid="button-half-wager"
                >
                  Half
                </Button>
                <Button
                  variant="outline"
                  onClick={() => onWagerChange(balance)}
                  disabled={balance <= 0}
                  data-testid="button-max-wager"
                >
                  Maximum
                </Button>
              </div>
            </div>

            <Button
              className="w-full"
              size="lg"
              onClick={onStartBattle}
              disabled={currentWager <= 0 || currentWager > balance}
              data-testid="button-start-battle"
            >
              Enter Battle Arena
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
}
