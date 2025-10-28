import FantasyCard from "../FantasyCard";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import elementalDeck from "@assets/generated_images/Elemental_fantasy_deck_back_74677378.png";

export default function FantasyCardExample() {
  const [revealed, setRevealed] = useState(false);

  return (
    <div className="flex flex-col items-center gap-8">
      <div className="w-64">
        <FantasyCard
          power={85}
          deckBackUrl={elementalDeck}
          isRevealed={revealed}
          isWinner={revealed}
          deckType="elemental"
        />
      </div>
      <Button onClick={() => setRevealed(!revealed)}>
        {revealed ? "Hide" : "Reveal"} Card
      </Button>
    </div>
  );
}
