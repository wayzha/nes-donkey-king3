# Donkey Kong Country - GBA Web Recreation

This is a complete recreation of the Donkey Kong Country GBA game as a web-based application.

## Features

- Full 2D platformer game engine
- Physics system with gravity and collision detection
- Character animation and movement
- Multiple playable levels
- Enemy AI and interactions
- Item collection and scoring
- Audio system with background music and sound effects

## Getting Started

```bash
bun install
bun run dev
```

Then open `http://localhost:3000` in your browser.

## Architecture

- `src/engine/` - Core game engine (loop, rendering, physics)
- `src/game/` - Game-specific logic (levels, mechanics)
- `src/assets/` - Game assets (sprites, tiles, audio)
- `src/utils/` - Utility functions

## Development

Run with hot reload:
```bash
bun run dev
```

Build for production:
```bash
bun run build
```

## Testing

```bash
bun test
```
