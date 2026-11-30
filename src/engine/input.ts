import type { InputState } from './types';

export class InputHandler {
  state: InputState = {
    left: false,
    right: false,
    jump: false,
    down: false,
  };

  private keyMap: Record<string, keyof InputState> = {
    ArrowLeft: 'left',
    KeyA: 'left',
    ArrowRight: 'right',
    KeyD: 'right',
    Space: 'jump',
    ArrowUp: 'jump',
    KeyW: 'jump',
    ArrowDown: 'down',
    KeyS: 'down',
  };

  constructor() {
    window.addEventListener('keydown', (e) => this.handleKeyDown(e));
    window.addEventListener('keyup', (e) => this.handleKeyUp(e));
  }

  private handleKeyDown(event: KeyboardEvent) {
    const key = this.keyMap[event.code];
    if (key) {
      this.state[key] = true;
      event.preventDefault();
    }
  }

  private handleKeyUp(event: KeyboardEvent) {
    const key = this.keyMap[event.code];
    if (key) {
      this.state[key] = false;
      event.preventDefault();
    }
  }

  getState(): InputState {
    return { ...this.state };
  }

  reset() {
    this.state = {
      left: false,
      right: false,
      jump: false,
      down: false,
    };
  }
}
