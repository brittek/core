/**
 * Core type definitions for BKOS
 */

export interface BKOSConfig {
  permissions: Permission[]
  sandbox?: boolean
  ipcEnabled?: boolean
  nativeRendering?: boolean
}

export type Permission =
  | 'filesystem'
  | 'process'
  | 'network'
  | 'window'
  | 'system'
  | 'ipc'

export interface ProcessInfo {
  pid: number
  name: string
  status: ProcessStatus
  memory: number
  cpu: number
  startTime: number
}

export type ProcessStatus = 'running' | 'sleeping' | 'stopped' | 'zombie'

export interface FileInfo {
  path: string
  name: string
  type: 'file' | 'directory' | 'symlink'
  size: number
  modified: number
  created: number
  permissions: FilePermissions
}

export interface FilePermissions {
  read: boolean
  write: boolean
  execute: boolean
}

export interface WindowOptions {
  title: string
  width: number
  height: number
  resizable?: boolean
  minimizable?: boolean
  maximizable?: boolean
  fullscreen?: boolean
  frame?: boolean
  transparent?: boolean
}

export interface SystemResources {
  cpu: {
    usage: number
    cores: number
  }
  memory: {
    total: number
    used: number
    free: number
  }
  disk: {
    total: number
    used: number
    free: number
  }
}

export interface IPCMessage<T = any> {
  channel: string
  data: T
  sender: number // PID
  timestamp: number
}

export interface IPCChannel {
  send<T = any>(message: T): void
  on<T = any>(callback: (message: IPCMessage<T>) => void): () => void
  once<T = any>(callback: (message: IPCMessage<T>) => void): void
}
