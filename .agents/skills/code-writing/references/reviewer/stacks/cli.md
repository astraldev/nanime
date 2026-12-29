# Command-line tools: for the reviewer

A finding says which reason below the code goes against, and what it will cost. Read the file of the same name in `writer/` too, where there is one.

**A program that takes over the terminal has to give it back.** Try every way out: quitting, Ctrl+C, a kill signal, and an error while it draws. A hidden cursor or a wrong screen stays after the program is gone.

**Another program may be the caller.** It reads the exit code, so a failure or a kill is not 0. It may also send piped input or run without a terminal, and then the program says what it needs.

**One slip should not lose someone's work.** A key that throws work away asks first, and sits away from the keys next to it that people press often.

## Facts

- Start it on the runtime the user has by default. Types, lint and tests can all pass on a version that cannot start it.
- Try a window that is too small, and one that shrinks while the program runs.
