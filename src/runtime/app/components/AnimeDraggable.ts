import { computed, defineComponent, h, inject, onBeforeUnmount, provide, shallowRef, unref, watch, type SlotsType } from 'vue'
import type { Draggable } from 'animejs'
import type { AnimeDraggableProps, AnimeDraggableSlotProps } from '../public/types'
import { useDraggable } from '../composables/useDraggable'
import { useComposableDefaults } from '../utils/component-defaults'
import { DRAGGABLE_CONTAINER, DRAGGABLE_HANDLE } from '../utils/draggable-context'
import { mergeCallbacks } from '../utils/instance/shared-callbacks'
import { normalizeLayoutTarget } from '../utils/targets'

export type { AnimeDraggableProps } from '../public/types'

type DraggableCallback = 'onGrab' | 'onDrag' | 'onRelease' | 'onSnap' | 'onSettle'

export default defineComponent(
  (props: AnimeDraggableProps, { slots, emit, expose }) => {
    const element = shallowRef<HTMLElement | null>(null)
    const handle = shallowRef<HTMLElement | null>(null)
    const dragging = shallowRef(false)
    const closest = inject(DRAGGABLE_CONTAINER, null)
    const container = computed(() => props.detach ? null : closest)
    const resolveDefaults = useComposableDefaults('draggable')
    let drag: { value: unknown } | null = null
    let grabbed: Draggable | null = null

    function start(self: Draggable) {
      dragging.value = true
      grabbed = self
      drag = { value: props.value }
      if (container.value) container.value.current.value = drag
    }

    function end() {
      dragging.value = false
      if (closest && closest.current.value === drag) closest.current.value = null
      drag = null
      grabbed = null
    }

    const listener = (name: DraggableCallback) => () => props.options?.[name] ?? resolveDefaults()?.[name]

    const callbacks = {
      onGrab: mergeCallbacks(
        listener('onGrab'),
        (self: Draggable) => {
          start(self)
          emit('grab', self)
        },
      ),
      onDrag: mergeCallbacks(
        listener('onDrag'),
        (self: Draggable) => {
          emit('drag', self)
        },
      ),
      onRelease: mergeCallbacks(
        listener('onRelease'),
        (self: Draggable) => {
          end()
          emit('release', self)
        },
      ),
      onSnap: mergeCallbacks(
        listener('onSnap'),
        (self: Draggable) => {
          emit('snap', self)
        },
      ),
      onSettle: mergeCallbacks(
        listener('onSettle'),
        (self: Draggable) => {
          emit('settle', self)
        },
      ),
    }

    const draggable = useDraggable(element, computed(() => ({
      ...props.options,
      ...callbacks,
      trigger: normalizeLayoutTarget(props.options?.trigger) ?? handle.value,
      container: unref(props.options?.container) ?? container.value?.element.value,
    })))

    watch(() => props.disabled, (disabled, wasDisabled) => {
      if (disabled) {
        draggable.disable()
        if (grabbed) callbacks.onRelease(grabbed)
      }
      else if (wasDisabled) draggable.enable()
    }, { immediate: true })

    onBeforeUnmount(end)
    provide(DRAGGABLE_HANDLE, handle)
    expose({ draggable })

    return () => h(
      props.tag ?? 'div',
      { 'ref': element, 'data-dragging': dragging.value ? '' : undefined },
      slots.default?.({ dragging: dragging.value, draggable }),
    )
  },
  {
    name: 'AnimeDraggable',
    props: {
      tag: { type: String, default: undefined },
      value: null,
      disabled: Boolean,
      detach: Boolean,
      options: null,
    },
    emits: {
      grab: (_draggable: Draggable) => true,
      drag: (_draggable: Draggable) => true,
      release: (_draggable: Draggable) => true,
      snap: (_draggable: Draggable) => true,
      settle: (_draggable: Draggable) => true,
    },
    slots: Object as SlotsType<{ default: AnimeDraggableSlotProps }>,
  },
)
