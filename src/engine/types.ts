/**
 * Core Game Engine - Types and Interfaces
 */

export interface Vector2 {
  x: number;
  y: number;
}

export interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface Color {
  r: number;
  g: number;
  b: number;
  a?: number;
}

export interface GameConfig {
  canvasWidth: number;
  canvasHeight: number;
  tileSize: number;
  fps: number;
  debug?: boolean;
}

export interface InputState {
  left: boolean;
  right: boolean;
  jump: boolean;
  down: boolean;
}

export interface PhysicsBody {
  position: Vector2;
  velocity: Vector2;
  acceleration: Vector2;
  width: number;
  height: number;
  mass: number;
  friction: number;
  restitution: number;
  grounded: boolean;
  collidable: boolean;
}

export interface Sprite {
  x: number;
  y: number;
  width: number;
  height: number;
  imageData?: ImageData;
  animationFrame: number;
  animationSpeed: number;
  visible: boolean;
}

export interface Tile {
  id: number;
  solid: boolean;
  hazard: boolean;
  x: number;
  y: number;
}

export interface Level {
  width: number;
  height: number;
  tileSize: number;
  tiles: Tile[];
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  enemies: EnemySpawnPoint[];
  items: ItemSpawnPoint[];
}

export interface EnemySpawnPoint {
  x: number;
  y: number;
  type: string;
  direction: number;
}

export interface ItemSpawnPoint {
  x: number;
  y: number;
  type: string;
}

export interface GameState {
  currentLevel: number;
  score: number;
  lives: number;
  health: number;
  levelComplete: boolean;
  gameOver: boolean;
  paused: boolean;
}
