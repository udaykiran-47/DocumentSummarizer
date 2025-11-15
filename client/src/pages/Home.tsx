import { useState } from "react";
import Header from "@/components/Header";
import UploadZone from "@/components/UploadZone";
import DocumentPreview from "@/components/DocumentPreview";
import ProcessingSteps from "@/components/ProcessingSteps";
import SummaryDisplay from "@/components/SummaryDisplay";

type AppState = "idle" | "processing" | "completed";
type ProcessingStep = "uploading" | "extracting" | "summarizing" | "completed";

export default function Home() {
  const [appState, setAppState] = useState<AppState>("idle");
  const [processingStep, setProcessingStep] = useState<ProcessingStep>("uploading");
  const [uploadedFile, setUploadedFile] = useState<{
    name: string;
    size: string;
    type: "pdf" | "image";
  } | null>(null);

  const handleFileSelect = (file: File) => {
    console.log("File selected:", file.name);
    
    const fileType = file.type.includes("pdf") ? "pdf" : "image";
    const fileSizeInMB = (file.size / (1024 * 1024)).toFixed(1);
    
    setUploadedFile({
      name: file.name,
      size: `${fileSizeInMB} MB`,
      type: fileType,
    });
    
    setAppState("processing");
    setProcessingStep("uploading");

    setTimeout(() => setProcessingStep("extracting"), 1500);
    setTimeout(() => setProcessingStep("summarizing"), 3000);
    setTimeout(() => {
      setProcessingStep("completed");
      setAppState("completed");
    }, 5000);
  };

  const handleRemoveFile = () => {
    console.log("File removed");
    setUploadedFile(null);
    setAppState("idle");
    setProcessingStep("uploading");
  };

  const mockSummary = {
    short: "This document outlines the company's strategic vision for 2025, focusing on sustainable growth, market expansion, and technological innovation.",
    medium: "The document presents a comprehensive strategic roadmap for 2025, emphasizing three core pillars: sustainable business growth through operational excellence, expansion into emerging markets in Asia and Latin America, and investment in cutting-edge AI and cloud technologies. Key objectives include achieving 30% revenue growth, reducing operational costs by 15%, and launching five new innovative products. The strategy also prioritizes employee development and environmental sustainability initiatives.",
    long: "This comprehensive strategic document outlines the company's vision and actionable roadmap for 2025, built around three foundational pillars designed to ensure long-term success. The first pillar focuses on sustainable business growth through operational excellence, targeting process optimization, cost reduction strategies, and enhanced productivity metrics. The second pillar addresses market expansion opportunities, particularly in high-growth regions including Southeast Asia, India, and Latin America, with detailed market entry strategies and partnership frameworks. The third pillar centers on technological innovation, with significant investments planned in artificial intelligence, machine learning, cloud infrastructure, and data analytics capabilities. Specific objectives include achieving 30% year-over-year revenue growth, reducing operational costs by 15% through automation and process improvements, launching five innovative products across different market segments, expanding the workforce by 25% with emphasis on technical talent, and implementing comprehensive environmental sustainability programs to achieve carbon neutrality by 2027. The document also outlines key performance indicators, risk mitigation strategies, and quarterly milestones to track progress throughout the year."
  };

  const mockKeyPoints = [
    "Target 30% revenue growth through market expansion and product innovation",
    "Focus on emerging markets in Southeast Asia, India, and Latin America",
    "Invest heavily in AI, machine learning, and cloud technologies",
    "Reduce operational costs by 15% through automation",
    "Launch five new innovative products across different segments",
    "Achieve carbon neutrality by 2027"
  ];

  const mockExtractedText = `STRATEGIC VISION 2025
Company Confidential

Executive Summary

This document presents our strategic roadmap for 2025, outlining key initiatives and objectives designed to position our organization for sustainable growth and market leadership.

I. Core Strategic Pillars

1. Sustainable Business Growth
Our primary focus remains on achieving profitable growth through operational excellence. We will implement advanced process optimization techniques, leverage data-driven decision making, and foster a culture of continuous improvement.

2. Market Expansion
We have identified significant opportunities in emerging markets, particularly in Southeast Asia, India, and Latin America. Our expansion strategy includes establishing regional headquarters, forming strategic partnerships with local enterprises, and adapting our product offerings to meet regional needs.

3. Technological Innovation
To maintain our competitive edge, we will invest substantially in cutting-edge technologies including artificial intelligence, machine learning, advanced analytics, and cloud infrastructure. These investments will enhance our product capabilities and operational efficiency.

II. Key Objectives

- Achieve 30% year-over-year revenue growth
- Reduce operational costs by 15% through automation and process optimization
- Launch five innovative products across different market segments
- Expand global workforce by 25% with focus on technical talent
- Establish presence in at least three new geographic markets
- Implement comprehensive environmental sustainability programs

III. Implementation Timeline

Q1 2025: Foundation building and initial market research
Q2 2025: Product development and pilot programs
Q3 2025: Market entry and scaling operations
Q4 2025: Evaluation and strategic adjustments`;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-6 py-12">
        <div className="mx-auto max-w-6xl">
          {appState === "idle" && (
            <div className="space-y-8">
              <div className="text-center">
                <h2 className="font-heading text-4xl font-bold lg:text-5xl">
                  Smart Document Summarization
                </h2>
                <p className="mt-4 text-lg text-muted-foreground">
                  Upload any PDF or image document to extract text and generate intelligent summaries
                </p>
              </div>
              
              <UploadZone onFileSelect={handleFileSelect} />
            </div>
          )}

          {(appState === "processing" || appState === "completed") && (
            <div className="grid gap-8 lg:grid-cols-2">
              <div className="space-y-6">
                {uploadedFile && (
                  <DocumentPreview
                    fileName={uploadedFile.name}
                    fileSize={uploadedFile.size}
                    fileType={uploadedFile.type}
                    onRemove={handleRemoveFile}
                  />
                )}

                {appState === "processing" && (
                  <ProcessingSteps currentStep={processingStep} />
                )}

                {appState === "completed" && (
                  <div className="rounded-lg border bg-card p-6">
                    <h3 className="mb-4 font-heading text-xl font-semibold">
                      Processing Complete
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Your document has been successfully processed. View the summary and extracted text on the right.
                    </p>
                  </div>
                )}
              </div>

              <div>
                {appState === "completed" && (
                  <SummaryDisplay
                    summary={mockSummary}
                    keyPoints={mockKeyPoints}
                    extractedText={mockExtractedText}
                  />
                )}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
