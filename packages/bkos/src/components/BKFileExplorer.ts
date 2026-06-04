/**
 * BKFileExplorer - Reactive file browser component
 */

import { defineComponent, h } from '@vue/runtime-core'

export const BKFileExplorer = defineComponent({
  name: 'BKFileExplorer',
  props: {
    path: { type: String, default: '/' },
    showHidden: { type: Boolean, default: false },
  },
  emits: ['update:path', 'file-select', 'file-open'],
  setup(props, { emit, slots }) {
    // TODO: Implement file explorer UI

    return () => {
      return h(
        'div',
        { class: 'bk-file-explorer' },
        slots.default ? slots.default() : [],
      )
    }
  },
})
