import MatchProgress from "../MatchProgress";

export default function MatchProgressExample() {
  const mockResults = [
    { round: 1, playerWon: true },
    { round: 2, playerWon: false },
    { round: 3, playerWon: true },
    { round: 4, playerWon: true },
    { round: 5, playerWon: false },
  ];

  return (
    <MatchProgress
      results={mockResults}
      playerWins={3}
      aiWins={2}
      creditsWon={150}
    />
  );
}
