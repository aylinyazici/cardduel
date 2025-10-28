import VictoryModal from "../VictoryModal";

export default function VictoryModalExample() {
  return (
    <VictoryModal
      isOpen={true}
      playerWins={7}
      opponentWins={3}
      totalPayout={350}
      onReturnToArena={() => console.log("Return to arena")}
      onChangeDeck={() => console.log("Change deck")}
    />
  );
}
