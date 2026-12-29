export const SHARED_ANIME_JS_CALLBACKS = [
  'onBegin',
  'onBeforeUpdate',
  'onUpdate',
  'onRender',
  'onLoop',
  'onPause',
  'onComplete',
]

type InstanceCallback<Instance> = (this: Instance, self: Instance) => unknown

export function mergeCallbacks<Instance>(read: () => InstanceCallback<Instance> | undefined, after: (self: Instance) => void) {
  return (self: Instance) => {
    read()?.call(self, self)
    after(self)
  }
}
