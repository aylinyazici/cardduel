import BettingInterface from "../BettingInterface";
import { useState } from "react";

export default function BettingInterfaceExample() {
  const [bet, setBet] = useState(10);

  return (
    <div className="max-w-md">
      <BettingInterface
        currentBet={bet}
        balance={500}
        onBetChange={setBet}
        onPlaceBet={() => console.log("Bet placed:", bet)}
      />
    </div>
  );
}
