# HTTP server and data access: for the reviewer

A finding says which reason below the code goes against, and what it will cost. Read the file of the same name in `writer/` too, where there is one.

**The caller believes the answer.** A failure is passed on as what it is, a write that matched nothing is not a success, and a failure is never cached. Totals and rows come from the same filter.

**Anything the caller can send, someone will send.** Input is parsed and limited, redirects accept only our own paths, tokens are checked for who made them and for whom, and access is checked again on every request. A missing secret closes the door and says so at start.

**A service that is not ours will change or go down.** One class knows its addresses and its data shape, and nobody else does. A table or `switch` of services is a finding.

**A live database cannot be undone.** Every schema change goes through the migration tool, with its validators, types, seeds and forms in the same change.

**A log is read by more people than you expect.** Tokens and emails are removed at the logger, and an error is logged once, where it is handled, with its cause. An outage that leaves no trace cannot be fixed.

## Facts

- `const [row] =` hides `undefined`: read `rows[0]` and throw.
- `require*` throws, and `verify*` returns a result that must be checked.
- Extra custom headers can fail CORS.
- DDL that hangs in a transaction gets its own migration.
