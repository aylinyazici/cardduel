# Design Guidelines: Card Duel Casino Game

## Design Approach

**Reference-Based Approach** drawing inspiration from modern gaming platforms and casino interfaces:
- **Primary References**: Duolingo (playful gamification), Hearthstone (card game UI), online poker platforms (casino aesthetic)
- **Design Principles**: High-energy visual excitement, instant readability during fast gameplay, rewarding micro-interactions, casino glamour with contemporary polish

---

## Core Design Elements

### Typography

**Font Families** (via Google Fonts CDN):
- **Display/Headers**: Montserrat (Bold 700, ExtraBold 800) - for titles, bet amounts, credit displays
- **Body/UI**: Inter (Regular 400, Medium 500, SemiBold 600) - for labels, buttons, game text
- **Numbers/Stats**: Roboto Mono (Medium 500, Bold 700) - for credits, bets, scores

**Hierarchy**:
- Game Title/Logo: Montserrat ExtraBold, 3xl to 5xl
- Credit/Bet Displays: Roboto Mono Bold, 2xl to 4xl
- Section Headers: Montserrat Bold, xl to 2xl
- Card Values: Roboto Mono Bold, 4xl to 6xl (large and readable)
- Body Text/Labels: Inter Medium, sm to base
- Button Text: Inter SemiBold, base to lg

### Layout System

**Spacing Primitives**: Use Tailwind units of **2, 4, 8, 12, 16** (e.g., p-4, gap-8, m-12)
- **Micro spacing**: 2-4 units (component internal padding, icon gaps)
- **Component spacing**: 8-12 units (between UI elements, card margins)
- **Section spacing**: 16 units (major layout divisions)

**Grid Strategy**:
- Game table area: Full-width centered container, max-w-7xl
- Card display zones: Flexbox with justify-center for centered card positioning
- Deck selection: 3-column grid (grid-cols-1 md:grid-cols-3) with gap-8
- Stats/Info panels: Side-by-side layout with balanced proportions

**Viewport Management**:
- Game board occupies 80-90vh to keep all action visible without scrolling
- Fixed header for credits/betting controls
- Sticky footer for action buttons (Draw Card, Cash Out)

---

## Component Library

### 1. Game Header (Fixed Top)
- **Player Credit Display**: Large Roboto Mono numbers with coin icon (Heroicons)
- **Current Bet Indicator**: Highlighted container showing active wager
- **Round Counter**: Shows current round number and total rounds in match
- **Deck Indicator**: Small visual showing selected deck theme

### 2. Deck Selection Screen
**Three Deck Cards** presented in a grid:
- **Classic Deck**: Traditional playing cards aesthetic
- **Royal Deck**: Gold-trimmed, regal theming
- **Neon Deck**: Cyberpunk, glowing edge design

Each deck card includes:
- Large preview image of deck back design
- Deck name (Montserrat Bold)
- Brief flavor text describing theme
- "Select Deck" button
- Subtle hover elevation effect (shadow-lg to shadow-2xl)

### 3. Betting Interface
**Chip Selection Row**: 
- Clickable chip buttons in denominations (1, 5, 10, 25, 50, 100 credits)
- Visual chip graphics with values embossed
- Quick bet presets: "Min Bet", "Half Balance", "Max Bet"
- Large "Place Bet & Start" primary action button

**Bet Display**:
- Current bet amount in oversized Roboto Mono
- Potential payout multiplier shown
- Adjustable with +/- buttons or direct chip clicks

### 4. Card Display Zones

**Player Card Area** (Bottom):
- Large card container (300-400px height on desktop)
- Card back before draw, flips to reveal face
- Win/Loss indicator overlay after comparison
- Smooth flip animation (transform rotateY)

**AI Opponent Area** (Top):
- Mirror layout of player area
- Slightly smaller scale (90-95%) for depth perception
- Opponent avatar/icon with simple animation

**Card Design**:
- Clean, readable card faces with large suit symbols
- Clear value display (A, 2-10, J, Q, K)
- Color-coded suits (traditional red/black or themed variants)
- Subtle shadow and border for depth

### 5. Match Progress Display

**Round Tracker**:
- Linear progress bar showing rounds completed
- Win/Loss history: Visual dots or mini-cards showing outcomes
  - Green dot = Player win
  - Red dot = AI win
  - Yellow dot = Tie (if applicable)

**Score Display**:
- Player Wins vs AI Wins counters
- Running total of credits won this match
- Animated number increments on wins

### 6. Action Controls (Bottom Fixed)

**Primary Action Button**:
- Massive "DRAW CARD" button (full-width on mobile, prominent on desktop)
- Pulsing glow effect when active
- Disabled state when processing draw
- Icon: Card flip or draw icon (Heroicons: arrow-path or sparkles)

**Secondary Actions**:
- "Cash Out" button (always available to end match early)
- "New Deck" button (restart with different deck)

### 7. Results Screen (Match End)

**Victory/Defeat Banner**:
- Large animated header showing match outcome
- Final scoreline: Wins breakdown
- Total Credits Earned display (huge numbers, celebratory styling)
- Payout breakdown: Base wins + bonuses

**Action Buttons**:
- "Play Again" (primary CTA)
- "Change Deck" (secondary)
- "View Stats" (tertiary - opens match history modal)

### 8. Match History Modal
- Table showing past matches with deck used, rounds played, final payout
- Filter by deck type
- Total lifetime wins/credits earned stats

---

## Visual Enhancements

### Animations & Micro-interactions

**Card Animations**:
- Simultaneous draw: Both cards slide in from deck position
- Flip reveal: 3D rotateY transform (0.4s duration, ease-out)
- Win highlight: Gentle scale pulse + glow (scale-105)
- Shuffle deck: Subtle cascade animation between matches

**UI Feedback**:
- Chip selection: Bounce on click
- Button states: Scale down on press (scale-95)
- Credit updates: Count-up animation with +/- value display
- Progress dots: Slide in from right as rounds complete

**Sparingly Applied**:
- Confetti/particle burst on big wins only
- Screen shake on dramatic high-value card wins
- Glow pulse on "Draw Card" button (gentle, not distracting)

### Icons & Graphics

**Icon Library**: Heroicons (via CDN)
- Currency: currency-dollar, banknotes
- Actions: arrow-path (draw), check-circle (win), x-circle (loss)
- Navigation: home, chart-bar (stats), cog-6-tooth (settings)
- Cards: sparkles, bolt (for special moments)

**Graphical Elements**:
- Casino chip graphics for betting interface
- Card back designs for each deck theme
- Subtle table felt texture as background (not overwhelming)
- Victory trophy/crown icons for results screen

---

## Images Section

**Deck Preview Images**: 
- Three unique card back designs, one for each deck
- Location: Deck Selection Screen cards
- Style: High-quality renders showing ornate card backs
- Dimensions: Square or portrait aspect ratio, 400x600px minimum

**Background Texture** (optional subtle use):
- Casino table felt texture as subtle overlay
- Low opacity (10-20%) to avoid distraction
- Applied to game board area only

**No large hero image** - This is an application interface, not a marketing page. All visual focus is on the game components and cards.

---

## Layout Structure

### Game Board Layout:
```
[Header: Credits | Bet | Round Counter]
        
        [AI Card Zone]
    (opponent avatar above)
        
    [Progress Bar & History]
        
      [Player Card Zone]
        
[Action Button: DRAW CARD]
```

### Responsive Behavior:
- Desktop (lg): Side-by-side info panels, spacious card zones
- Tablet (md): Stacked layout, cards remain prominent
- Mobile: Single column, cards fill width with appropriate padding, fixed header/footer controls

---

## Accessibility & Usability

- High contrast card values (WCAG AA minimum)
- Large touch targets for mobile (min 44x44px)
- Clear win/loss indicators with color AND icons/text
- Keyboard navigation support for all betting/action controls
- Screen reader labels for card values and game state

---

**Design DNA**: Fast, exciting, visually rewarding. Every interaction should feel responsive and satisfying. The casino aesthetic is elevated and modern, not tacky. Card reveals are the hero moments - make them dramatic and clear. Players should always know their balance, their bet, and their win status at a glance.