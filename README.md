# AI Product Concept Builder - Prototype

**Version:** 1.0
**Created:** May 4, 2026
**Team:** Team 2 (SprouX Product Competition)

## Overview

This is a clickable HTML/CSS prototype demonstrating the AI Product Concept Builder flow for Module X. The prototype shows how creators can answer 4 questions to receive a complete, AI-generated product concept.

## Files

- **index.html** - Main HTML file with all 7 pages
- **styles.css** - SprouX Design System styles and component CSS
- **app.js** - Page navigation and interactions
- **README.md** - This file

## How to Use

### Opening the Prototype

1. Open `index.html` in any modern web browser
2. Or use the command: `open index.html` (macOS) or `start index.html` (Windows)

### Navigation

- **Mouse/Click**: Use "Next" and "Back" buttons to navigate
- **Keyboard**: Arrow keys (Left/Right) to navigate between pages
- **Processing Page**: Automatically advances to the final page

## Prototype Flow

### Page 1: Welcome
- Entry point with headline and CTA
- Estimated time badge (~5 minutes)

### Page 2: Your Expertise (Step 1/4)
- Text input: "What do you help people with?"
- Optional: Link to popular content
- Pre-filled: "Instagram growth for small businesses"

### Page 3: Audience Signals (Step 2/4)
- 3 text inputs for common audience questions
- "+ Add more" button (visual only)
- Pre-filled with Instagram-related questions

### Page 4: Expertise Depth (Step 3/4)
- 3 selectable cards (single-select):
  - Quick walkthrough (under 30 min)
  - **Deep dive (1-3 hours)** ← Selected
  - Complete system (multiple sessions)

### Page 5: Audience Level (Step 4/4)
- 3 selectable cards (single-select):
  - **Starting from scratch** ← Selected
  - Know the basics
  - Already doing it
- Final CTA: "Generate My Product Concept"

### Page 6: Processing
- Loading animation with 4 sequential status messages:
  1. "Analyzing your expertise area..."
  2. "Mapping audience questions to product structure..."
  3. "Selecting the best format..."
  4. "Building your product concept..."
- Progress bar
- Auto-advances after ~6 seconds

### Page 7: Product Concept Document
**The key output page with 6 sections:**

1. **Recommended Format**: Mini-Course (with badge and explanation)
2. **Suggested Title**: "Instagram Business Kickstart: From Setup to Your First Followers"
3. **What's Included**: Table with 5 lessons mapping to audience questions
4. **What's NOT Included**: Boundary list (5 items)
5. **The Deliverable**: 3 cards showing format, worksheets, creation time
6. **Suggested Price Range**: $29-49 with context

**AI Chat Panel (Fixed at Bottom):**
- Sample conversation showing user asking about ebook format
- Suggested prompt chips:
  - "Change format to ebook"
  - "Add more modules"
  - "Adjust pricing higher"
  - "Target advanced users instead"
- Chat input field (functional for demo)

**Action Buttons:**
- "Build This Product" (primary)
- "Validate First" (secondary)
- "Edit Concept" (ghost)

## Design System Compliance

### Colors
- **Primary**: Teal (#0f766e)
- **Background**: Slate/50 (#f7f7f6)
- **Card**: White (#ffffff)
- **Border**: Slate/200 (#e9e9e7)

### Typography
- **Headings**: Fraunces (serif, 600 weight)
- **Body**: Inter (sans-serif)
- Sizes: 48px (h1), 30px (h2), 24px (h3), 20px (h4)

### Spacing
- **Card padding**: 48px (spacing-4xl)
- **Component height**: 36px (spacing-size-md)
- **Max width**: 768px (max-width-3xl) for pages 1-6, 1024px (max-width-5xl) for page 7

### Components
- **Border radius**: 8px (cards), 6px (inputs/buttons)
- **Shadows**: Subtle elevation with 0 1px 3px rgba(0,0,0,0.1)
- **Focus rings**: 3px teal ring (#99f6e4)

## Interactions

### Selectable Cards
- Click to select (single-select within each page)
- Selected state: Teal border, subtle teal background, focus ring

### Chat Panel
- **Prompt chips**: Click to populate input field
- **Chat input**: Type and press Enter to send (simulated response)
- **Sample messages**: Pre-populated to demonstrate conversation flow

### Button States
- Hover: Darker background color
- Focus: 3px focus ring
- Disabled: (Not implemented in prototype)

## Sample Data

The prototype is pre-filled with realistic example data:

- **Topic**: Instagram growth for small businesses
- **Audience Questions**:
  1. "How do I set up my Instagram for business?"
  2. "What should I post to get followers?"
  3. "How do people find me on Instagram?"
- **Depth**: "A deep dive" (Option B)
- **Audience Level**: "Starting from scratch" (Option A)

### Output:
- **Format**: Mini-Course
- **Lessons**: 5 video lessons (10-15 min each)
- **Price**: $29-49
- **Creation Time**: 2-3 weeks, part-time

## Technical Details

### Tech Stack
- **HTML5**: Semantic markup
- **CSS3**: Custom properties (CSS variables)
- **Tailwind CSS v4**: Via CDN (for utility classes)
- **Vanilla JavaScript**: No frameworks required
- **Google Fonts**: Fraunces + Inter

### Browser Support
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Opera 76+

### Performance
- **Load Time**: < 1 second (all assets from CDN)
- **File Size**:
  - HTML: 20KB
  - CSS: 14KB
  - JS: 6.6KB
  - Total: ~41KB (uncompressed)

### Responsive Design
- **Desktop-first**: Optimized for 1280px+ viewport
- **Mobile support**: Breakpoint at 768px
- Cards stack vertically on mobile
- Chat panel adjusts width for mobile

## Key Features Demonstrated

1. **Multi-step form flow** with clear progress indication
2. **Visual selection interface** (not dropdown-based)
3. **AI processing simulation** with realistic status messages
4. **Comprehensive output document** with 6 distinct sections
5. **Embedded AI chat interface** for iterative refinement
6. **Sample conversation** showing product's key differentiator
7. **Suggested prompts** to guide user interactions
8. **Consistent design system** application throughout

## What's NOT Implemented

This is a static prototype, so the following are not functional:

- Actual AI processing (simulated with timeout)
- Real chat responses (canned response only)
- Form validation
- Data persistence
- Backend API calls
- Dynamic content generation
- "Build This Product" / "Validate First" / "Edit Concept" actions

## Verification Checklist

✅ All 7 pages implemented as full pages (no modals)
✅ Step indicator advances correctly (1/4 → 2/4 → 3/4 → 4/4)
✅ Selectable cards show selected state
✅ Processing page shows sequential messages
✅ Product Concept Document displays all 6 sections
✅ AI chat panel at bottom of page 7
✅ Suggested prompts as clickable chips
✅ Sample chat messages visible
✅ All typography uses Fraunces (headings) and Inter (body)
✅ Colors match SprouX teal brand palette
✅ Desktop-optimized (1280px+)
✅ Centered content cards with max-width-3xl (768px)

## Usage Notes

### For Presentations
1. Open in fullscreen mode (F11 or View → Enter Full Screen)
2. Use arrow keys for smooth navigation
3. Demonstrate chat interaction by typing in the input field

### For User Testing
1. Don't explain the flow - let users explore naturally
2. Observe where they click and what they expect
3. Note any confusion on the selectable cards vs buttons
4. Get feedback on the chat panel visibility and suggested prompts

### For Development Handoff
- All CSS variables are in `:root` for easy theming
- Component classes are semantic (e.g., `.btn-primary`, `.selectable-card`)
- JavaScript is modular and can be split into separate functions
- Ready to be converted to React components with minimal changes

## Next Steps

To make this production-ready:

1. **Backend Integration**:
   - Connect form inputs to API
   - Implement actual AI product concept generation
   - Add real-time chat with AI model

2. **Enhanced Interactions**:
   - Form validation and error states
   - Save/resume progress
   - Export concept as PDF
   - Share concept via link

3. **Data Persistence**:
   - User accounts and authentication
   - Save multiple concepts
   - Version history for iterations

4. **Advanced Features**:
   - A/B test different concept variations
   - Market research integration
   - Competitor analysis
   - Revenue projections

## Contact

**Team 2**
SprouX Product Competition
Submission Deadline: May 5, 2026 at 2:30 PM

---

**Questions or feedback?** Refer to:
- `/TEAM 2/MSC - Team Documents.md` for competition details
- `/TEAM 2/MSC - SprouX Design System.md` for design specifications
- `/TEAM 2/Group A - User persona, user journey.md` for user research
