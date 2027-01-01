# `useWaapiTimeline`

Docs: https://nanimejs.netlify.app/composables/use-waapi-timeline

Experimental. Import it from `#nanime/experimental` in Nuxt or
`nanime/experimental` in Vue. It is not auto-imported and ships as its own
entry.

```ts
import { useWaapiTimeline } from '#nanime/experimental'

const timeline = useWaapiTimeline()

timeline.point('open', 0)
timeline.tween(panel, { opacity: [0, 1], at: 'open', ease: 'ease-out' })
timeline.callback(() => emit('opened'), 'open')
timeline.play()
```


## The browser owns the clock

Every property in a tween becomes a WAAPI `Animation` with its own delay and
end delay, aligned to one null-target clock. No JavaScript runs per frame,
except the callback loop when the timeline has callbacks.

The composable returns a plain object. Its methods are closures, so
destructuring them works.


## Positions

`at` accepts:

- a number in milliseconds
- a point name, defined with `point('open', 0)`
- `<`, the previous tween's start
- a shift from the previous tween's start, `<+150`, `<-20%`, `<+0.2s`
- a shift from a point, `open+150`, `open-20%`

An omitted `at` starts the tween when the previous tween ends, or at `0` for
the first tween. Each tween in a row plays after the last without `at`. Give
`at: '<'` to start two tweens together.

`<` differs from AnimeJS. Its `<` is the previous tween's end and `<<` is its
start. Here `<` is the start and `<<` is not supported. AnimeJS appends an
omitted position to the end of the whole timeline, while here it follows the
previous tween registered.

A callback uses the same positions, but one before `0` is an error. A callback
time counts toward `duration`, but a callback is not the previous tween for
later `<` shifts.

A string that is not a point or a `<` shift is read as a point name and
is an error: `'120'` and `'20%'` both fail. Write a time as a number.


## Registration freezes the timeline on the first build

The first `play()`, `reverse()`, `restart()`, `alternate()` or `seek()`
builds the timeline. After it, `tween()`, `point()` and `callback()` are errors.
Playback calls in `setup()` queue until mount, so tweens added after a
queued `play()` still count. Each registration call validates its arguments,
so a bad position or value is an error at that call, not at the first play.
An error throws in development. In production it is logged with
`console.error` and the call is skipped.

Targets resolve once, at the build. A `null` target is skipped with no
error, and a `v-if` element that renders again is a new element the build
never saw. Watch the template ref and call `cancel().play()` to resolve it
again. `cancel()` keeps the registered tweens, points and callbacks.


## Values go to WAAPI as-is

CSS properties such as `translate`, `rotate`, `scale` and `opacity` work.
Lengths need units (`'160px'`). AnimeJS transform names such as `x`, `y`,
`translateX` and `translateY` are not CSS properties, so they do nothing with
no error. A `stagger()` value as a CSS property throws, and as `delay` or
`duration` it becomes `0`. A property takes `[from, to]`,
`{ from, to }`, three or more stops (`opacity: [0, 1, 0.6]`), or a single
value that animates from the current value. Stops are evenly spaced and share
one type. The tween's `ease` shapes the progress of the whole tween, not each
segment between stops. Give a later tween on the same property the previous
tween's `to` as its `from`, or the element jumps.

Stops that need different timing or easing are a chain of tweens, one per
stop. Register the tweens in order with no `at`, so each starts when the last
ends. The previous tween is the last one registered, whatever its property,
so register one chain at a time. Overlapping tweens on one CSS
property replace each other, so properties with different timing each get
their own chain.


## Playback

`play()` from a pause continues, while running backward it turns around in
place, and after the timeline finishes it replays from `0`. `reverse()`
mirrors it, so before the first play it starts from the end. `alternate()` on a timeline that has not played yet plays
forward. `seek()` keeps a running timeline running unless it lands on an
end.

Only `isRunning` is a ref. `duration`, `currentTime`, `progress`, `paused`
and `completed` are plain getters, so read them in a `watch` on `isRunning`
or a `requestAnimationFrame` loop.


## Fill is chosen per element and property

With `fill: 'auto'`, the first tween on a property fills both, and later
tweens fill forwards. This keeps a later tween's `from` value from winning
before the earlier tween runs. Set `fill` to `'none'`, `'forwards'` or
`'both'` to apply one mode to every animation.

The first tween on a property applies its `from` value as soon as the
timeline is built, even if that tween starts later.

The timeline persists every animation. Chrome removes a finished fill
animation when a later tween covers the same property, and reverse would
jump to the element's base value between the two tweens without it.


## Easing

`ease` takes a CSS easing string: `'ease-out'`, `'cubic-bezier(...)'`,
`'steps(...)'` or `'linear(...)'`. Convert an AnimeJS easing, function or
spring yourself with `waapi.convertEase()` from `animejs/waapi`, and set
`duration` yourself for a spring. A string that is not a CSS easing logs a
warning once and falls back to `'linear'`.

For a different reverse feel, pass `ease: { forward, reverse }`. No curve is
derived for you, and `reverse` defaults to `forward`. Since reverse walks a
curve backwards, `{ forward: 'ease-out', reverse: 'ease-in' }` starts fast in
both directions.

When `reverse()` or `play()` changes the direction while the timeline runs or
is paused, a tween already in progress keeps its current value and runs the
rest of its course on the other curve. It can end slightly before or after
the timeline does, and an overshooting curve such as `back` or `elastic` can
make it jump slightly. Callbacks still run at their set times.


## Several timelines on one element

Each timeline owns its own browser animations, and they stay applied after
the timeline finishes or sits at `0` after a `reverse()`. When two timelines
animate the same property, the one built last wins, including while it is
only holding a value, so a rested timeline can cover one that is playing and
nothing moves, with no error.

- Cancel a timeline once it rests where it should no longer apply:
  `watch(timeline.isRunning, running => { if (!running && timeline.currentTime === 0) timeline.cancel() }, { flush: 'sync' })`.
  One that must hold its end value, such as an "on" state, is released only
  after its `reverse()` finishes.
- To hand a property from one timeline to another, `cancel()` the old one in
  the same tick as the new `play()`. No frame is drawn between the two calls.
- `seek(duration)` on a timeline that has not played builds it and holds the
  end value, so it can stand in for a timeline that already ran.
- A motion that is the same both ways is one timeline: `play()`, then
  `reverse()`. Set `ease: { forward, reverse }` with the mirrored curve, or the
  way back runs on the wrong one. The mirror of quad-out
  (`cubic-bezier(0.333, 0.667, 0.667, 1)`) is
  `cubic-bezier(0.333, 0, 0.667, 0.333)`.
- Values chosen at random on each run cannot go into a timeline, because
  registration freezes at the first build. Split the sequence into timelines
  and start each from a callback or a timer.

## Callbacks

`callback(fn, at?)` and `callback({ fn, at })` run when the playhead crosses
the time. They run in reverse order when the timeline plays backward. A
pause flushes up to the pause time, and the clock's finish flushes to its
end. `seek()` does not run callbacks. Reduced motion runs every callback
once without the loop.

`fn` receives `'forward'` or `'backward'`. For an effect meant for one
direction, pass `{ forward, backward }` instead of a function and leave the
other out. A callback runs on a frame, so a timeline started from it begins up
to one frame late.

The `releaseAt: 'start' | 'end' | 'both'` option stops a resting timeline from
applying its values at that position, so two timelines on one property no
longer cover each other. It replaces calling `cancel()` from an `isRunning`
watcher. Playing again applies the values again.

The `onComplete` option runs when the timeline plays forward to its end and
stops. Playing backward to `0` and `seek()` do not call it.

Callbacks use one `requestAnimationFrame` loop. In a hidden tab the loop
pauses, so they run together on the next frame or when the clock ends.


## The Vue-free factory

`createWaapiTimeline()` returns the same timeline without Vue lifecycle:
`isRunning` is a boolean, targets are DOM targets or a function returning
one, and there is no mount step. It ignores the module's `reducedMotion`
setting unless you pass `isReducedMotion`. Call `cancel()` when you are done.

`useWaapiTimeline()` adds the mount queue, Vue targets and a reactive
`isRunning` ref.


## Recreating CSS keyframes and loops

- A CSS `@keyframes` with per-keyframe easing is one tween per segment, each
  with its own `at`, `duration` and `ease`. Write the offsets as percentages of
  one loop length (`at: (from / 100) * loop`), and put a hold at the start in
  the first tween's `from`, which applies at build. No hold tween is needed.
- There is no `loop`. To repeat, restart when the clock stops:
  `watch(timeline.isRunning, running => { if (!running && looping.value) timeline.restart() })`.
  Pause by clearing the flag first, or the watcher restarts it.
- `fill` tweens blend in sRGB like CSS, so a colour flash matches a CSS
  original with no workaround. `useAnimate` needs one.
- `translate` and `scale` work on SVG child elements, so a part can live in its
  own `<svg>`. A `<mask>` defined in one svg applies from the others.
- CSS `translate`, `rotate` and `scale` apply before `transform`, in that
  order. A part that animates `scale` and keeps a percent offset in
  `transform` has the offset scaled; an offset that must stay unscaled goes in
  the `translate` property.
- To compare with a CSS original, pause both and compare `getBoundingClientRect()`
  per frame. CSS animations need `getAnimations({ subtree: true })`, or only the
  element's own animations pause.

## Not supported

- Keyframe offsets and per-keyframe easing
- `onBegin`, `onUpdate`, `onComplete` and `then()`
- `loop`, `sync`, `set`, `remove` and `stretch`
- JS object targets and SVG attributes outside CSS
- Automatic rebuilds when a target or parameter changes
