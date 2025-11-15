import { useState } from "react";
import { Copy, Download, ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

type SummaryLength = "short" | "medium" | "long";

interface SummaryDisplayProps {
  summary: {
    short: string;
    medium: string;
    long: string;
  };
  extractedText?: string;
  keyPoints?: string[];
}

export default function SummaryDisplay({
  summary,
  extractedText,
  keyPoints,
}: SummaryDisplayProps) {
  const [selectedLength, setSelectedLength] = useState<SummaryLength>("medium");
  const [showExtractedText, setShowExtractedText] = useState(false);
  const { toast } = useToast();

  const handleCopy = () => {
    navigator.clipboard.writeText(summary[selectedLength]);
    toast({
      title: "Copied to clipboard",
      description: "Summary has been copied successfully.",
    });
  };

  const handleDownload = () => {
    console.log("Download triggered");
    toast({
      title: "Download started",
      description: "Your summary is being downloaded.",
    });
  };

  return (
    <div className="space-y-6">
      <Card className="border-l-4 border-l-primary" data-testid="card-summary">
        <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0 pb-4">
          <CardTitle className="font-heading text-2xl">Summary</CardTitle>
          <div className="flex gap-2">
            <Button
              size="icon"
              variant="ghost"
              onClick={handleCopy}
              data-testid="button-copy"
            >
              <Copy className="h-4 w-4" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              onClick={handleDownload}
              data-testid="button-download"
            >
              <Download className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex gap-2">
            {(["short", "medium", "long"] as SummaryLength[]).map((length) => (
              <Button
                key={length}
                variant={selectedLength === length ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedLength(length)}
                className="flex-1 capitalize"
                data-testid={`button-length-${length}`}
              >
                {length}
              </Button>
            ))}
          </div>

          <div className="prose prose-sm max-w-none">
            <p className="leading-relaxed text-foreground" data-testid="text-summary">
              {summary[selectedLength]}
            </p>
          </div>
        </CardContent>
      </Card>

      {keyPoints && keyPoints.length > 0 && (
        <Card data-testid="card-keypoints">
          <CardHeader>
            <CardTitle className="font-heading text-xl">Key Points</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {keyPoints.map((point, index) => (
                <li
                  key={index}
                  className="flex gap-3 border-l-2 border-primary/40 pl-4"
                  data-testid={`text-keypoint-${index}`}
                >
                  <span className="text-foreground">{point}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {extractedText && (
        <Card data-testid="card-extracted-text">
          <CardHeader>
            <button
              onClick={() => setShowExtractedText(!showExtractedText)}
              className="flex w-full items-center justify-between hover-elevate active-elevate-2 rounded-md p-2 -m-2"
              data-testid="button-toggle-extracted"
            >
              <CardTitle className="font-heading text-xl">
                Extracted Text
              </CardTitle>
              {showExtractedText ? (
                <ChevronUp className="h-5 w-5" />
              ) : (
                <ChevronDown className="h-5 w-5" />
              )}
            </button>
          </CardHeader>
          {showExtractedText && (
            <CardContent>
              <div className="max-h-60 overflow-y-auto rounded-lg bg-muted p-4">
                <p className="whitespace-pre-wrap text-sm text-muted-foreground">
                  {extractedText}
                </p>
              </div>
            </CardContent>
          )}
        </Card>
      )}
    </div>
  );
}
