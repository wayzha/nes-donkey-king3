import { Physics } from '../engine/physics';
import { Renderer } from '../engine/renderer';
import { InputHandler } from '../engine/input';
import type { GameConfig, GameState } from '../engine/types';
import { Character } from './character';
import { EnemyManager, Enemy } from './enemies';
import { ItemManager, Item } from './items';
import { getLevelData } from './levels';

export class Game {
  config: GameConfig;
  renderer: Renderer;
  input: InputHandler;
  physics: Physics;

  character: Character;
  enemyManager: EnemyManager;
  itemManager: ItemManager;

  gameState: GameState;
  currentLevelData = getLevelData(1);

  lastUpdateTime: number = 0;
  camera = { x: 0, y: 0 };

  constructor(canvasId: string, config: GameConfig) {
    this.config = config;

    const canvas = document.getElementById(canvasId) as HTMLCanvasElement;
    if (!canvas) throw new Error(`Canvas with id '${canvasId}' not found`);

    this.renderer = new Renderer(canvas, config.canvasWidth, config.canvasHeight);
    this.input = new InputHandler();
    this.physics = new Physics();

    this.character = new Character(
      this.currentLevelData.startX,
      this.currentLevelData.startY,
    );
    this.enemyManager = new EnemyManager();
    this.itemManager = new ItemManager();

    this.gameState = {
      currentLevel: 1,
      score: 0,
      lives: 3,
      health: 100,
      levelComplete: false,
      gameOver: false,
      paused: false,
    };

    this.initializeLevel();
  }

  initializeLevel() {
    this.currentLevelData = getLevelData(this.gameState.currentLevel);
    this.character.reset(
      this.currentLevelData.startX,
      this.currentLevelData.startY,
    );
    this.enemyManager.clear();
    this.itemManager.clear();

    for (const spawnPoint of this.currentLevelData.enemies) {
      const enemy = new Enemy(
        spawnPoint.type,
        spawnPoint.x,
        spawnPoint.y,
        spawnPoint.direction,
      );
      this.enemyManager.addEnemy(enemy);
    }

    for (const spawnPoint of this.currentLevelData.items) {
      const item = new Item(spawnPoint.type, spawnPoint.x, spawnPoint.y);
      this.itemManager.addItem(item);
    }
  }

  update(deltaTime: number) {
    if (this.gameState.paused || this.gameState.gameOver) return;

    const input = this.input.getState();

    this.character.update(input, deltaTime);
    this.physics.update(this.character.body, deltaTime);

    this.enemyManager.update(deltaTime);

    for (const enemy of this.enemyManager.getEnemies()) {
      this.physics.update(enemy.body, deltaTime);
    }

    this.itemManager.update(deltaTime);

    this.checkLevelCollisions();
    this.checkEnemyCollisions();
    this.checkItemCollisions();
    this.checkLevelCompletion();
    this.updateCamera();
  }

  checkLevelCollisions() {
    const charBounds = this.physics.getBounds(this.character.body);
    this.character.setGrounded(false);

    for (const tile of this.currentLevelData.tiles) {
      if (!tile.solid) continue;

      const tileBounds = {
        x: tile.x * this.currentLevelData.tileSize,
        y: tile.y * this.currentLevelData.tileSize,
        width: this.currentLevelData.tileSize,
        height: this.currentLevelData.tileSize,
      };

      if (this.physics.checkCollision(charBounds, tileBounds)) {
        const direction = this.physics.getCollisionDirection(charBounds, tileBounds);
        if (direction) {
          this.physics.resolveCollision(this.character.body, tileBounds, direction);
          if (direction === 'bottom') {
            this.character.setGrounded(true);
          }
        }
      }
    }

    if (this.character.body.position.y > this.config.canvasHeight * 2) {
      this.gameState.lives--;
      if (this.gameState.lives <= 0) {
        this.gameState.gameOver = true;
      } else {
        this.initializeLevel();
      }
    }
  }

  checkEnemyCollisions() {
    const charBounds = this.physics.getBounds(this.character.body);
    const enemy = this.enemyManager.checkCollisionWithCharacter(charBounds);

    if (enemy) {
      if (this.character.body.velocity.y > 0 && this.character.body.position.y < enemy.body.position.y) {
        this.gameState.score += 100;
        this.enemyManager.removeEnemy(this.enemyManager.enemies.indexOf(enemy));
      } else {
        this.gameState.health -= 10;
        if (this.gameState.health <= 0) {
          this.gameState.lives--;
          if (this.gameState.lives <= 0) {
            this.gameState.gameOver = true;
          } else {
            this.initializeLevel();
          }
        }
      }
    }
  }

  checkItemCollisions() {
    const charBounds = this.physics.getBounds(this.character.body);
    const item = this.itemManager.checkCollisionWithCharacter(charBounds);

    if (item) {
      this.gameState.score += item.collect();
    }
  }

  checkLevelCompletion() {
    const charBounds = this.physics.getBounds(this.character.body);
    const endBounds = {
      x: this.currentLevelData.endX,
      y: this.currentLevelData.endY,
      width: this.config.canvasWidth * 0.1,
      height: this.config.canvasHeight * 0.1,
    };

    if (this.physics.checkCollision(charBounds, endBounds)) {
      this.gameState.levelComplete = true;
      this.gameState.score += 500;

      if (this.gameState.currentLevel < 2) {
        this.gameState.currentLevel++;
        this.gameState.levelComplete = false;
        this.initializeLevel();
      }
    }
  }

  updateCamera() {
    const camSpeed = 0.1;
    const targetX = this.character.body.position.x - this.config.canvasWidth * 0.3;
    const targetY = Math.max(0, this.character.body.position.y - this.config.canvasHeight * 0.4);

    this.camera.x += (targetX - this.camera.x) * camSpeed;
    this.camera.y += (targetY - this.camera.y) * camSpeed;
  }

  render() {
    this.renderer.clear();

    this.renderLevel();
    this.renderCharacter();
    this.renderEnemies();
    this.renderItems();
    this.renderUI();
  }

  renderLevel() {
    for (const tile of this.currentLevelData.tiles) {
      const screenX = tile.x * this.currentLevelData.tileSize - this.camera.x;
      const screenY = tile.y * this.currentLevelData.tileSize - this.camera.y;

      if (
        screenX + this.currentLevelData.tileSize < 0 ||
        screenX > this.config.canvasWidth ||
        screenY + this.currentLevelData.tileSize < 0 ||
        screenY > this.config.canvasHeight
      ) {
        continue;
      }

      if (tile.solid) {
        const color = tile.id === 1 ? { r: 139, g: 69, b: 19 } : { r: 100, g: 100, b: 100 };
        this.renderer.drawRect(
          {
            x: screenX,
            y: screenY,
            width: this.currentLevelData.tileSize,
            height: this.currentLevelData.tileSize,
          },
          color,
        );
      }
    }

    const endX = this.currentLevelData.endX - this.camera.x;
    const endY = this.currentLevelData.endY - this.camera.y;
    this.renderer.drawRect(
      {
        x: endX,
        y: endY,
        width: 32,
        height: 32,
      },
      { r: 255, g: 215, b: 0 },
    );
  }

  renderCharacter() {
    const screenX = this.character.body.position.x - this.camera.x;
    const screenY = this.character.body.position.y - this.camera.y;

    this.renderer.drawRect(
      {
        x: screenX,
        y: screenY,
        width: this.character.body.width,
        height: this.character.body.height,
      },
      this.character.direction > 0 ? { r: 255, g: 165, b: 0 } : { r: 200, g: 100, b: 0 },
    );
  }

  renderEnemies() {
    for (const enemy of this.enemyManager.getEnemies()) {
      const screenX = enemy.body.position.x - this.camera.x;
      const screenY = enemy.body.position.y - this.camera.y;

      if (
        screenX + enemy.body.width < 0 ||
        screenX > this.config.canvasWidth ||
        screenY + enemy.body.height < 0 ||
        screenY > this.config.canvasHeight
      ) {
        continue;
      }

      this.renderer.drawRect(
        {
          x: screenX,
          y: screenY,
          width: enemy.body.width,
          height: enemy.body.height,
        },
        { r: 220, g: 20, b: 60 },
      );
    }
  }

  renderItems() {
    for (const item of this.itemManager.getItems()) {
      if (item.collected) continue;

      const screenX = item.x - this.camera.x;
      const screenY = item.y - this.camera.y;

      if (
        screenX + item.width < 0 ||
        screenX > this.config.canvasWidth ||
        screenY + item.height < 0 ||
        screenY > this.config.canvasHeight
      ) {
        continue;
      }

      const color = item.type === 'banana' ? { r: 255, g: 255, b: 0 } : { r: 165, g: 42, b: 42 };
      this.renderer.drawCircle(screenX + item.width / 2, screenY + item.height / 2, item.width / 2, color);
    }
  }

  renderUI() {
    this.renderer.setAlpha(1);
    this.renderer.drawText(`Level: ${this.gameState.currentLevel}`, 10, 20, { r: 255, g: 255, b: 255 }, 14);
    this.renderer.drawText(`Score: ${this.gameState.score}`, 10, 40, { r: 255, g: 255, b: 255 }, 14);
    this.renderer.drawText(`Lives: ${this.gameState.lives}`, 10, 60, { r: 255, g: 255, b: 255 }, 14);
    this.renderer.drawText(`Health: ${this.gameState.health}`, 10, 80, { r: 255, g: 255, b: 255 }, 14);

    if (this.gameState.gameOver) {
      this.renderer.drawText('GAME OVER', this.config.canvasWidth / 2 - 50, this.config.canvasHeight / 2, {
        r: 255,
        g: 0,
        b: 0,
      }, 32);
    }

    if (this.gameState.levelComplete && this.gameState.currentLevel >= 2) {
      this.renderer.drawText(
        'YOU WIN!',
        this.config.canvasWidth / 2 - 40,
        this.config.canvasHeight / 2,
        { r: 0, g: 255, b: 0 },
        32,
      );
    }
  }

  run() {
    const gameLoop = (currentTime: number) => {
      if (this.lastUpdateTime === 0) {
        this.lastUpdateTime = currentTime;
      }

      const deltaTime = (currentTime - this.lastUpdateTime) / 1000;
      this.lastUpdateTime = currentTime;

      this.update(deltaTime);
      this.render();

      requestAnimationFrame(gameLoop);
    };

    requestAnimationFrame(gameLoop);
  }
}
