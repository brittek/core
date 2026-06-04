/**
 * BKProcess - Process lifecycle component
 */

import { defineComponent, h } from '@vue/runtime-core'

export const BKProcess = defineComponent({
  name: 'BKProcess',
  props: {
    command: { type: String, required: true },
    args: { type: Array, default: () => [] },
    autoStart: { type: Boolean, default: true },
  },
  setup(props, { slots }) {
    // TODO: Implement process lifecycle management

    return () => {
      return h(
        'div',
        { class: 'bk-process' },
        slots.default ? slots.default() : [],
      )
    }
  },
})
