# Design Guidelines: Fantasy Card Battle Arena

## Design Approach
**Reference-Based**: Hearthstone (card mechanics), Diablo UI (gothic aesthetics), Legends of Runeterra (magical presentation), Witcher 3 (dark fantasy)

**Principles**: Epic mystical atmosphere, powerful card presence, ethereal effects, dark fantasy with contemporary clarity, visceral battle feedback

---

## Core Design Elements

### Typography (Google Fonts CDN)

**Font Stack**:
- **Display/Titles**: Cinzel (Bold 700, Black 900) - game title, major headers
- **Card Names/Stats**: Oswald (Medium 500, Bold 700) - power levels, battle scores
- **Body/UI**: Lato (Regular 400, Bold 700) - labels, descriptions
- **Flavor Text**: Crimson Text (Regular 400, Italic 400) - atmospheric copy

**Hierarchy**:
- Game Title: Cinzel Black, 4xl-6xl, text shadow
- Power Numbers: Oswald Bold, 5xl-7xl (dominant, instantly readable)
- Section Headers: Cinzel Bold, 2xl-3xl
- Card Names: Oswald Medium, xl-2xl
- UI Labels: Lato Bold, sm-base
- Flavor: Crimson Text Italic, sm

### Layout System

**Spacing**: Tailwind units 2, 4, 8, 16
- Micro: 2-4 (tight alignments)
- Component: 8 (element separation)
- Section: 16 (major divisions)

**Grid**:
- Battle arena: Full-width centered, max-w-7xl
- Card zones: Flexbox centered with dramatic spacing
- Deck selection: 3-column grid (grid-cols-1 md:grid-cols-3, gap-8)
- Viewport: 100vh immersive experience, fixed header, anchored bottom actions

---

## Component Library

### 1. Arena Header (Fixed Top)
- **Soul Essence**: Large Oswald numbers, sparkles icon (Heroicons)
- **Wager Indicator**: Glowing runic container, ethereal border
- **Round Counter**: Ornate frame "Round X of Y"
- **Active Deck Icon**: Glowing symbol (flame/star/shadow)

### 2. Deck Selection (3-Column Grid)

**Each Deck Card** (400x600px portrait):
- **Elemental Fury**: Swirling elemental forces, ember particles, "Channel Deck" flame-edge button
- **Celestial Oracle**: Cosmic constellations, starlight sparkles, star-glow button
- **Shadow Realm**: Ethereal mist, smoky tendrils, shadow-edge button

**Features**:
- Deck-specific card back illustration
- Title: Cinzel Bold
- Flavor text: Crimson Text Italic
- Hover: Subtle levitation + shadow depth
- Selection: Bright mystical glow outline

### 3. Wagering Interface
- **Rune Buttons**: 5, 10, 25, 50, 100, 250 essence denominations
- **Quick Presets**: "Minimum", "Half Reserve", "Maximum"
- **Primary CTA**: "Place Wager & Enter Battle" (pulsing energy)
- **Display Panel**: Massive Oswald numerals, ethereal glow, victory multiplier, arcane increment/decrement symbols

### 4. Battle Card Zones

**Player Card** (Bottom, 350-450px desktop):
- Deck-specific card back pre-draw
- Dramatic flip reveal with particle burst
- Power level: 7xl size, dominates face
- Central power number, ethereal background, deck corner symbols, runic border
- **Victory**: Intense glow + ascending particles
- **Defeat**: Dims + descending shadow

**Opponent Card** (Top, 85-90% scale):
- Mirrored layout
- Hooded figure silhouette (150x150px), glowing eyes animation
- Same reveal mechanics

### 5. Battle Progress Tracker
- **Round History**: Horizontal mystical orbs
  - Player victory: Radiant golden orb
  - Opponent victory: Dark shadowed orb
  - Current: Pulsing active state
  - Animated slide-in
- **Live Score**: Player vs Opponent tallies, essence counter, power differential indicator

### 6. Combat Controls (Bottom Anchored)
- **Primary**: Full-width "DRAW CARDS"/"INVOKE POWER", glowing pulse, bolt/fire icon (Heroicons)
- **States**: Disabled (arcane lock), "Drawing..." (loading runes), "Compare Power", "Next Round"
- **Secondary**: "Forfeit Battle", "Change Deck" (between matches)

### 7. Victory/Defeat Screen
- **Banner**: Massive "VICTORY"/"DEFEAT", mystical flourish, decorative frame
- **Score**: Final breakdown, total essence (enormous Oswald + magical burst), calculation breakdown
- **Actions**: "Return to Arena" (primary glow), "Select New Deck", "View Chronicles" (modal trigger)

### 8. Battle Chronicles Modal
- Scrollable battle history: deck used, rounds, essence gained
- Deck filter tabs (mystical icons)
- Lifetime stats: victories, essence, favorite deck
- Parchment/tome aesthetic

---

## Visual Enhancements

### Mystical Animations
**Card Battle**:
- Draw: Materialize from mist
- Reveal: 3D flip + particle explosion (0.5s dramatic easing)
- Victory: Elevate + radiant glow + ascending runes
- Comparison: Energy beam connects cards

**UI Feedback**:
- Rune click: Glow pulse
- Button: Shadow expansion
- Essence update: Count-up + sparkling particles
- Round end: Orb appears with chime

**Epic Moments**:
- Match victory: Screen-wide burst + floating runes
- High-power reveal: Screen edge glow pulse
- Power clash: Crackling energy between cards
- Streak bonus: Ethereal symbol manifestation

### Icons (Heroicons CDN)
- **Essence**: sparkles, fire
- **Battle**: bolt, shield-check
- **Outcome**: check-badge, x-mark
- **Decks**: fire (elemental), star (celestial), moon (shadow)
- **Navigation**: home, chart-bar, cog-6-tooth
- **Custom**: Arcane rune borders, mystical glow overlays, ancient script flourishes, power emblems

---

## Images

**Deck Card Backs** (400x600px portrait):
- **Elemental**: Swirling flames/water/earth, glowing veins
- **Celestial**: Constellation map, radiant stellar cores
- **Shadow**: Void tendrils, ethereal mist, purple/dark treatment

**Battle Background**:
- Dark fantasy mystical arena (gothic stone, floating artifacts, torch-lit)
- Full viewport, subtle blur + 30-40% dark overlay for readability

**Opponent Avatar**: Cloaked figure silhouette (150x150px), glowing eyes

---

## Layout Structure

```
[Header: Essence | Wager | Rounds]
      [Opponent Avatar]
      [Opponent Card]
   [Battle Progress Orbs]
      [Player Card]
[Action Bar: DRAW CARDS]
```

**Responsive**:
- **Desktop (lg)**: Spacious zones, dramatic separation, side panels
- **Tablet (md)**: Card prominence, stacked info
- **Mobile**: Full-width cards, fixed header/footer, vertical layout

---

## Accessibility & Clarity

- **Ultra-high contrast** power numbers (instant comparison)
- **Touch targets**: Min 48x48px for mobile
- **Victory/defeat**: Glow intensity + position + text labels
- **Keyboard navigation**: All betting/battle controls
- **Screen reader**: Announce power reveals, battle outcomes
- **Visual hierarchy**: Power level > Card aesthetics > Decorative effects

---

**Design DNA**: Dark, powerful, mystically immersive. Every card reveal is epic. Rich fantasy atmosphere never obscures gameplay clarity. Power levels dominate - players instantly see who won. Magical effects amplify emotional peaks without distraction. Every battle feels legendary.