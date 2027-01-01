# `useDraggable`

Docs: https://nanimejs.netlify.app/composables/use-draggable

## Draggable list items

Use [`<AnimeDraggable>`](../components/draggable.md), one per item. To drop
an item out of the list, hide its handle with `v-if` inside an
`<AnimeTransition>` and remove it from the array only in `@after-leave`.
`useDraggable` reverts its draggable when the component unmounts, and the
revert moves the element back to where the drag started. Removing the item
on release makes it jump back to its slot before it fades.

## Release, bounds and the throw

- A release past the bounds tweens back over the release spring's settle
  time, with or without a throw. `velocityMultiplier: 0` removes only the
  throw. To make the return instant, finish it in `onRelease`, which runs
  after that tween starts: call `stop()`, then `setX()` and `setY()` with the
  clamped values.
- `container` can be a function that returns `[top, right, bottom, left]`,
  as bounds on `x` and `y`. It is called again on `refresh()`, so bounds that
  depend on state need no rebuild.
- `onDrag` runs before the frame that moves the element, so `self.x` is one
  step behind there. Read the position in `onUpdate`.
- The default `cursor` shows `grab` when the pointer enters the trigger.

## A trigger that is not there yet

A `trigger` ref that is `null` leaves the whole target as the handle. Set it
later, for example once a widget has rendered the handle, and the draggable
is rebuilt on the new element.

## Moving a draggable element yourself

Never start your own animation on the `x` or `y` of a draggable element. The
draggable reads its position from its own tweens, and a second `translate`
animation replaces them, so the next drag starts from a stale value. Tween a
plain object and write each frame with `setX(v, true)` and `setY(v, true)`.
`scale` on the same element is not the draggable's, so it can be set
alongside. Set `x`, `y` and `scale` in that order the first time, so the
translate stays outside the scale.

## Layout changes during a drag

A draggable moves its element with `translate`, as an offset from the
element's layout box. The offset is the pointer's travel since the grab, so
anything that moves the box while the element is held (a DOM move, an
animating parent, a resize) carries the element away from the pointer.

Keep the held element's box where it is until release. Change what is
around it while it is held, and apply its own change on release, where the
box's move and the draggable's release animation can run together.

Correcting the offset during the drag is harder. `setX()` is overwritten by
the next update, and an axis `modifier` that subtracts the box's movement
needs a second correction on release.
