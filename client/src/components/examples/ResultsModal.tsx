import ResultsModal from "../ResultsModal";

export default function ResultsModalExample() {
  return (
    <ResultsModal
      isOpen={true}
      playerWins={7}
      aiWins={3}
      totalPayout={350}
      onPlayAgain={() => console.log("Play again")}
      onChangeDeck={() => console.log("Change deck")}
    />
  );
}
