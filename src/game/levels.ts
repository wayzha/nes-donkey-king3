import type { Level, Tile, EnemySpawnPoint, ItemSpawnPoint } from '../engine/types';

export function createLevel1(): Level {
  const tileSize = 32;
  const levelWidth = 20;
  const levelHeight = 15;

  const tiles: Tile[] = [];

  for (let y = 0; y < levelHeight; y++) {
    for (let x = 0; x < levelWidth; x++) {
      let tile: Tile = {
        id: 0,
        solid: false,
        hazard: false,
        x,
        y,
      };

      if (y === levelHeight - 2) {
        tile.id = 1;
        tile.solid = true;
      }

      if ((y === 10 && x >= 8 && x <= 12) || (y === 7 && x >= 2 && x <= 5)) {
        tile.id = 1;
        tile.solid = true;
      }

      if (x === 0 || x === levelWidth - 1) {
        tile.id = 1;
        tile.solid = true;
      }

      tiles.push(tile);
    }
  }

  const enemies: EnemySpawnPoint[] = [
    { x: 8 * tileSize, y: (10 - 1) * tileSize, type: 'barrel', direction: 1 },
    { x: 12 * tileSize, y: (10 - 1) * tileSize, type: 'barrel', direction: -1 },
    { x: 2 * tileSize, y: (7 - 1) * tileSize, type: 'barrel', direction: 1 },
  ];

  const items: ItemSpawnPoint[] = [
    { x: 10 * tileSize, y: (8 - 1) * tileSize, type: 'banana' },
    { x: 4 * tileSize, y: (5 - 1) * tileSize, type: 'banana' },
    { x: 15 * tileSize, y: (12 - 1) * tileSize, type: 'barrel' },
  ];

  return {
    width: levelWidth,
    height: levelHeight,
    tileSize,
    tiles,
    startX: 1 * tileSize,
    startY: (levelHeight - 3) * tileSize,
    endX: 18 * tileSize,
    endY: (levelHeight - 3) * tileSize,
    enemies,
    items,
  };
}

export function createLevel2(): Level {
  const tileSize = 32;
  const levelWidth = 20;
  const levelHeight = 15;

  const tiles: Tile[] = [];

  for (let y = 0; y < levelHeight; y++) {
    for (let x = 0; x < levelWidth; x++) {
      let tile: Tile = {
        id: 0,
        solid: false,
        hazard: false,
        x,
        y,
      };

      if (y === levelHeight - 2) {
        tile.id = 1;
        tile.solid = true;
      }

      if (
        (y === 11 && x >= 3 && x <= 7) ||
        (y === 8 && x >= 10 && x <= 14) ||
        (y === 5 && x >= 2 && x <= 6)
      ) {
        tile.id = 1;
        tile.solid = true;
      }

      if (x === 0 || x === levelWidth - 1) {
        tile.id = 1;
        tile.solid = true;
      }

      if ((x === 9 || x === 10) && y >= 10 && y < levelHeight - 2) {
        tile.id = 2;
        tile.solid = true;
      }

      tiles.push(tile);
    }
  }

  const enemies: EnemySpawnPoint[] = [
    { x: 5 * tileSize, y: (11 - 1) * tileSize, type: 'barrel', direction: 1 },
    { x: 12 * tileSize, y: (8 - 1) * tileSize, type: 'barrel', direction: -1 },
    { x: 4 * tileSize, y: (5 - 1) * tileSize, type: 'barrel', direction: 1 },
  ];

  const items: ItemSpawnPoint[] = [
    { x: 5 * tileSize, y: (10 - 1) * tileSize, type: 'banana' },
    { x: 12 * tileSize, y: (7 - 1) * tileSize, type: 'banana' },
    { x: 4 * tileSize, y: (4 - 1) * tileSize, type: 'banana' },
  ];

  return {
    width: levelWidth,
    height: levelHeight,
    tileSize,
    tiles,
    startX: 1 * tileSize,
    startY: (levelHeight - 3) * tileSize,
    endX: 18 * tileSize,
    endY: (levelHeight - 3) * tileSize,
    enemies,
    items,
  };
}

export function getLevelData(levelNumber: number): Level {
  if (levelNumber === 2) return createLevel2();
  return createLevel1();
}
