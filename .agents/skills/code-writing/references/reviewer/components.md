# Components: for the reviewer

A finding says which reason below the code goes against, and what it will cost. Read the file of the same name in `writer/` too, where there is one.

**Callers should get exactly what they asked for, and be able to change what they see.** Anything inferred, hidden or fixed becomes a workaround in their code. One flag never implies another, and size and position are the caller's.

**A shared component that knows one page belongs to that page.** Look for a prop, branch or text that names a feature, a route or a caller. What differs should come in through a slot. Sections that look different are different components, not one with a field for every case.

**The markup is part of the promise.** No wrapper without a style or a meaning, and a new part matches its neighbours in space, radius, icons and tags.

## Facts

- Key lists by a stable id: a rename or a new order must not remount an item.
- Sequences use timers that can be cancelled, never `sleep()`.
- Outside Tailwind, a region the caller may style has a stable class or `part`.
