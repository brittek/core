/**
 * WindowManager - Native window management
 */

import type { WindowOptions } from '../types'

export class WindowManager {
  private windows = new Map<number, WindowOptions>()
  private nextId = 1

  create(options: WindowOptions): number {
    const windowId = this.nextId++
    this.windows.set(windowId, options)
    return windowId
  }

  destroy(windowId: number): void {
    this.windows.delete(windowId)
  }

  setTitle(windowId: number, title: string): void {
    const window = this.windows.get(windowId)
    if (window) {
      window.title = title
    }
  }

  show(windowId: number): void {}

  hide(windowId: number): void {}

  focus(windowId: number): void {}

  getWindow(windowId: number): WindowOptions | undefined {
    return this.windows.get(windowId)
  }
}
