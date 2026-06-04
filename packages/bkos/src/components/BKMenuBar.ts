/**
 * BKMenuBar - Native menu bar component
 */

import { defineComponent, h } from '@vue/runtime-core'

export const BKMenuBar = defineComponent({
  name: 'BKMenuBar',
  props: {
    menus: { type: Array, default: () => [] },
  },
  setup(props, { slots }) {
    // TODO: Implement native menu bar

    return () => {
      return h(
        'div',
        { class: 'bk-menu-bar' },
        slots.default ? slots.default() : [],
      )
    }
  },
})
