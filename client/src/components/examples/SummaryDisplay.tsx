import SummaryDisplay from '../SummaryDisplay';

export default function SummaryDisplayExample() {
  const mockSummary = {
    short: "The document discusses Q4 financial results showing 23% revenue growth and expansion into three new markets.",
    medium: "The document presents Q4 2024 financial results highlighting significant achievements. Revenue increased by 23% year-over-year, driven by strong performance in the enterprise segment. The company successfully expanded into three new international markets and launched two major product updates. Operating margins improved to 18%, and customer retention rates reached an all-time high of 94%.",
    long: "The document presents a comprehensive overview of Q4 2024 financial results and strategic achievements. Revenue increased by 23% year-over-year, reaching $45.2 million, primarily driven by exceptional performance in the enterprise segment which grew by 35%. The company successfully expanded its global footprint by entering three new international markets in Southeast Asia, bringing total market presence to 15 countries. Two major product updates were launched during the quarter, introducing AI-powered features and enhanced security protocols. Operating margins showed remarkable improvement, increasing from 14% to 18%, while maintaining strong investment in R&D. Customer retention rates reached an all-time high of 94%, and Net Promoter Score improved to 72. The sales team grew by 40%, and strategic partnerships were established with five Fortune 500 companies. Looking ahead, the company projects continued growth of 20-25% in the next quarter."
  };

  const mockKeyPoints = [
    "Revenue grew 23% year-over-year to $45.2 million",
    "Enterprise segment showed exceptional 35% growth",
    "Expanded into three new international markets in Southeast Asia",
    "Operating margins improved from 14% to 18%",
    "Customer retention rate reached all-time high of 94%"
  ];

  const mockExtractedText = `Q4 2024 Financial Report

Executive Summary
The fourth quarter of 2024 has been transformative for our organization, marking significant milestones in revenue growth, market expansion, and operational efficiency.

Financial Performance
Total revenue for Q4 2024 reached $45.2 million, representing a 23% increase compared to the same period last year. This growth was primarily driven by our enterprise segment, which experienced a remarkable 35% expansion.

Market Expansion
During this quarter, we successfully established presence in three new markets across Southeast Asia, bringing our total international footprint to 15 countries. These expansions are expected to contribute significantly to our revenue in upcoming quarters.

Product Development
We launched two major product updates incorporating cutting-edge AI technology and enhanced security features, which have been well-received by our customer base.`;

  return (
    <div className="p-6 max-w-3xl">
      <SummaryDisplay
        summary={mockSummary}
        keyPoints={mockKeyPoints}
        extractedText={mockExtractedText}
      />
    </div>
  );
}
