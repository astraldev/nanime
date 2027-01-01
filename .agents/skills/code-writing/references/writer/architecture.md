# Architecture

The shape to aim for: a small core that knows nothing of who uses it, a contract at its edge, features that plug into the contract, and thin entry points that connect them.

Each point gives a reason, shows it in a toy shop that grows, and asks about your design. If you would not want to defend your answer, change the design before you read on.

## What belongs in the core

Rules outlive the page they were written for. The shop's checkout page works out the order's total. When an email needs the total too, a developer copies the sums, and a week later the two differ. **If nobody had asked for your page, what in it would still exist?** That is the core. It goes in `core/`, with no framework, no page and no wording for the screen.

What a part knows, it has to change with. The order needs a delivery price, and the checkout passes it the courier's whole price table. Then the shop opens a pick-up point, which has no table, and the order has to be edited. **What does each part need to know, and what else are you telling it?** The order needs one function that returns the price. The courier and the pick-up point each write it in their own file.

## The steps every case goes through

A case with steps of its own misses what the shared steps do. Orders for toys are checked, paid, saved and confirmed. Gift cards get a separate path, paid and saved, and a card worth zero is sold. **Which steps does every case go through, and what does yours lose by leaving them out?** Write the steps in one line before you design.

A part that does two jobs has to know about both. The function that fetches a toy also starts to save toys, and soon it has to know which page is open. **What does each part on your path know that its own job does not need?**

The core must not need its features. The shop deletes the gift card folder, and the checkout no longer starts, because the core imported it. **If you deleted your feature today, what would stop working?** Features import the core. The core never imports or names a feature. Utilities import neither, and entry points import all of them.

## One owner for each value

A copy goes stale when the original changes. Three files hold the number 50, for free delivery. The shop raises it to 60, and the email promises what the checkout does not give. **When your rule changes, which file will someone forget?** One file holds the rule, and the others read it from there.

Work repeated around a value goes stale too. All three files now read the 60, and each subtracts the total to say what is missing. One of them forgets the discount. **What does everyone do with your value after they read it?** The owner offers that work as well. `useReducedMotion()` returns `isReduced()`, and also `withReducedMotion(params)`, so an animation passes its parameters through and adds only what is special to it.

## Which file the code goes in

Write the file tree in your plan, with a few words on each file's job. An existing project's own folders come first.

People who change unrelated things should not meet in one file. One developer adds a discount in `cart.ts` while another moves saved carts to the server, and joining their work breaks the discounts. **Which two unrelated changes would both edit your file?** They belong in two files. A file that only calls others, such as the checkout, is edited when the steps change, and holds no code that belongs to them.

People come back to change a feature, not a kind of file. To change signing in, a developer opens four folders and picks its files from among 60 others. **When someone comes back to yours, how many folders do they open?** In a site, the folder is the feature, such as `features/auth/`, sorted by kind inside once it grows. A module serves one purpose, so its files share a kind: `components/`, `composables/`, `utils/`. Beside those folders lies only an entry, such as `module.ts`, and in a feature the logic that only it needs.

A job hides when it lives in a file with another name. The sale's countdown is wrong, and nobody looks for it in the file that draws the banner. **Is the code you are placing a helper, or a job of its own?** A helper that one file uses stays there. Another job, such as keeping time or drawing, gets its own file, even with one user.

What is removed together should lie together. The shop drops one of two payment services, and a developer has to work out which of six files belonged to it. **If one of these things went away tomorrow, how would someone know what to delete?** Give each a folder, such as `providers/stripe/`. A thing that fits in one file needs none. Their shared type and the list of them go one level up.

## Room for the next case

A file that every new case has to edit becomes everyone's problem. One `switch` holds the title of each page, and whoever adds a page has to know that it exists. **When someone adds the next page, provider or kind, which file must they edit that is not theirs?** They should add a file of their own, which passes in its own part.

A design that fits the next easy case proves little. The team plans for a page of games, which works like the page of toys. The next page is a gift finder with no list, and the design comes apart. **Which cases will come next, and which would your design not survive?** Name two or three, and include one that behaves differently. Then find the smallest change to the core that lets each caller do its own part.

Outside services change without asking you. Slack and Google Sheets share one file. Slack changes how it signs in, and the edit breaks the sheets. **What must someone read about one service in order to change another?** Each is a class behind an interface, and everything else sees only the interface.

## When the existing code is bad

A rewrite costs everyone who depends on the old code. A developer asked for a loyalty card rewrites the oldest part of the shop, and two other shops that use it stop working. **Who depends on the bad code, and who asked you to change it?** If the fix is trivial, make it and carry on. If it is the user's own project with few users, propose a redesign. If it is someone else's, or many depend on it, carry on with the way it is.
