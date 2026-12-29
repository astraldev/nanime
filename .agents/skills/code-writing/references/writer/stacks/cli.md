# Command-line tools

Write down the answers that decide something. The general questions still apply.

1. **Who will run this?** A person at a terminal can be asked questions. A script or CI cannot, so a missing flag fails and is named. Show the user both options and let them pick.
2. **What does someone need to report this failure?** For wrong use, name the argument and say what to pass. For a fault in the tool, show the whole error, the version and the command they ran, and say where to send it. Do not hide the details behind a short message.
3. **Are the command files piling up?** Then they get a `commands/` folder, one file for each, loaded lazily from the entry's `subCommands`. A single command needs no folder. Build each with `defineCommand` from `citty`.
4. **What does the description say that the name does not?** For `deploy`: "Ship the current build to the chosen environment", not "Deploy the app".
5. **Where does a shared argument's type come from?** The CLI library's own type, not `as const`.
