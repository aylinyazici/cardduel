import BattleHeader from "../BattleHeader";
import { Flame } from "lucide-react";

export default function BattleHeaderExample() {
  return (
    <BattleHeader
      essence={875}
      currentWager={50}
      currentRound={5}
      totalRounds={10}
      deckName="Elemental Fury"
      deckIcon={Flame}
    />
  );
}
