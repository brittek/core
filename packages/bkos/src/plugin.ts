/**
 * BKOS Vue plugin
 */

import type { App, Plugin } from '@vue/runtime-core'
import type { BKOSConfig } from './types'
import { SystemBridge } from './system/bridge'

export interface BKOSOptions {
  permissions?: BKOSConfig['permissions']
  sandbox?: boolean
  ipcEnabled?: boolean
  nativeRendering?: boolean
}

const BKOS_KEY = Symbol('bkos')

export interface BKOSInstance {
  config: BKOSConfig
  bridge: SystemBridge
  version: string
}

export function createBKOS(options: BKOSOptions = {}): Plugin {
  const config: BKOSConfig = {
    permissions: options.permissions || [],
    sandbox: options.sandbox ?? true,
    ipcEnabled: options.ipcEnabled ?? true,
    nativeRendering: options.nativeRendering ?? true,
  }

  const bridge = new SystemBridge(config)

  const bkosInstance: BKOSInstance = {
    config,
    bridge,
    version: __VERSION__,
  }

  return {
    install(app: App) {
      // Provide BKOS instance globally
      app.provide(BKOS_KEY, bkosInstance)

      // Add global properties
      app.config.globalProperties.$bkos = bkosInstance

      // Initialize system bridge
      bridge.initialize()

      // Cleanup on unmount
      app.config.errorHandler = (err, instance, info) => {
        console.error('[BKOS Error]:', err, info)
      }
    },
  }
}

// Export injection key
export { BKOS_KEY }
