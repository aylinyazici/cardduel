# Fantasy Card Battle Arena

## Overview

Fantasy Card Battle Arena is a fast-paced fantasy card battle game where players select one of three mystical decks (Elemental Fury, Celestial Oracle, Shadow Realm), place wagers using "Soul Essence" currency, and face an AI opponent in quick power-based duels. Cards display power levels (1-100), with the highest power winning each round. The game features progressive earnings based on cumulative wins, designed as a **widescreen web application** with a table-view battle perspective.

The application is built as a full-stack web game with a React frontend and Express backend, designed to run on Replit with a focus on immersive visual presentation and smooth battle animations.

## Recent Changes (October 28, 2025)

### Latest Update: No-Scroll Layout Redesign
- **NO SCROLLING**: Complete redesign to fit everything in fixed 16:9 viewport without any scrolling
- **Compact Header Logo**: Small PNG logo (48px height) positioned at top-left of header (not large hero image)
- **Better Deck Designs**: Generated three new intricate fantasy card back designs (PNG format):
  - Elemental Fire: Ornate phoenix and flame design with rich red/gold colors
  - Celestial Oracle: Crescent moon and stars with deep blue/silver colors
  - Shadow Realm: Dark skull/void portal with purple/black gothic design
- **Integrated Layout**: Betting panel flows naturally in layout (not fixed overlay) so everything is visible
- **Compact Deck Presentation**: Reduced deck box depth (6 layers) and spacing for better fit
- **Header Bar**: Shows logo on left, Soul Essence balance on right

### Previous Updates
- **Game Branding**: Renamed to "Card Clash" with custom logo
- **3D Deck Boxes**: Decks appear as hovering stacks of cards with perspective depth (translateZ effects)
- **16:9 Aspect Ratio**: Fixed aspect ratio container (`177.78vh` max-width, `56.25vw` max-height) with overflow-hidden
- **Battle Screen**: Both player and opponent cards clearly visible (opponent top, player bottom)
- **Win Animations**: Green border flash and earnings display (+$X) when player wins a round (2-second animation)
- **Table-view battle layout**: Full-width layout with opponent card at top, player card at bottom
- **Card mechanics**: Power-based system (1-100 power levels), highest power wins
- **Game flow**: "Searching for opponent" loading screen before battle begins

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript running on Vite
- **Routing**: wouter for lightweight client-side routing
- **State Management**: React hooks (useState, useEffect) for local component state
- **Data Fetching**: TanStack Query (React Query) for server state management
- **Animations**: Framer Motion for card flips, transitions, and battle effects
- **UI Components**: Radix UI primitives with shadcn/ui component library
- **Styling**: Tailwind CSS with custom design system

**Design System**:
- Custom dark fantasy theme with gothic aesthetics
- Typography: Google Fonts (Cinzel for titles, Oswald for stats, Lato for UI, Crimson Text for flavor)
- Custom CSS variables for theming (defined in index.css)
- Tailwind utility classes with custom hover/active elevation effects
- Component-based architecture with reusable UI primitives

**Key Frontend Components**:
- `BattleHeader`: Fixed header displaying Soul Essence, wager, round counter, and active deck
- `FantasyCard`: Animated card component with flip reveal, power display, and win/loss states
- `DeckBettingPanel`: Deck selection and wagering interface with preset essence amounts
- `VictoryModal`: End-of-match results with animations
- `BattleProgress`: Round-by-round history tracker

**Path Aliases**:
- `@/` → `client/src/`
- `@shared/` → `shared/`
- `@assets/` → `attached_assets/`

### Backend Architecture

**Framework**: Express.js with TypeScript (ESM modules)
- **Runtime**: Node.js with tsx for development
- **Build**: esbuild for production bundling
- **Development Server**: Vite dev server in middleware mode with HMR

**Storage Layer**:
- In-memory storage implementation (`MemStorage`) for development
- Interface-based design (`IStorage`) allows swapping to database without changing application code
- Currently implements user CRUD operations (placeholder for future authentication)

**Session Management**:
- Package includes `connect-pg-simple` for PostgreSQL session storage (not yet implemented)
- Prepared for future session-based authentication

**API Structure**:
- Routes defined in `server/routes.ts`
- All API routes prefixed with `/api`
- Request/response logging middleware with JSON capture
- Built-in request timing and truncated logging for readability

### Data Storage

**Schema Definition** (`shared/schema.ts`):
- Drizzle ORM with PostgreSQL dialect
- Current schema: `users` table with id, username, password
- Zod schemas for validation via drizzle-zod
- Shared types between frontend and backend

**Database Strategy**:
- Drizzle Kit configured for PostgreSQL via `DATABASE_URL` environment variable
- Schema migrations output to `./migrations`
- Push-based deployment (`npm run db:push`)
- Note: Application may not be using Postgres yet but is structured to add it

**Game State Management**:
- Currently client-side only (no persistent game state)
- Battle logic, deck data, and wagering handled in React components
- Future expansion would add game state to database schema

### Build and Deployment

**Development**:
- `npm run dev`: Runs Express server with Vite middleware and HMR
- TypeScript compilation via tsx with no-emit type checking
- Vite handles React compilation and asset bundling in development

**Production**:
- `npm run build`: 
  - Vite builds client to `dist/public`
  - esbuild bundles server to `dist/index.js` (ESM format)
- `npm start`: Runs production server from bundled output
- Static files served from Vite build output

**Replit Integration**:
- Runtime error overlay plugin for development
- Cartographer plugin for code exploration (dev only)
- Dev banner plugin (dev only)
- Configured for Replit environment detection via `REPL_ID`

### Asset Management

**Generated Images**:
- Three deck back designs (Elemental, Celestial, Shadow)
- Fantasy battle arena background
- Stored in `attached_assets/generated_images/`
- Imported via Vite path aliases (`@assets/`)

**Image Strategy**:
- Static imports for build-time optimization
- Vite handles image optimization and cache-busting
- No external CDN or image service

## External Dependencies

### UI Component Libraries
- **Radix UI**: Headless component primitives (dialogs, dropdowns, tabs, tooltips, etc.)
- **shadcn/ui**: Pre-styled component library built on Radix (New York style variant)
- **Lucide React**: Icon library for UI elements
- **class-variance-authority**: Type-safe component variants
- **cmdk**: Command menu component

### Animation and Interaction
- **Framer Motion**: Card flip animations, modal transitions, battle effects
- **Embla Carousel**: Carousel component (installed but may not be actively used)

### Styling
- **Tailwind CSS**: Utility-first CSS framework with custom configuration
- **clsx & tailwind-merge**: Utility class merging for dynamic styles
- **PostCSS & Autoprefixer**: CSS processing

### Data and Forms
- **TanStack Query**: Server state management and caching
- **React Hook Form**: Form handling (installed but not yet used)
- **Zod**: Schema validation and type inference
- **@hookform/resolvers**: Zod resolver for React Hook Form

### Database
- **Drizzle ORM**: Type-safe ORM for PostgreSQL
- **drizzle-zod**: Zod schema generation from Drizzle schemas
- **@neondatabase/serverless**: PostgreSQL driver for serverless environments (Neon compatibility)

### Development Tools
- **Vite**: Build tool and dev server
- **esbuild**: Fast JavaScript bundler for production builds
- **TypeScript**: Type safety across frontend and backend
- **tsx**: TypeScript execution for Node.js

### Replit-Specific
- **@replit/vite-plugin-runtime-error-modal**: Error overlay for development
- **@replit/vite-plugin-cartographer**: Code navigation tool
- **@replit/vite-plugin-dev-banner**: Development environment indicator

### Utility Libraries
- **date-fns**: Date manipulation and formatting
- **nanoid**: Unique ID generation
- **wouter**: Lightweight routing library