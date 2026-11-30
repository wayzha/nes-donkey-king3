import type { Rect, Color, Sprite, Tile } from './types';

export class Renderer {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;

  constructor(canvas: HTMLCanvasElement, width: number, height: number) {
    this.canvas = canvas;
    this.width = width;
    this.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Failed to get 2D context');
    this.ctx = ctx;
    this.canvas.width = width;
    this.canvas.height = height;
  }

  clear(color: Color = { r: 135, g: 206, b: 235 }) {
    this.ctx.fillStyle = `rgb(${color.r}, ${color.g}, ${color.b})`;
    this.ctx.fillRect(0, 0, this.width, this.height);
  }

  drawRect(rect: Rect, color: Color, fill: boolean = true) {
    this.ctx.fillStyle = `rgba(${color.r}, ${color.g}, ${color.b}, ${color.a ?? 1})`;
    if (fill) {
      this.ctx.fillRect(rect.x, rect.y, rect.width, rect.height);
    } else {
      this.ctx.strokeRect(rect.x, rect.y, rect.width, rect.height);
    }
  }

  drawText(
    text: string,
    x: number,
    y: number,
    color: Color = { r: 255, g: 255, b: 255 },
    fontSize: number = 16,
  ) {
    this.ctx.fillStyle = `rgb(${color.r}, ${color.g}, ${color.b})`;
    this.ctx.font = `${fontSize}px Arial`;
    this.ctx.fillText(text, x, y);
  }

  drawSprite(sprite: Sprite, imageData?: ImageData) {
    if (!sprite.visible) return;

    if (imageData) {
      this.ctx.putImageData(imageData, sprite.x, sprite.y);
    } else {
      this.ctx.fillStyle = '#FF0000';
      this.ctx.fillRect(sprite.x, sprite.y, sprite.width, sprite.height);
    }
  }

  drawTile(tile: Tile, tileSize: number, color: Color) {
    this.ctx.fillStyle = `rgb(${color.r}, ${color.g}, ${color.b})`;
    this.ctx.fillRect(tile.x * tileSize, tile.y * tileSize, tileSize, tileSize);

    if (tile.hazard) {
      this.ctx.fillStyle = '#FF4444';
      this.ctx.fillRect(
        tile.x * tileSize + 2,
        tile.y * tileSize + 2,
        tileSize - 4,
        tileSize - 4,
      );
    }
  }

  drawCircle(x: number, y: number, radius: number, color: Color) {
    this.ctx.fillStyle = `rgb(${color.r}, ${color.g}, ${color.b})`;
    this.ctx.beginPath();
    this.ctx.arc(x, y, radius, 0, Math.PI * 2);
    this.ctx.fill();
  }

  setAlpha(alpha: number) {
    this.ctx.globalAlpha = alpha;
  }

  resetAlpha() {
    this.ctx.globalAlpha = 1;
  }

  getImageData(x: number, y: number, width: number, height: number): ImageData {
    return this.ctx.getImageData(x, y, width, height);
  }

  putImageData(imageData: ImageData, x: number, y: number) {
    this.ctx.putImageData(imageData, x, y);
  }
}
