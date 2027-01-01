# Python

Write down the answers that decide something. The general questions still apply.

1. **Which functions belong together?** Group them in a class. Python has no bundle to keep small, so the reason to prefer loose functions in client JavaScript does not apply. A file of ungrouped functions gives a reader nothing to look for.
2. **What does this file hold?** Name the file for it in `snake_case`, such as `game_engine.py`, unless the project or the user says otherwise.
3. **Which package manager does the project use?** Use that one. For a new project, ask. `uv` and Poetry are both open, and the developer has not settled on one.
4. **What checks the code?** `ruff` for lint and `mypy` for types, unless the project has its own.
