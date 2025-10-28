import DeckBettingPanel from "../DeckBettingPanel";
import { useState } from "react";
import { Flame, Star, Moon } from "lucide-react";
import elementalDeck from "@assets/generated_images/Elemental_fantasy_deck_back_74677378.png";
import celestialDeck from "@assets/generated_images/Celestial_fantasy_deck_back_2e7bf2ee.png";
import shadowDeck from "@assets/generated_images/Shadow_fantasy_deck_back_0bac402c.png";

const mockDecks = [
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

export default function DeckBettingPanelExample() {
  const [selectedDeck, setSelectedDeck] = useState<typeof mockDecks[0] | null>(null);
  const [wager, setWager] = useState(25);

  return (
    <DeckBettingPanel
      decks={mockDecks}
      selectedDeck={selectedDeck}
      onDeckSelect={setSelectedDeck}
      currentWager={wager}
      balance={1000}
      onWagerChange={setWager}
      onStartBattle={() => console.log("Battle started")}
    />
  );
}
