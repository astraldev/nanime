# Motion: for the reviewer

A finding says which reason below the code goes against, and what it will cost. Read the file of the same name in `writer/` too, where there is one.

**Motion costs layout work on every frame, so only what changed should move.** Nothing animates on first load, idle loops pause, and reads of layout come before writes, since mixing them forces a reflow for each element.

**Two things that move one element fight each other.** CSS `:hover` and JavaScript must not both set a transform, and inline styles left behind win over the stylesheet.

## Facts

- On scroll and drag, `offsetWidth` and `scrollTop` cost less than `getBoundingClientRect()`.
- Animate movement as one `translate` and size as `scale`, so one does not overwrite the other.
- Elements animated by a FLIP library can be forced to `display: block`: centre inside them with flex.
