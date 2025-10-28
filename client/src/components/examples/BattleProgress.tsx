import BattleProgress from "../BattleProgress";

export default function BattleProgressExample() {
  const mockResults = [
    { round: 1, playerWon: true },
    { round: 2, playerWon: false },
    { round: 3, playerWon: true },
    { round: 4, playerWon: true },
    { round: 5, playerWon: false },
  ];

  return (
    <BattleProgress
      results={mockResults}
      playerWins={3}
      opponentWins={2}
      essenceWon={150}
    />
  );
}
