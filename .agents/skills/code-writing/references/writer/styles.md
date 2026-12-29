# Styles and layout

Write down the answers that decide something.

## Where a value comes from

1. **How does this project style things?** One system per component, and it is the project's.
2. **Which CSS rule sets this value now?** Change that rule. Do not override it with `!important` or a longer selector.
3. **Is this the third time I write this value?** Then it is a token. Twice is not yet.
4. **What role does the token play?** Name it for the role, such as `surface`, `background`, `border` or `danger`, and not for the shade. To change one screen, use a different token there. Changing the token's value changes every screen.
5. **Am I writing a value that is not on the project's scale?** A relative one is fine: `max-h-[calc(100dvh-2rem)]`. About five similar ones mean that a variant is missing, or that the styling setup is wrong. Fix that cause instead of adding the next one.

## Themes

1. **Can the component not know about dark mode?** Prefer tokens that change with the theme. Use `dark:` classes when the project does, or when colour schemes change while it runs.

## Space

1. **Is it a list of things in a flex or grid?** Space them with `gap`. A margin is for one element that stands apart.
2. **What moves while this loads, opens or fails?** Reserve its space.
3. **How does it look on a phone?** Write that first, then add for wider screens, in CSS. In a container that can be resized, ask the container and not the screen.
4. **Does the layout work with the longest text and in both themes, and can every control be reached by keyboard?** Open the page and check each of the three.
