import { defineComponent, h, inject, warn } from 'vue'
import type { AnimeDraggableHandleProps } from '../public/types'
import { DRAGGABLE_HANDLE } from '../utils/draggable-context'

export type { AnimeDraggableHandleProps } from '../public/types'

export default defineComponent(
  (props: AnimeDraggableHandleProps, { slots }) => {
    const handle = inject(DRAGGABLE_HANDLE, null)
    if (!handle) warn('[nanime] <AnimeDraggableHandle> does nothing outside <AnimeDraggable>.')

    return () => h(props.tag ?? 'div', { ref: handle ?? undefined }, slots.default?.())
  },
  {
    name: 'AnimeDraggableHandle',
    props: {
      tag: { type: String, default: undefined },
    },
  },
)
