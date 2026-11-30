import type { PhysicsBody, Rect } from '../engine/types';
import { Physics } from '../engine/physics';

export class Enemy {
  body: PhysicsBody;
  type: string;
  direction: number;
  patrolDistance: number = 100;
  startX: number;
  health: number = 1;
  animationFrame: number = 0;
  animationCounter: number = 0;

  constructor(
    type: string,
    x: number,
    y: number,
    direction: number = 1,
    width: number = 24,
    height: number = 24,
  ) {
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
      collidable: true,
    };
  }

  update(deltaTime: number) {
    this.animationCounter += deltaTime;
    if (this.animationCounter > 0.1) {
      this.animationFrame = (this.animationFrame + 1) % 2;
      this.animationCounter = 0;
    }

    if (this.type === 'barrel') {
      this.body.velocity.x = this.direction * 2;

      if (Math.abs(this.body.position.x - this.startX) > this.patrolDistance) {
        this.direction *= -1;
      }
    }
  }

  takeDamage(amount: number = 1) {
    this.health -= amount;
    return this.health <= 0;
  }

  getBounds(): Rect {
    return {
      x: this.body.position.x,
      y: this.body.position.y,
      width: this.body.width,
      height: this.body.height,
    };
  }
}

export class EnemyManager {
  enemies: Enemy[] = [];
  physics: Physics;

  constructor() {
    this.physics = new Physics();
  }

  addEnemy(enemy: Enemy) {
    this.enemies.push(enemy);
  }

  removeEnemy(index: number) {
    this.enemies.splice(index, 1);
  }

  update(deltaTime: number) {
    for (const enemy of this.enemies) {
      this.physics.update(enemy.body, deltaTime);
      enemy.update(deltaTime);
    }
  }

  checkCollisionWithCharacter(characterBounds: Rect): Enemy | null {
    for (const enemy of this.enemies) {
      if (this.physics.checkCollision(characterBounds, enemy.getBounds())) {
        return enemy;
      }
    }
    return null;
  }

  getEnemies(): Enemy[] {
    return this.enemies;
  }

  clear() {
    this.enemies = [];
  }
}
