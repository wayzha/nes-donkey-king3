import type { PhysicsBody, Vector2, Rect } from './types';

export class Physics {
  gravity: number = 0.5;
  maxVelocity: number = 15;

  update(body: PhysicsBody, deltaTime: number) {
    if (!body.collidable) return;

    body.velocity.y += this.gravity * deltaTime;
    body.velocity.x *= (1 - body.friction * deltaTime);

    if (Math.abs(body.velocity.x) > this.maxVelocity) {
      body.velocity.x = Math.sign(body.velocity.x) * this.maxVelocity;
    }

    if (Math.abs(body.velocity.y) > this.maxVelocity * 2) {
      body.velocity.y = Math.sign(body.velocity.y) * this.maxVelocity * 2;
    }

    body.position.x += body.velocity.x * deltaTime;
    body.position.y += body.velocity.y * deltaTime;
  }

  getBounds(body: PhysicsBody): Rect {
    return {
      x: body.position.x,
      y: body.position.y,
      width: body.width,
      height: body.height,
    };
  }

  checkCollision(rect1: Rect, rect2: Rect): boolean {
    return (
      rect1.x < rect2.x + rect2.width &&
      rect1.x + rect1.width > rect2.x &&
      rect1.y < rect2.y + rect2.height &&
      rect1.y + rect1.height > rect2.y
    );
  }

  resolveCollision(body1: PhysicsBody, body2: Rect, direction: 'top' | 'bottom' | 'left' | 'right') {
    const bounds1 = this.getBounds(body1);

    if (direction === 'bottom') {
      body1.position.y = body2.y - bounds1.height;
      body1.velocity.y = 0;
      body1.grounded = true;
    } else if (direction === 'top') {
      body1.position.y = body2.y + body2.height;
      body1.velocity.y = 0;
    } else if (direction === 'left') {
      body1.position.x = body2.x + body2.width;
      body1.velocity.x = 0;
    } else if (direction === 'right') {
      body1.position.x = body2.x - bounds1.width;
      body1.velocity.x = 0;
    }
  }

  getCollisionDirection(rect1: Rect, rect2: Rect): 'top' | 'bottom' | 'left' | 'right' | null {
    const dx = rect1.x + rect1.width / 2 - (rect2.x + rect2.width / 2);
    const dy = rect1.y + rect1.height / 2 - (rect2.y + rect2.height / 2);

    const width = (rect1.width + rect2.width) / 2;
    const height = (rect1.height + rect2.height) / 2;

    const crossWidth = width * dy;
    const crossHeight = height * dx;

    if (Math.abs(crossWidth) > Math.abs(crossHeight)) {
      return dy > 0 ? 'bottom' : 'top';
    }

    return dx > 0 ? 'right' : 'left';
  }
}
