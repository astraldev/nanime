# Forms: for the reviewer

A finding says which reason below the code goes against, and what it will cost. Read the file of the same name in `writer/` too, where there is one.

**A form should never claim something the server has not done, or let someone send it twice.** The control that started a request shows it and is disabled, and the page moves on only after success.

**People need to know what a choice is and why they cannot have it.** Every input has a label. An unavailable option stays visible and disabled, and only options the backend accepts are listed.

## Facts

- Take the "unchanged" baseline after the first data has loaded, or the form starts out dirty.
