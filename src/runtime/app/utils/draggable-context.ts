import type { InjectionKey, ShallowRef } from 'vue'

export interface DraggableContainerContext {
  element: ShallowRef<HTMLElement | null>
  current: ShallowRef<{ value: unknown } | null>
}

export const DRAGGABLE_CONTAINER: InjectionKey<DraggableContainerContext> = Symbol('nanime-draggable-container')
export const DRAGGABLE_HANDLE: InjectionKey<ShallowRef<HTMLElement | null>> = Symbol('nanime-draggable-handle')
