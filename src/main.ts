import { Game } from './game/game';
import type { GameConfig } from './engine/types';

const config: GameConfig = {
  canvasWidth: 800,
  canvasHeight: 600,
  tileSize: 32,
  fps: 60,
  debug: false,
};

function main() {
  const game = new Game('gameCanvas', config);
  game.run();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', main);
} else {
  main();
}
