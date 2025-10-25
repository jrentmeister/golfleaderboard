# Live Golf Leaderboard - Design Guidelines

## Design Approach: The Open Championship Reference

Following The Open Championship's prestigious golf tournament aesthetic with modern real-time functionality. This combines traditional golf tournament elegance with utility-focused leaderboard design.

## Core Design Elements

### A. Color Palette

**Primary Colors:**
- Championship Green: 145 45% 25% (deep forest green - primary brand color)
- Championship Gold: 45 85% 55% (refined gold for highlights and accents)
- Cream Background: 40 30% 95% (soft cream for main backgrounds)
- Pure White: 0 0% 100% (card backgrounds, elevated surfaces)

**Functional Colors:**
- Under Par (Birdie/Eagle): 145 60% 35% (success green, darker than primary)
- Par: 220 10% 40% (neutral gray-blue)
- Over Par (Bogey+): 0 45% 50% (muted burgundy red)
- Live Update Indicator: 45 95% 60% (vibrant gold)

**Dark Mode:**
- Background: 145 15% 12% (very dark green)
- Surface: 145 10% 18% (dark green cards)
- Championship Gold remains at 45 85% 55%
- Text: 40 20% 90% (cream text)

### B. Typography

**Font Families:**
- Headings: 'Playfair Display' (serif, prestigious tournament feel)
- Body/UI: 'Inter' (sans-serif, clean readability for scores)

**Type Scale:**
- Tournament Name: text-5xl md:text-6xl, font-bold (Playfair)
- Leaderboard Headers: text-2xl md:text-3xl, font-semibold (Playfair)
- Team Names: text-lg font-medium (Inter)
- Scores: text-2xl md:text-4xl font-bold (Inter - tabular numbers)
- Body Text: text-base (Inter)

### C. Layout System

**Spacing Primitives:** Tailwind units of 4, 6, 8, 12, 16, 20
- Section padding: py-12 md:py-20
- Card padding: p-6 md:p-8
- Component gaps: gap-4 to gap-8

**Container Widths:**
- Leaderboard table: max-w-6xl
- Hero section: max-w-7xl
- Form containers: max-w-2xl

### D. Component Library

**Navigation:**
- Fixed header with Championship Green background (bg-[hsl(145_45%_25%)])
- Tournament logo/name left, live indicator right
- Subtle gold underline on active nav items

**Leaderboard Table:**
- Striped rows with alternating cream/white backgrounds
- Sticky header row
- Team position badges: circular gold backgrounds for top 3
- Score cells: Large tabular numbers, color-coded by par performance
- Live pulse animation on recently updated scores (gold glow)
- Responsive: Cards on mobile, full table on desktop (lg:)

**Score Entry (Host View):**
- Clean form with hole-by-hole input
- Real-time calculation display
- Submit button: Championship Gold with green hover
- Confirmation toast: Gold background with green check icon

**Cards:**
- White backgrounds with subtle cream borders
- Soft shadows: shadow-md
- Rounded corners: rounded-lg
- Gold accent border-left on featured/active cards

**Buttons:**
- Primary: Championship Gold background, green text, green hover
- Secondary: Cream background, green text, gold border
- Outlined on images: backdrop-blur-md with white/60 background

**Data Display:**
- Score badges: Circular or rounded-pill shaped
- Position indicators: Large, bold numbers with gold backgrounds for leaders
- Par indicators: Small text labels (color-coded)

**Real-time Elements:**
- Live indicator: Pulsing gold dot with "LIVE" text
- Update notifications: Slide-in toasts from top-right
- Score change animations: Brief scale-up when updated

### E. Page-Specific Layouts

**Landing/Home:**
- Hero: Full-width image of prestigious golf course (lush green fairway, golden hour lighting)
- Overlaid tournament name in large Playfair Display
- CTA: "Host Tournament" (gold button) and "View Leaderboard" (outlined)
- Features section: 3-column grid showcasing real-time updates, 100+ team support, score verification
- Testimonial cards with golf course backgrounds

**Live Leaderboard:**
- Tournament header: Name, date, course, live indicator
- Filter/sort bar: Cream background with dropdown controls
- Main leaderboard table: Clean, scannable design
- Sidebar (desktop): Tournament info, scoring leaders, recent updates
- Mobile: Stack components vertically

**Event Creation:**
- Multi-step form with progress indicator (gold dots)
- Clean white cards on cream background
- Visual preview of tournament setup on right panel (desktop)

## Images

**Hero Image:**
- Large hero image required: Iconic golf course landscape (Augusta-style, lush greens, bunkers visible)
- Overlay: Dark gradient from bottom (60% opacity green-black)
- Placement: Full-width, 70vh on desktop, 50vh on mobile

**Supporting Images:**
- Feature sections: Golf course details (flagstick, scorecards, leaderboard boards)
- Testimonial backgrounds: Subtle, faded golf course imagery
- Empty states: Illustrated golf-themed graphics

## Interaction Patterns

- Smooth scroll to leaderboard positions
- Hover states: Subtle gold underlines and scale transformations
- Live score updates: Fade-in with brief gold highlight
- Loading states: Championship Green spinner with gold accents
- Success confirmations: Gold checkmarks

## Accessibility

- High contrast ratios for all text on backgrounds
- Focus indicators: 2px gold outline
- Screen reader announcements for score updates
- Keyboard navigation for all interactive elements
- Maintain consistent dark mode with cream text on dark green backgrounds