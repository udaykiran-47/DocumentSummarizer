import { CloudUpload, FileText, Image } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";

interface UploadZoneProps {
  onFileSelect: (file: File) => void;
}

export default function UploadZone({ onFileSelect }: UploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) {
      onFileSelect(file);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onFileSelect(file);
    }
  };

  return (
    <div
      className={`relative flex min-h-[400px] flex-col items-center justify-center rounded-2xl border-2 border-dashed p-8 transition-colors ${
        isDragging ? "border-primary bg-primary/5" : "border-border bg-card"
      }`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      data-testid="upload-zone"
    >
      <div className="flex flex-col items-center gap-6 text-center">
        <div className="rounded-full bg-primary/10 p-6">
          <CloudUpload className="h-16 w-16 text-primary" />
        </div>
        
        <div className="space-y-2">
          <h3 className="font-heading text-2xl font-semibold">
            Drop your document here
          </h3>
          <p className="text-muted-foreground">
            Upload PDF files or images to get started with smart summarization
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="gap-1.5">
            <FileText className="h-3 w-3" />
            PDF
          </Badge>
          <Badge variant="secondary" className="gap-1.5">
            <Image className="h-3 w-3" />
            JPG
          </Badge>
          <Badge variant="secondary" className="gap-1.5">
            <Image className="h-3 w-3" />
            PNG
          </Badge>
        </div>

        <div className="flex items-center gap-4">
          <div className="h-px w-12 bg-border" />
          <span className="text-sm text-muted-foreground">or</span>
          <div className="h-px w-12 bg-border" />
        </div>

        <Button
          size="lg"
          className="px-8"
          onClick={() => document.getElementById("file-input")?.click()}
          data-testid="button-browse"
        >
          Browse Files
        </Button>

        <input
          id="file-input"
          type="file"
          accept=".pdf,image/jpeg,image/png,image/jpg"
          className="hidden"
          onChange={handleFileInput}
          data-testid="input-file"
        />

        <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
          <span>•</span>
          <span>PDF & Images</span>
          <span>•</span>
          <span>Smart Summaries</span>
          <span>•</span>
          <span>Key Points</span>
        </div>
      </div>
    </div>
  );
}
