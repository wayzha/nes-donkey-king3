// src/engine/physics.ts
class Physics {
  gravity = 0.5;
  maxVelocity = 15;
  update(body, deltaTime) {
    if (!body.collidable)
      return;
    body.velocity.y += this.gravity * deltaTime;
    body.velocity.x *= 1 - body.friction * deltaTime;
    if (Math.abs(body.velocity.x) > this.maxVelocity) {
      body.velocity.x = Math.sign(body.velocity.x) * this.maxVelocity;
    }
    if (Math.abs(body.velocity.y) > this.maxVelocity * 2) {
      body.velocity.y = Math.sign(body.velocity.y) * this.maxVelocity * 2;
    }
    body.position.x += body.velocity.x * deltaTime;
    body.position.y += body.velocity.y * deltaTime;
  }
  getBounds(body) {
    return {
      x: body.position.x,
      y: body.position.y,
      width: body.width,
      height: body.height
    };
  }
  checkCollision(rect1, rect2) {
    return rect1.x < rect2.x + rect2.width && rect1.x + rect1.width > rect2.x && rect1.y < rect2.y + rect2.height && rect1.y + rect1.height > rect2.y;
  }
  resolveCollision(body1, body2, direction) {
    const bounds1 = this.getBounds(body1);
    if (direction === "bottom") {
      body1.position.y = body2.y - bounds1.height;
      body1.velocity.y = 0;
      body1.grounded = true;
    } else if (direction === "top") {
      body1.position.y = body2.y + body2.height;
      body1.velocity.y = 0;
    } else if (direction === "left") {
      body1.position.x = body2.x + body2.width;
      body1.velocity.x = 0;
    } else if (direction === "right") {
      body1.position.x = body2.x - bounds1.width;
      body1.velocity.x = 0;
    }
  }
  getCollisionDirection(rect1, rect2) {
    const dx = rect1.x + rect1.width / 2 - (rect2.x + rect2.width / 2);
    const dy = rect1.y + rect1.height / 2 - (rect2.y + rect2.height / 2);
    const width = (rect1.width + rect2.width) / 2;
    const height = (rect1.height + rect2.height) / 2;
    const crossWidth = width * dy;
    const crossHeight = height * dx;
    if (Math.abs(crossWidth) > Math.abs(crossHeight)) {
      return dy > 0 ? "bottom" : "top";
    }
    return dx > 0 ? "right" : "left";
  }
}

// src/engine/renderer.ts
class Renderer {
  canvas;
  ctx;
  width;
  height;
  constructor(canvas, width, height) {
    this.canvas = canvas;
    this.width = width;
    this.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx)
      throw new Error("Failed to get 2D context");
    this.ctx = ctx;
    this.canvas.width = width;
    this.canvas.height = height;
  }
  clear(color = { r: 135, g: 206, b: 235 }) {
    this.ctx.fillStyle = `rgb(${color.r}, ${color.g}, ${color.b})`;
    this.ctx.fillRect(0, 0, this.width, this.height);
  }
  drawRect(rect, color, fill = true) {
    this.ctx.fillStyle = `rgba(${color.r}, ${color.g}, ${color.b}, ${color.a ?? 1})`;
    if (fill) {
      this.ctx.fillRect(rect.x, rect.y, rect.width, rect.height);
    } else {
      this.ctx.strokeRect(rect.x, rect.y, rect.width, rect.height);
    }
  }
  drawText(text, x, y, color = { r: 255, g: 255, b: 255 }, fontSize = 16) {
    this.ctx.fillStyle = `rgb(${color.r}, ${color.g}, ${color.b})`;
    this.ctx.font = `${fontSize}px Arial`;
    this.ctx.fillText(text, x, y);
  }
  drawSprite(sprite, imageData) {
    if (!sprite.visible)
      return;
    if (imageData) {
      this.ctx.putImageData(imageData, sprite.x, sprite.y);
    } else {
      this.ctx.fillStyle = "#FF0000";
      this.ctx.fillRect(sprite.x, sprite.y, sprite.width, sprite.height);
    }
  }
  drawTile(tile, tileSize, color) {
    this.ctx.fillStyle = `rgb(${color.r}, ${color.g}, ${color.b})`;
    this.ctx.fillRect(tile.x * tileSize, tile.y * tileSize, tileSize, tileSize);
    if (tile.hazard) {
      this.ctx.fillStyle = "#FF4444";
      this.ctx.fillRect(tile.x * tileSize + 2, tile.y * tileSize + 2, tileSize - 4, tileSize - 4);
    }
  }
  drawCircle(x, y, radius, color) {
    this.ctx.fillStyle = `rgb(${color.r}, ${color.g}, ${color.b})`;
    this.ctx.beginPath();
    this.ctx.arc(x, y, radius, 0, Math.PI * 2);
    this.ctx.fill();
  }
  setAlpha(alpha) {
    this.ctx.globalAlpha = alpha;
  }
  resetAlpha() {
    this.ctx.globalAlpha = 1;
  }
  getImageData(x, y, width, height) {
    return this.ctx.getImageData(x, y, width, height);
  }
  putImageData(imageData, x, y) {
    this.ctx.putImageData(imageData, x, y);
  }
}

// src/engine/input.ts
class InputHandler {
  state = {
    left: false,
    right: false,
    jump: false,
    down: false
  };
  keyMap = {
    ArrowLeft: "left",
    KeyA: "left",
    ArrowRight: "right",
    KeyD: "right",
    Space: "jump",
    ArrowUp: "jump",
    KeyW: "jump",
    ArrowDown: "down",
    KeyS: "down"
  };
  constructor() {
    window.addEventListener("keydown", (e) => this.handleKeyDown(e));
    window.addEventListener("keyup", (e) => this.handleKeyUp(e));
  }
  handleKeyDown(event) {
    const key = this.keyMap[event.code];
    if (key) {
      this.state[key] = true;
      event.preventDefault();
    }
  }
  handleKeyUp(event) {
    const key = this.keyMap[event.code];
    if (key) {
      this.state[key] = false;
      event.preventDefault();
    }
  }
  getState() {
    return { ...this.state };
  }
  reset() {
    this.state = {
      left: false,
      right: false,
      jump: false,
      down: false
    };
  }
}

// src/game/character.ts
class Character {
  body;
  jumpPower = 10;
  moveSpeed = 5;
  jumpCooldown = 0;
  isJumping = false;
  direction = 1;
  animationFrame = 0;
  animationCounter = 0;
  constructor(x, y, width = 16, height = 24) {
    this.body = {
      position: { x, y },
      velocity: { x: 0, y: 0 },
      acceleration: { x: 0, y: 0 },
      width,
      height,
      mass: 1,
      friction: 0.85,
      restitution: 0,
      grounded: false,
      collidable: true
    };
  }
  update(input, deltaTime) {
    this.jumpCooldown -= deltaTime;
    this.animationCounter += deltaTime;
    if (this.animationCounter > 0.08) {
      this.animationFrame = (this.animationFrame + 1) % 4;
      this.animationCounter = 0;
    }
    if (input.left) {
      this.body.velocity.x = -this.moveSpeed;
      this.direction = -1;
    } else if (input.right) {
      this.body.velocity.x = this.moveSpeed;
      this.direction = 1;
    } else {
      this.body.velocity.x *= 0.8;
    }
    if (input.jump && this.body.grounded && this.jumpCooldown <= 0) {
      this.body.velocity.y = -this.jumpPower;
      this.body.grounded = false;
      this.isJumping = true;
      this.jumpCooldown = 0.3;
    }
    if (!input.jump) {
      this.isJumping = false;
    }
    if (this.body.grounded && Math.abs(this.body.velocity.x) < 0.5 && Math.abs(this.body.velocity.y) < 0.5) {
      this.animationFrame = 0;
    }
  }
  setGrounded(grounded) {
    this.body.grounded = grounded;
    if (!grounded) {
      this.isJumping = true;
    }
  }
  takeDamage(amount = 1) {
    return amount;
  }
  reset(x, y) {
    this.body.position = { x, y };
    this.body.velocity = { x: 0, y: 0 };
    this.body.grounded = false;
    this.animationFrame = 0;
    this.animationCounter = 0;
  }
}

// src/game/enemies.ts
class Enemy {
  body;
  type;
  direction;
  patrolDistance = 100;
  startX;
  health = 1;
  animationFrame = 0;
  animationCounter = 0;
  constructor(type, x, y, direction = 1, width = 24, height = 24) {
    this.type = type;
    this.direction = direction;
    this.startX = x;
    this.body = {
      position: { x, y },
      velocity: { x: 0, y: 0 },
      acceleration: { x: 0, y: 0 },
      width,
      height,
      mass: 1,
      friction: 0.9,
      restitution: 0,
      grounded: false,
      collidable: true
    };
  }
  update(deltaTime) {
    this.animationCounter += deltaTime;
    if (this.animationCounter > 0.1) {
      this.animationFrame = (this.animationFrame + 1) % 2;
      this.animationCounter = 0;
    }
    if (this.type === "barrel") {
      this.body.velocity.x = this.direction * 2;
      if (Math.abs(this.body.position.x - this.startX) > this.patrolDistance) {
        this.direction *= -1;
      }
    }
  }
  takeDamage(amount = 1) {
    this.health -= amount;
    return this.health <= 0;
  }
  getBounds() {
    return {
      x: this.body.position.x,
      y: this.body.position.y,
      width: this.body.width,
      height: this.body.height
    };
  }
}

class EnemyManager {
  enemies = [];
  physics;
  constructor() {
    this.physics = new Physics;
  }
  addEnemy(enemy) {
    this.enemies.push(enemy);
  }
  removeEnemy(index) {
    this.enemies.splice(index, 1);
  }
  update(deltaTime) {
    for (const enemy of this.enemies) {
      this.physics.update(enemy.body, deltaTime);
      enemy.update(deltaTime);
    }
  }
  checkCollisionWithCharacter(characterBounds) {
    for (const enemy of this.enemies) {
      if (this.physics.checkCollision(characterBounds, enemy.getBounds())) {
        return enemy;
      }
    }
    return null;
  }
  getEnemies() {
    return this.enemies;
  }
  clear() {
    this.enemies = [];
  }
}

// src/game/items.ts
class Item {
  x;
  y;
  type;
  collected = false;
  width;
  height;
  animationFrame = 0;
  animationCounter = 0;
  constructor(type, x, y, size = 16) {
    this.type = type;
    this.x = x;
    this.y = y;
    this.width = size;
    this.height = size;
  }
  update(deltaTime) {
    this.animationCounter += deltaTime;
    if (this.animationCounter > 0.15) {
      this.animationFrame = (this.animationFrame + 1) % 2;
      this.animationCounter = 0;
    }
    this.y += Math.sin(this.animationCounter * 10) * 0.5;
  }
  getBounds() {
    return {
      x: this.x,
      y: this.y,
      width: this.width,
      height: this.height
    };
  }
  collect() {
    this.collected = true;
    if (this.type === "banana")
      return 10;
    if (this.type === "barrel")
      return 50;
    return 0;
  }
}

class ItemManager {
  items = [];
  addItem(item) {
    this.items.push(item);
  }
  removeItem(index) {
    this.items.splice(index, 1);
  }
  update(deltaTime) {
    for (const item of this.items) {
      if (!item.collected) {
        item.update(deltaTime);
      }
    }
  }
  checkCollisionWithCharacter(characterBounds) {
    for (const item of this.items) {
      if (!item.collected) {
        const itemBounds = item.getBounds();
        if (characterBounds.x < itemBounds.x + itemBounds.width && characterBounds.x + characterBounds.width > itemBounds.x && characterBounds.y < itemBounds.y + itemBounds.height && characterBounds.y + characterBounds.height > itemBounds.y) {
          return item;
        }
      }
    }
    return null;
  }
  getItems() {
    return this.items;
  }
  clear() {
    this.items = [];
  }
}

// src/game/levels.ts
function createLevel1() {
  const tileSize = 32;
  const levelWidth = 20;
  const levelHeight = 15;
  const tiles = [];
  for (let y = 0;y < levelHeight; y++) {
    for (let x = 0;x < levelWidth; x++) {
      let tile = {
        id: 0,
        solid: false,
        hazard: false,
        x,
        y
      };
      if (y === levelHeight - 2) {
        tile.id = 1;
        tile.solid = true;
      }
      if (y === 10 && x >= 8 && x <= 12 || y === 7 && x >= 2 && x <= 5) {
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
  const enemies = [
    { x: 8 * tileSize, y: (10 - 1) * tileSize, type: "barrel", direction: 1 },
    { x: 12 * tileSize, y: (10 - 1) * tileSize, type: "barrel", direction: -1 },
    { x: 2 * tileSize, y: (7 - 1) * tileSize, type: "barrel", direction: 1 }
  ];
  const items = [
    { x: 10 * tileSize, y: (8 - 1) * tileSize, type: "banana" },
    { x: 4 * tileSize, y: (5 - 1) * tileSize, type: "banana" },
    { x: 15 * tileSize, y: (12 - 1) * tileSize, type: "barrel" }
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
    items
  };
}
function createLevel2() {
  const tileSize = 32;
  const levelWidth = 20;
  const levelHeight = 15;
  const tiles = [];
  for (let y = 0;y < levelHeight; y++) {
    for (let x = 0;x < levelWidth; x++) {
      let tile = {
        id: 0,
        solid: false,
        hazard: false,
        x,
        y
      };
      if (y === levelHeight - 2) {
        tile.id = 1;
        tile.solid = true;
      }
      if (y === 11 && x >= 3 && x <= 7 || y === 8 && x >= 10 && x <= 14 || y === 5 && x >= 2 && x <= 6) {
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
  const enemies = [
    { x: 5 * tileSize, y: (11 - 1) * tileSize, type: "barrel", direction: 1 },
    { x: 12 * tileSize, y: (8 - 1) * tileSize, type: "barrel", direction: -1 },
    { x: 4 * tileSize, y: (5 - 1) * tileSize, type: "barrel", direction: 1 }
  ];
  const items = [
    { x: 5 * tileSize, y: (10 - 1) * tileSize, type: "banana" },
    { x: 12 * tileSize, y: (7 - 1) * tileSize, type: "banana" },
    { x: 4 * tileSize, y: (4 - 1) * tileSize, type: "banana" }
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
    items
  };
}
function getLevelData(levelNumber) {
  if (levelNumber === 2)
    return createLevel2();
  return createLevel1();
}

// src/game/game.ts
class Game {
  config;
  renderer;
  input;
  physics;
  character;
  enemyManager;
  itemManager;
  gameState;
  currentLevelData = getLevelData(1);
  lastUpdateTime = 0;
  camera = { x: 0, y: 0 };
  constructor(canvasId, config) {
    this.config = config;
    const canvas = document.getElementById(canvasId);
    if (!canvas)
      throw new Error(`Canvas with id '${canvasId}' not found`);
    this.renderer = new Renderer(canvas, config.canvasWidth, config.canvasHeight);
    this.input = new InputHandler;
    this.physics = new Physics;
    this.character = new Character(this.currentLevelData.startX, this.currentLevelData.startY);
    this.enemyManager = new EnemyManager;
    this.itemManager = new ItemManager;
    this.gameState = {
      currentLevel: 1,
      score: 0,
      lives: 3,
      health: 100,
      levelComplete: false,
      gameOver: false,
      paused: false
    };
    this.initializeLevel();
  }
  initializeLevel() {
    this.currentLevelData = getLevelData(this.gameState.currentLevel);
    this.character.reset(this.currentLevelData.startX, this.currentLevelData.startY);
    this.enemyManager.clear();
    this.itemManager.clear();
    for (const spawnPoint of this.currentLevelData.enemies) {
      const enemy = new Enemy(spawnPoint.type, spawnPoint.x, spawnPoint.y, spawnPoint.direction);
      this.enemyManager.addEnemy(enemy);
    }
    for (const spawnPoint of this.currentLevelData.items) {
      const item = new Item(spawnPoint.type, spawnPoint.x, spawnPoint.y);
      this.itemManager.addItem(item);
    }
  }
  update(deltaTime) {
    if (this.gameState.paused || this.gameState.gameOver)
      return;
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
      if (!tile.solid)
        continue;
      const tileBounds = {
        x: tile.x * this.currentLevelData.tileSize,
        y: tile.y * this.currentLevelData.tileSize,
        width: this.currentLevelData.tileSize,
        height: this.currentLevelData.tileSize
      };
      if (this.physics.checkCollision(charBounds, tileBounds)) {
        const direction = this.physics.getCollisionDirection(charBounds, tileBounds);
        if (direction) {
          this.physics.resolveCollision(this.character.body, tileBounds, direction);
          if (direction === "bottom") {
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
      height: this.config.canvasHeight * 0.1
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
      if (screenX + this.currentLevelData.tileSize < 0 || screenX > this.config.canvasWidth || screenY + this.currentLevelData.tileSize < 0 || screenY > this.config.canvasHeight) {
        continue;
      }
      if (tile.solid) {
        const color = tile.id === 1 ? { r: 139, g: 69, b: 19 } : { r: 100, g: 100, b: 100 };
        this.renderer.drawRect({
          x: screenX,
          y: screenY,
          width: this.currentLevelData.tileSize,
          height: this.currentLevelData.tileSize
        }, color);
      }
    }
    const endX = this.currentLevelData.endX - this.camera.x;
    const endY = this.currentLevelData.endY - this.camera.y;
    this.renderer.drawRect({
      x: endX,
      y: endY,
      width: 32,
      height: 32
    }, { r: 255, g: 215, b: 0 });
  }
  renderCharacter() {
    const screenX = this.character.body.position.x - this.camera.x;
    const screenY = this.character.body.position.y - this.camera.y;
    this.renderer.drawRect({
      x: screenX,
      y: screenY,
      width: this.character.body.width,
      height: this.character.body.height
    }, this.character.direction > 0 ? { r: 255, g: 165, b: 0 } : { r: 200, g: 100, b: 0 });
  }
  renderEnemies() {
    for (const enemy of this.enemyManager.getEnemies()) {
      const screenX = enemy.body.position.x - this.camera.x;
      const screenY = enemy.body.position.y - this.camera.y;
      if (screenX + enemy.body.width < 0 || screenX > this.config.canvasWidth || screenY + enemy.body.height < 0 || screenY > this.config.canvasHeight) {
        continue;
      }
      this.renderer.drawRect({
        x: screenX,
        y: screenY,
        width: enemy.body.width,
        height: enemy.body.height
      }, { r: 220, g: 20, b: 60 });
    }
  }
  renderItems() {
    for (const item of this.itemManager.getItems()) {
      if (item.collected)
        continue;
      const screenX = item.x - this.camera.x;
      const screenY = item.y - this.camera.y;
      if (screenX + item.width < 0 || screenX > this.config.canvasWidth || screenY + item.height < 0 || screenY > this.config.canvasHeight) {
        continue;
      }
      const color = item.type === "banana" ? { r: 255, g: 255, b: 0 } : { r: 165, g: 42, b: 42 };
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
      this.renderer.drawText("GAME OVER", this.config.canvasWidth / 2 - 50, this.config.canvasHeight / 2, {
        r: 255,
        g: 0,
        b: 0
      }, 32);
    }
    if (this.gameState.levelComplete && this.gameState.currentLevel >= 2) {
      this.renderer.drawText("YOU WIN!", this.config.canvasWidth / 2 - 40, this.config.canvasHeight / 2, { r: 0, g: 255, b: 0 }, 32);
    }
  }
  run() {
    const gameLoop = (currentTime) => {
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

// src/main.ts
var config = {
  canvasWidth: 800,
  canvasHeight: 600,
  tileSize: 32,
  fps: 60,
  debug: false
};
function main() {
  const game = new Game("gameCanvas", config);
  game.run();
}
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", main);
} else {
  main();
}
