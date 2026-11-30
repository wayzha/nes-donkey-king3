import type { PhysicsBody, InputState } from './types';

export class Character {
  body: PhysicsBody;
  jumpPower: number = 10;
  moveSpeed: number = 5;
  jumpCooldown: number = 0;
  isJumping: boolean = false;
  direction: number = 1;
  animationFrame: number = 0;
  animationCounter: number = 0;

  constructor(x: number, y: number, width: number = 16, height: number = 24) {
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
      collidable: true,
    };
  }

  update(input: InputState, deltaTime: number) {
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

  setGrounded(grounded: boolean) {
    this.body.grounded = grounded;
    if (!grounded) {
      this.isJumping = true;
    }
  }

  takeDamage(amount: number = 1): number {
    return amount;
  }

  reset(x: number, y: number) {
    this.body.position = { x, y };
    this.body.velocity = { x: 0, y: 0 };
    this.body.grounded = false;
    this.animationFrame = 0;
    this.animationCounter = 0;
  }
}
