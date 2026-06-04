/**
 * @brittek/bkos - Brittek Operating System integration for Vue.js
 *
 * Main entry point for BKOS package
 */

// Core plugin
export { createBKOS, type BKOSOptions } from './plugin'

// Composables
export { useProcess } from './composables/useProcess'
export { useFileSystem } from './composables/useFileSystem'
export { useWindow } from './composables/useWindow'
export { useSystemResources } from './composables/useSystemResources'
export { useIPC } from './composables/useIPC'

// Components
export { BKWindow } from './components/BKWindow'
export { BKProcess } from './components/BKProcess'
export { BKFileExplorer } from './components/BKFileExplorer'
export { BKSystemTray } from './components/BKSystemTray'
export { BKMenuBar } from './components/BKMenuBar'

// System layer
export { SystemBridge } from './system/bridge'
export { ProcessManager } from './system/process'
export { FileSystemManager } from './system/filesystem'
export { WindowManager } from './system/window'

// Types
export type * from './types'

// Version
export const version = __VERSION__
