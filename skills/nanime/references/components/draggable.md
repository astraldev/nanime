# `<AnimeDraggable>`

Docs: https://nanimejs.netlify.app/components/draggable

Only `<AnimeDraggable>` is required. Add the other two for what they do:

| Need | Add |
|---|---|
| Drag an element, or each item of a `v-for` | `<AnimeDraggable>` alone |
| Drag from one part of the item | `<AnimeDraggableHandle>` inside the item |
| Keep items inside an element, or know which one is dragged | `<AnimeDraggableContainer>` around the items |

```vue
<template>
  <AnimeDraggableContainer v-slot="{ activeValue }">
    <AnimeDraggable v-for="card in cards" :key="card.id" :value="card.id" :class="{ dimmed: activeValue && activeValue !== card.id }">
      <AnimeDraggableHandle>⠿</AnimeDraggableHandle>
      {{ card.title }}
    </AnimeDraggable>
  </AnimeDraggableContainer>
</template>
```

- Do not call `useDraggable` for an element inside these components. Each
  `<AnimeDraggable>` creates one draggable, and its slot passes it on as
  `draggable`.
- `activeValue` is the `value` of the dragged item, so set `value` on every item.
- `detach` makes an item ignore the container around it: no bounds, not
  reported as `activeValue`.
- `options` takes the `useDraggable()` options. An `options.container` or
  `options.trigger` wins over the container and handle components.
- Style a drag with the `data-dragging` attribute, set on the item and on its
  container. A `detach` item does not set it on the container.
- `<AnimeDraggableHandle>` outside an `<AnimeDraggable>` does nothing and logs
  a warning.
- Adding or removing the handle later rebuilds the draggable, which puts the
  item back where it started.
- There is no keyboard support. Give keyboard users another way to do the
  same thing.
