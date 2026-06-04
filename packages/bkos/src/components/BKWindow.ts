/**
 * BKWindow - Native OS window component
 */

import { defineComponent, h } from '@vue/runtime-core'

export const BKWindow = defineComponent({
  name: 'BKWindow',
  props: {
    title: { type: String, default: 'Window' },
    width: { type: Number, default: 800 },
    height: { type: Number, default: 600 },
    resizable: { type: Boolean, default: true },
    minimizable: { type: Boolean, default: true },
    maximizable: { type: Boolean, default: true },
    fullscreen: { type: Boolean, default: false },
    frame: { type: Boolean, default: true },
    transparent: { type: Boolean, default: false },
  },
  setup(props, { slots }) {
    // TODO: Implement native window creation

    return () => {
      return h(
        'div',
        { class: 'bk-window' },
        slots.default ? slots.default() : [],
      )
    }
  },
})
