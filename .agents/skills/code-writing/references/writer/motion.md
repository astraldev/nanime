# Motion

Motion explains a change on the screen. Without a change to explain, there is none.

Write down the answers that decide something.

## Whether to animate

1. **When it enters, does it push other things around?** Then animate the space it takes, so nothing jumps.
2. **When it leaves, do the things around it shift at once?** Then animate them into their new place.
3. **If neither happens, what is the motion for?** Without an answer, leave it out.

## Reduced motion

1. **Where does this project decide it?** In one place, and every animation follows it. If the library supports it, set it to follow the system. How much motion is left is the project's taste.

## How to build it

1. **Will there be many of these, or a sequence?** One change between two states is a CSS transition. When CSS would get hard to maintain, use the animation library the project has.
2. **How does the element leave?** In the same way it entered. If it came in smoothly, it goes out smoothly, also when it is closed halfway through opening. The project's tone decides the rest.
