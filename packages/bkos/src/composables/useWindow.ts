/**
 * useWindow - Native window control composable
 */

import { ref } from '@vue/runtime-core'

export function useWindow() {
  const title = ref('Untitled')
  const isVisible = ref(true)
  const isFocused = ref(false)

  function setTitle(newTitle: string): void {
    title.value = newTitle
  }

  function show(): void {
    isVisible.value = true
  }

  function hide(): void {
    isVisible.value = false
  }

  function focus(): void {
    isFocused.value = true
  }

  function minimize(): void {}

  function maximize(): void {}

  function close(): void {
    isVisible.value = false
  }

  function on(event: string, callback: () => void): () => void {
    return () => {}
  }

  return {
    title,
    isVisible,
    isFocused,
    setTitle,
    show,
    hide,
    focus,
    minimize,
    maximize,
    close,
    on,
  }
}
