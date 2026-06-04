/**
 * useIPC - Inter-process communication composable
 */

import { onUnmounted } from '@vue/runtime-core'
import type { IPCChannel, IPCMessage } from '../types'

export function useIPC() {
  const channels = new Map<string, IPCChannel>()

  function createChannel(channelName: string): IPCChannel {
    if (channels.has(channelName)) {
      return channels.get(channelName)!
    }

    const listeners = new Set<(message: IPCMessage) => void>()

    const channel: IPCChannel = {
      send(data: any): void {
        // TODO: Implement actual IPC sending
      },

      on(callback: (message: IPCMessage) => void): () => void {
        listeners.add(callback)
        return () => {
          listeners.delete(callback)
        }
      },

      once(callback: (message: IPCMessage) => void): void {
        const remove = channel.on(message => {
          callback(message)
          remove()
        })
      },
    }

    channels.set(channelName, channel)
    return channel
  }

  function removeChannel(channelName: string): void {
    channels.delete(channelName)
  }

  onUnmounted(() => {
    channels.clear()
  })

  return {
    createChannel,
    removeChannel,
  }
}
