import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Upload, RotateCcw } from "lucide-react";

interface ImageUploaderProps {
  label: string;
  currentImage: string;
  onImageChange: (imageUrl: string) => void;
  onReset: () => void;
  aspectRatio?: string;
}

export default function ImageUploader({
  label,
  currentImage,
  onImageChange,
  onReset,
  aspectRatio = "auto",
}: ImageUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (file: File | null) => {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please upload an image file");
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      onImageChange(result);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    handleFileChange(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  return (
    <Card className="p-4">
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-sm font-bold">{label}</h3>
          <Button
            size="sm"
            variant="outline"
            onClick={onReset}
            data-testid={`button-reset-${label.toLowerCase().replace(/\s+/g, "-")}`}
          >
            <RotateCcw className="w-3 h-3 mr-1" />
            Reset
          </Button>
        </div>

        <div
          className={`relative border-2 border-dashed rounded-md p-4 transition-colors ${
            isDragging ? "border-primary bg-primary/10" : "border-border"
          }`}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
        >
          <input
            type="file"
            accept="image/*"
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            onChange={(e) => handleFileChange(e.target.files?.[0] || null)}
            data-testid={`input-upload-${label.toLowerCase().replace(/\s+/g, "-")}`}
          />

          <div className="text-center space-y-2">
            {currentImage ? (
              <div className="flex justify-center">
                <img
                  src={currentImage}
                  alt={label}
                  className="max-h-24 w-auto object-contain rounded"
                  style={{ aspectRatio }}
                />
              </div>
            ) : (
              <Upload className="w-8 h-8 mx-auto text-muted-foreground" />
            )}
            <p className="text-xs text-muted-foreground">
              {currentImage ? "Click or drag to change" : "Click or drag to upload"}
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
}
