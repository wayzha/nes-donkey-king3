import type { Rect } from '../engine/types';

export class Item {
  x: number;
  y: number;
  type: string;
  collected: boolean = false;
  width: number;
  height: number;
  animationFrame: number = 0;
  animationCounter: number = 0;

  constructor(type: string, x: number, y: number, size: number = 16) {
    this.type = type;
    this.x = x;
    this.y = y;
    this.width = size;
    this.height = size;
  }

  update(deltaTime: number) {
    this.animationCounter += deltaTime;
    if (this.animationCounter > 0.15) {
      this.animationFrame = (this.animationFrame + 1) % 2;
      this.animationCounter = 0;
    }

    this.y += Math.sin(this.animationCounter * 10) * 0.5;
  }

  getBounds(): Rect {
    return {
      x: this.x,
      y: this.y,
      width: this.width,
      height: this.height,
    };
  }

  collect(): number {
    this.collected = true;
    if (this.type === 'banana') return 10;
    if (this.type === 'barrel') return 50;
    return 0;
  }
}

export class ItemManager {
  items: Item[] = [];

  addItem(item: Item) {
    this.items.push(item);
  }

  removeItem(index: number) {
    this.items.splice(index, 1);
  }

  update(deltaTime: number) {
    for (const item of this.items) {
      if (!item.collected) {
        item.update(deltaTime);
      }
    }
  }

  checkCollisionWithCharacter(characterBounds: Rect): Item | null {
    for (const item of this.items) {
      if (!item.collected) {
        const itemBounds = item.getBounds();
        if (
          characterBounds.x < itemBounds.x + itemBounds.width &&
          characterBounds.x + characterBounds.width > itemBounds.x &&
          characterBounds.y < itemBounds.y + itemBounds.height &&
          characterBounds.y + characterBounds.height > itemBounds.y
        ) {
          return item;
        }
      }
    }
    return null;
  }

  getItems(): Item[] {
    return this.items;
  }

  clear() {
    this.items = [];
  }
}
