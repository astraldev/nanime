# Styles and layout: for the reviewer

A finding says which reason below the code goes against, and what it will cost. Read the file of the same name in `writer/` too, where there is one.

**A style is decided by every rule that reaches the element.** Keep few sources, so the winner is obvious. `!important`, a global selector for one component, and a chain of fallbacks each hide who decides.

**A token is a role that themes can change.** A raw colour or a stray step does not follow the theme. Muting with opacity changes contrast with whatever is behind it.

**People notice what moves and what does not line up.** Space is reserved before content arrives: images by ratio, skeletons by the real size, changing numbers with `tabular-nums`. A state change moves nothing else. Structure does the aligning, and a nudge of one pixel hides the real cause.

**The real content is worse than the sample.** Check the longest text, the smallest screen, both themes and WCAG AA contrast. Do not hide content to make a layout fit.

## Facts

- `100svh` where `100dvh` would relayout. `line-height` has no unit. Missing steps are in `rem`.
- A length in `calc()` needs a unit even on zero.
- Pair a height query with a width condition, or it fires on a short desktop window.
- A hidden low-priority image never loads: show it, and hide it on error.
- A library does not assume Tailwind.
