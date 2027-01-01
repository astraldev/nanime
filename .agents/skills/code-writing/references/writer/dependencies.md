# Dependencies

A package is code you ship and cannot fix.

Write down the answers that decide something.

## Before adding one

1. **What do the platform and the installed packages already give?** Start there, transitive packages included, once they are declared.
2. **What would I write without it, and which reads better?** One line of simple arithmetic on a date, in one place, does not need `date-fns`. Complex maths, parsing, markdown, time zones and schemas do need a package: it is clear, tested, drops what you do not use, and has more that the rest of the app can use.
3. **Do I know who maintains it?** A well-kept one, such as those from unjs or the Vite tools, needs no question. For any other, ask the user. Code whose work you cannot see is always asked about.
4. **Where will this run?** Code that must run without an install step cannot import a package. Say so, and offer the way round it, such as a build step. That choice is the user's.
5. **What does every visitor pay for it?** Load it where the feature opens, unless the first screen needs it.

## Writing our own

1. **Did the user ask for one?** Only they decide that. Until they have built it and say to switch, install.
