import { defineComponent, h, provide, shallowRef, type SlotsType } from 'vue'
import type { AnimeDraggableContainerProps, AnimeDraggableContainerSlotProps } from '../public/types'
import { DRAGGABLE_CONTAINER } from '../utils/draggable-context'

export type { AnimeDraggableContainerProps } from '../public/types'

export default defineComponent(
  (props: AnimeDraggableContainerProps, { slots }) => {
    const element = shallowRef<HTMLElement | null>(null)
    const current = shallowRef<{ value: unknown } | null>(null)
    provide(DRAGGABLE_CONTAINER, { element, current })

    return () => h(
      props.tag ?? 'div',
      { 'ref': element, 'data-dragging': current.value ? '' : undefined },
      slots.default?.({ activeValue: current.value?.value }),
    )
  },
  {
    name: 'AnimeDraggableContainer',
    props: {
      tag: { type: String, default: undefined },
    },
    slots: Object as SlotsType<{ default: AnimeDraggableContainerSlotProps }>,
  },
)
