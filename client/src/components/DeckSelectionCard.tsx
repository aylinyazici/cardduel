import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface DeckSelectionCardProps {
  name: string;
  description: string;
  imageUrl: string;
  onSelect: () => void;
  isSelected: boolean;
}

export default function DeckSelectionCard({
  name,
  description,
  imageUrl,
  onSelect,
  isSelected,
}: DeckSelectionCardProps) {
  return (
    <Card
      className={`p-8 hover-elevate transition-all duration-300 ${
        isSelected ? "ring-2 ring-primary" : ""
      }`}
      data-testid={`card-deck-${name.toLowerCase()}`}
    >
      <div className="flex flex-col items-center gap-4">
        <div className="w-full aspect-[3/4] rounded-md overflow-hidden bg-muted">
          <img
            src={imageUrl}
            alt={`${name} deck`}
            className="w-full h-full object-cover"
            data-testid={`img-deck-${name.toLowerCase()}`}
          />
        </div>
        <h3 className="font-display text-2xl font-bold text-center" data-testid={`text-deck-name-${name.toLowerCase()}`}>
          {name}
        </h3>
        <p className="text-sm text-muted-foreground text-center" data-testid={`text-deck-description-${name.toLowerCase()}`}>
          {description}
        </p>
        <Button
          onClick={onSelect}
          className="w-full"
          variant={isSelected ? "default" : "outline"}
          data-testid={`button-select-deck-${name.toLowerCase()}`}
        >
          {isSelected ? "Selected" : "Select Deck"}
        </Button>
      </div>
    </Card>
  );
}
