import PlayingCard from "../PlayingCard";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import classicDeck from "@assets/generated_images/Classic_deck_card_back_19b04c8f.png";

export default function PlayingCardExample() {
  const [revealed, setRevealed] = useState(false);

  return (
    <div className="flex flex-col items-center gap-8">
      <div className="w-64">
        <PlayingCard
          suit="hearts"
          value="K"
          deckBackUrl={classicDeck}
          isRevealed={revealed}
          isWinner={revealed}
        />
      </div>
      <Button onClick={() => setRevealed(!revealed)}>
        {revealed ? "Hide" : "Reveal"} Card
      </Button>
    </div>
  );
}
