/**
 * BKSystemTray - System tray integration component
 */

import { defineComponent, h } from '@vue/runtime-core'

export const BKSystemTray = defineComponent({
  name: 'BKSystemTray',
  props: {
    icon: { type: String, required: true },
    tooltip: { type: String, default: '' },
  },
  setup(props, { slots }) {
    // TODO: Implement system tray integration

    return () => {
      return h(
        'div',
        { class: 'bk-system-tray' },
        slots.default ? slots.default() : [],
      )
    }
  },
})
