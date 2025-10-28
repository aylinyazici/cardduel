import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Minus, Plus } from "lucide-react";

interface BettingInterfaceProps {
  currentBet: number;
  balance: number;
  onBetChange: (amount: number) => void;
  onPlaceBet: () => void;
  disabled?: boolean;
}

const CHIP_VALUES = [1, 5, 10, 25, 50, 100];

export default function BettingInterface({
  currentBet,
  balance,
  onBetChange,
  onPlaceBet,
  disabled = false,
}: BettingInterfaceProps) {
  const adjustBet = (delta: number) => {
    const newBet = Math.max(1, Math.min(balance, currentBet + delta));
    onBetChange(newBet);
  };

  const setPresetBet = (amount: number) => {
    onBetChange(Math.min(amount, balance));
  };

  return (
    <Card className="p-8">
      <div className="space-y-8">
        <div className="text-center">
          <p className="text-sm text-muted-foreground mb-2">Current Bet</p>
          <div className="flex items-center justify-center gap-4">
            <Button
              size="icon"
              variant="outline"
              onClick={() => adjustBet(-1)}
              disabled={disabled || currentBet <= 1}
              data-testid="button-decrease-bet"
            >
              <Minus className="w-4 h-4" />
            </Button>
            <div className="font-mono text-5xl font-bold" data-testid="text-current-bet">
              {currentBet}
            </div>
            <Button
              size="icon"
              variant="outline"
              onClick={() => adjustBet(1)}
              disabled={disabled || currentBet >= balance}
              data-testid="button-increase-bet"
            >
              <Plus className="w-4 h-4" />
            </Button>
          </div>
          <p className="text-xs text-muted-foreground mt-2">credits</p>
        </div>

        <div className="space-y-4">
          <p className="text-sm text-muted-foreground text-center">Quick Bet</p>
          <div className="grid grid-cols-3 gap-2">
            {CHIP_VALUES.map((value) => (
              <Button
                key={value}
                variant="secondary"
                onClick={() => setPresetBet(value)}
                disabled={disabled || value > balance}
                className="font-mono font-bold"
                data-testid={`button-chip-${value}`}
              >
                {value}
              </Button>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Button
              variant="outline"
              onClick={() => setPresetBet(Math.floor(balance / 2))}
              disabled={disabled || balance < 2}
              data-testid="button-half-bet"
            >
              Half
            </Button>
            <Button
              variant="outline"
              onClick={() => setPresetBet(balance)}
              disabled={disabled || balance <= 0}
              data-testid="button-max-bet"
            >
              Max
            </Button>
          </div>
        </div>

        <Button
          className="w-full"
          size="lg"
          onClick={onPlaceBet}
          disabled={disabled || currentBet <= 0}
          data-testid="button-place-bet"
        >
          Place Bet & Start
        </Button>
      </div>
    </Card>
  );
}
