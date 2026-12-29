# Interface: for the reviewer

A finding says which reason below the code goes against, and what it will cost. Read the file of the same name in `writer/` too, where there is one.

**The browser's own controls bring keyboard support, focus, layering and every engine's fixes for free.** A script that copies them has to keep all of that working. Before one is replaced, list the cases it handled and keep each.

**The screen should never claim something that is not so, leave someone stuck, or act on what they cannot see.** An outage must not look like an empty list. Loading ends. A selection covers only what is visible. Content stays until the server has answered.

**Keyboard and screen reader users get only what the markup says.** Real buttons, links and labels, and ARIA that follows real state and says it once: a toggle changes its label or its pressed state, not both. Nothing important is told by colour, hover or a tooltip alone. What is unavailable cannot be reached by keyboard either.

**One source for each picture, sized for where it shows.** Icons come from the set, and brand marks from their owner.

**People who know a library should be able to use its wrapper without learning anything new.** Its names, defaults and behaviour stay, and callers never have to import the library.

**A demo is copied, so it has to be the real thing and show one idea.**

## Facts

- The top layer covers everything: before a modal becomes a `<dialog>`, check that nothing must appear above it.
- CSS anchor positioning was unreliable with flips and arrows. Use a library there, or test again.
- Hover styles go behind `@media (hover: hover) and (pointer: fine)`. Tap targets are 44px.
- Check browser support in a primary source, against the project's floor.
