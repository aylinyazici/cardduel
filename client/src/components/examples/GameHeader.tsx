import GameHeader from "../GameHeader";

export default function GameHeaderExample() {
  return (
    <GameHeader
      credits={1250}
      currentBet={50}
      currentRound={3}
      totalRounds={10}
      deckName="Royal"
    />
  );
}
