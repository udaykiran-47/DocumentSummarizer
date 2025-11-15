import { FileText, X, Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface DocumentPreviewProps {
  fileName: string;
  fileSize: string;
  fileType: "pdf" | "image";
  onRemove: () => void;
}

export default function DocumentPreview({
  fileName,
  fileSize,
  fileType,
  onRemove,
}: DocumentPreviewProps) {
  return (
    <Card className="overflow-hidden" data-testid="card-document-preview">
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg bg-primary/10">
            {fileType === "pdf" ? (
              <FileText className="h-8 w-8 text-primary" />
            ) : (
              <ImageIcon className="h-8 w-8 text-primary" />
            )}
          </div>

          <div className="min-w-0 flex-1">
            <div className="mb-2 flex items-start justify-between gap-2">
              <div className="min-w-0 flex-1">
                <h3 className="truncate font-semibold" data-testid="text-filename">
                  {fileName}
                </h3>
                <p className="text-sm text-muted-foreground" data-testid="text-filesize">
                  {fileSize}
                </p>
              </div>
              <Button
                size="icon"
                variant="ghost"
                onClick={onRemove}
                className="shrink-0"
                data-testid="button-remove"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            <Badge variant="secondary" data-testid="badge-filetype">
              {fileType.toUpperCase()}
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
