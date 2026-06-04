/**
 * useSystemResources - System resource monitoring composable
 */

import { onMounted, onUnmounted, ref } from '@vue/runtime-core'
import type { SystemResources } from '../types'

export function useSystemResources() {
  const resources = ref<SystemResources>({
    cpu: { usage: 0, cores: 1 },
    memory: { total: 0, used: 0, free: 0 },
    disk: { total: 0, used: 0, free: 0 },
  })

  let intervalId: any = null

  function startMonitoring(intervalMs: number = 1000): void {
    intervalId = setInterval(() => {
      // TODO: Implement actual resource monitoring
      resources.value = {
        cpu: { usage: Math.random() * 100, cores: 4 },
        memory: { total: 16000, used: 8000, free: 8000 },
        disk: { total: 500000, used: 250000, free: 250000 },
      }
    }, intervalMs)
  }

  function stopMonitoring(): void {
    if (intervalId) {
      clearInterval(intervalId)
      intervalId = null
    }
  }

  onMounted(() => {
    startMonitoring()
  })

  onUnmounted(() => {
    stopMonitoring()
  })

  return {
    resources,
    startMonitoring,
    stopMonitoring,
  }
}
