# Document Summary Assistant - Design Guidelines

## Design Approach
**System:** Material Design principles for content-rich applications with clear visual feedback
**References:** Google Drive (upload patterns), Notion (content display), Linear (clean UI), Adobe Acrobat (document processing)
**Key Principles:** Clarity, efficiency, visual feedback during processing, content-first design

## Layout & Structure

**Primary Layout Pattern:**
- Main container: max-w-6xl centered with px-6
- Two-column split for desktop (lg:grid-cols-2): Upload area left, Results right
- Single column mobile (stack vertically)
- Consistent section spacing: py-16 desktop, py-12 mobile

**Spacing System:**
Use Tailwind units: 2, 4, 6, 8, 12, 16, 24 for consistent rhythm
- Component padding: p-6 to p-8
- Section gaps: gap-8 to gap-12
- Element margins: mb-4, mb-6, mb-8

## Typography Hierarchy

**Fonts:** 
- Primary: Inter (Google Fonts) - body, UI elements
- Secondary: Space Grotesk - headings, emphasis

**Scale:**
- Hero/H1: text-4xl lg:text-5xl, font-bold
- H2 Sections: text-2xl lg:text-3xl, font-semibold
- H3 Cards: text-xl, font-semibold
- Body: text-base leading-relaxed
- Small/Meta: text-sm
- Buttons: text-base font-medium

## Core Components

**Upload Zone (Centerpiece):**
- Large dropzone area: min-h-[400px] with dashed border
- Centered content with icon (document upload icon from Heroicons)
- Clear hierarchy: Icon (w-16 h-16) → Primary text → Secondary instructions → Browse button
- Active drag state with border emphasis
- File type badges showing accepted formats (PDF, JPG, PNG)

**Document Preview Card:**
- Elevated card (shadow-lg) with rounded corners
- Thumbnail/icon area at top
- Document metadata: filename, file size, type
- Action buttons: Remove, Re-upload
- Compact layout: p-6

**Summary Display Panel:**
- Prominent card with border emphasis
- Tab-style length selector at top (Short/Medium/Long) - pill buttons in horizontal row
- Summary content area with generous padding (p-8)
- Extracted text preview in separate collapsible section
- Key points displayed as bullet list with subtle left border accent
- Copy button (floating top-right) and Download options

**Processing States:**
- Inline progress indicator with percentage
- Step-by-step status: "Uploading → Extracting Text → Generating Summary"
- Animated pulse on active step
- Success checkmarks on completed steps

**Navigation/Header:**
- Clean top bar with logo/title left, optional account menu right
- Minimal height: h-16
- Sticky positioning for easy access

**Empty States:**
- Illustrated upload prompt in center
- Icon from Heroicons (DocumentTextIcon)
- Encouraging copy: "Drop your document here to get started"
- Feature list below: "PDF & Images • Smart Summaries • Key Points"

## Component Specifications

**Buttons:**
- Primary CTA: Large (px-8 py-3), rounded-lg, font-medium
- Secondary: Ghost style with border, px-6 py-2
- Icon buttons: Square (w-10 h-10), rounded-md
- Upload button: Prominent in dropzone, px-6 py-3

**Input Elements:**
- File input: Hidden, triggered by dropzone or button
- Length selector: Segmented control style, equal width segments
- All interactive elements: Clear focus states with ring

**Cards & Containers:**
- Default card: rounded-xl, p-6 to p-8
- Upload zone: rounded-2xl with dashed border-2
- Summary panel: rounded-xl, p-8, border-l-4 accent
- Consistent border radius: lg to 2xl range

**Icons:**
Library: Heroicons (CDN)
- Upload: CloudArrowUpIcon
- Document: DocumentTextIcon
- Check: CheckCircleIcon
- Copy: ClipboardDocumentIcon
- Download: ArrowDownTrayIcon
Sizing: w-6 h-6 for inline, w-12 h-12 to w-16 h-16 for feature areas

## Responsive Behavior

**Breakpoint Strategy:**
- Mobile (base): Single column, full-width cards, stacked layout
- Tablet (md): Begin showing two-column in results
- Desktop (lg): Full two-column layout, max-width container

**Mobile Optimizations:**
- Upload zone: min-h-[300px] on mobile
- Tabs become full-width buttons stacked or horizontal scroll
- Summary display: Full viewport width with px-4
- Reduced padding: p-4 instead of p-8 on cards

## Images

**No hero image required** - This is a utility-focused application where functionality takes precedence. Visual focus should be on the upload interface and results display rather than marketing imagery.

## Animation Strategy

**Minimal, purposeful animations:**
- File upload: Smooth fade-in of preview card
- Processing: Subtle pulse on active step indicator
- State transitions: 200ms ease for all UI changes
- Success state: Brief scale animation on completion checkmark
- No page-load animations or decorative motion