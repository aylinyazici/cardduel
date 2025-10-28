import DeckSelectionCard from "../DeckSelectionCard";
import { useState } from "react";
import classicDeck from "@assets/generated_images/Classic_deck_card_back_19b04c8f.png";

export default function DeckSelectionCardExample() {
  const [selected, setSelected] = useState(false);

  return (
    <div className="max-w-sm">
      <DeckSelectionCard
        name="Classic"
        description="Traditional elegance meets timeless casino style"
        imageUrl={classicDeck}
        onSelect={() => setSelected(!selected)}
        isSelected={selected}
      />
    </div>
  );
}
