# Forms

A person should know what is wrong before they reach the button, and never lose what they typed to a failed save.

Write down the answers that decide something. An existing project's own form behaviour comes first.

## Showing errors

1. **Has the person stopped typing?** Show the error a moment after they stop, as a debounce does, and not on every key. There is no fixed delay, so tune it by how it feels in this field.
2. **Will they know before they get to the button?** That is the aim. An error first seen on submit came too late.

## The button

1. **Can the button do anything right now?** If not, it is disabled.
2. **Is something wrong that they have not been told?** Then keep it enabled, so pressing it tells them. A disabled button with no visible reason is a dead end.

## Saving

1. **Did saving fail?** The form goes back to what they typed, never to the old values or an empty form, and says there was an error.
2. **Was it the connection?** Nothing they typed is wrong, so say that there is no connection, and let them send it again once it is back.
3. **Does it apply at once, like a switch?** Then it shows what was saved. When saving fails it goes back, and says so.
4. **Did the person press Skip?** Then what they typed is not saved.

## Who owns it

1. **Which component is this form in?** That one owns its rules. The fields do not know them.
2. **Is this form in two places?** Then it is a block, whatever the reason: a login form on a page and in a dialog is written once. Most forms are used in one part of the app and stay there, so do not make one a block before that. The inputs are always shared.
