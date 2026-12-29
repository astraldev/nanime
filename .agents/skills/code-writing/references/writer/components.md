# Components

A component is a contract with every caller. It does one thing, can be extended without being edited, and knows nothing about the page it is on.

Each point gives a reason, shows it in a toy shop, and asks about yours. If you would not want to defend your answer, change the design before you read on. How a caller passes things in (props, slots, children, classes) depends on the framework, so read its stack file too.

## When to make a component

One idea should look like one idea. The order list says "paid", the receipt says "complete", and a customer calls to ask which is true. **Where else does this mean the same thing?** An idea that means the same wherever it appears is a building block, so it is a component. Markup that only means something on this page stays inline.

What you rebuild, you rebuild without its years of fixes. A new date picker takes a week, and does not close with the Escape key. The old one did. **What did you look at before you decided to build this?** Check the platform and the existing components. Read their props, variants and defaults, and use their own loading, close and link behaviour.

Things that change together belong together, and looks do not tell you which those are. Rows that open and rows that can be selected are copies, and only one gets the new look. The toy card and the review card share a component, and each change to one breaks the other. **Do your two versions have the same purpose, or do they only look alike today?** The same purpose is one component, with an `<a>` or a `<button>` inside. A different purpose and look are two.

A component that both asks and shows has two reasons to change. The order page is edited when the server changes, and again when the design does. **Which two people would come to change yours, for unrelated reasons?** Let the page request the order, and pass it to a component that only shows it. A long component with one job does not need splitting.

Markup is read to see what will appear. A designer wants to move a button, and finds conditions and handlers instead. **Can someone picture yours by reading it?** Move the logic above the markup.

Every visitor downloads what no page uses. **Which page uses yours now?** Do not build a component or a prop for later. A utility can be completed early. A component cannot.

## Letting callers change it

A caller who cannot change something works around it. A page needs a narrower button, overrides it with `!important`, and is left behind by the next design. **What will a caller do when yours looks almost right?** Every region takes a class, merged with the caller's last, so `px-1.5` replaces `px-4` (`cn()` where the project uses Tailwind). When a page overrides or copies styles, add the missing class or slot here.

A prop for each caller's content never ends. The button gets `badge`, then `icon`, then `counter`, for one corner. **What are you naming in yours that belongs to the caller?** Let the caller put it in.

A component that knows its page can only live there. `isCheckoutPage` helps one page. `allowSeveral` could be turned on by any page. **Would your prop make sense to someone on another page?** Then it belongs here, off by default. If not, let the page pass in what differs.

Callers rely on what you did not promise. A button starts to submit its form by default, and four pages send their forms too early. **Who else does your change reach, and what were they counting on?** Fix a bug in the component. When the contract changes, update every caller in the same change.

## Wrapping a library

People arrive knowing the library, and not your wrapper. It renames `side` to `position`, so a developer passes `side` and nothing happens. **Could someone who knows the library use yours without your docs?** Keep its names, defaults, value types and behaviour. An option it does not have needs a reason.

What the wrapper hides, callers will fetch themselves, in another version. **What will your callers still need from the library?** Re-export that.

## What a test can hold on to

Markup changes more often than what it is for. A designer adds a line of text, and eleven tests fail, because each looked for the third `div`. **Which points of yours must stay when the markup changes?** Name each control and each thing a person reads (`data-action`, `data-view`, or the project's own). Rename one as you would an event.

## Which folder it goes in

What people cannot find, they write again. The first button lives in the checkout's folder, so the home page makes its own. **Where would someone look for yours before they write it again?** The folder follows how far a change reaches.

- **Core blocks**, such as a button or date picker: one shared folder, often `ui/`. A block starts here, even with one use, so it is never written twice or moved. It has no knowledge of who uses it.
- **Shared pieces built from them**, such as a chart: a second level, often `components/`.
- **Feature pieces**, such as an auth card or auth layout: in the feature, `features/auth/`, with its stores and logic, even if two of its pages use them.

A feature's piece changes for that feature. The wish list borrows the checkout's gift form, and one day asks its customers for a delivery date. **Does a second feature now use something from yours?** Then it is a block. Move it to the shared folder, and remove whatever names the first feature.

## Opening and closing dialogs

Only the page knows whether this is a good moment. The sign-in dialog opens itself, also on the help page, where someone only wants to read. **Which code knows that the dialog should open now?** That code opens it.

Two dialogs do not know about each other. One about the sale opens over the sign-in dialog, and takes the keyboard in the middle of a password. **What happens when two of yours ask to open at once?** One manager holds the priorities, and each asks it for permission: `dialogs.request(id)`. A low-priority dialog does not open while another is open, and asks again later. A high-priority one opens on top. Two of high priority should not meet. The project decides which is which, and an app with one dialog needs no manager.
