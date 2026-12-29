# Writing code

Write the smallest correct change, on facts you checked.

Each point gives a reason, shows it in the code of a toy shop, and asks about yours. If you would not want to defend your answer, change the code before you read on. Read "What every change needs" first, then the parts you are about to write.

## What every change needs

Every extra edit is one more thing that can break, and one more to review. Asked for a discount code, a developer also tidies the address form. The discount works, and the form does not. **For each line you changed, which words of the request asked for it?** Anything else goes in the hand-back, as a suggestion.

A name is not proof of what a function does. The developer calls `cart.applyDiscount(code)`, which wants a discount that was already looked up. Every customer is told that their code is wrong. **What did you read that proves this will work?** Name the file, the type or the library source, and read two or three places that already call it.

Two systems for one thing do not know about each other. The shop's cart already applies two kinds of discount. The new code lives beside the checkout, and a customer gets both at once. **Which code already handles the other cases like yours, and why is yours not in it?** Look in the project, then in its installed packages. Add yours there, even when that place has to change to accept it.

A decision written in several places is changed in some of them. Three pages each work out who is a member. The rule changes, and a customer finds the page that was missed. **If this decision is wrong, how many files does someone edit to change it?** It should be one.

A list of cases that grew once will grow again. A `switch` gets a sixth title, and the person with the seventh does not know that the file exists. **Did a list of cases get longer because of you?** One more union member, `v-if` or title in a map counts too. Stop, and let each caller pass its own part in.

Code that does nothing still has to be understood. The `switch` is no longer needed, and stays in case something uses it. A year later it costs someone a morning. **What does nothing once your change is in?** Delete it in the same change. A change meant to simplify removes more than it adds.

An edit nobody asked for hides the real one. **Would the person who asked be surprised to see this?** Leave bad code beside your change as it is, and mention it in the hand-back.

## When to write a utility

A utility is worth its name only if the name is faster to read than the code. `uniq(words)` says what it does, and `[...new Set(words)]` has to be worked out. `isEmpty(list)`, used once, says less than the line it replaced. **Which would a stranger read fastest: a package's line, your utility, or the code where it is used?** For one short use, write it inline. See [`dependencies.md`](./dependencies.md) for when a package is too much.

A utility that knows its caller serves only that caller. One rounds a price, adds the tax and hides the cents for the cart's narrow column. The email needs the first two and cannot use it. **Can you say what yours does without naming who uses it, and without the word "and"?** If it needs the name, keep it in the feature. If it needs the "and", write two.

What is fixed inside has to be edited by the next person. Three files hold constants called `WEEK`, `DAY` and `THREE_DAYS`. **What will the next person want to change about yours?** Let them pass it in, as in `days(7)`. The same goes for how the job is done.

A mistake in a copy has to be found twice. Two files work out a price with tax, and one is fixed. The toy and the cart now show different prices. **If one copy has a mistake, does the other have it too?** Then share the code at two copies, and convert every place. Copies that only look alike can wait for a third.

Half a utility gets written again. The timer can pause and not resume, so the next developer writes a second timer. **What would someone expect yours to do, because of what it already does?** Write both halves, even when nothing calls the second one yet.

## Functions a reader can follow

A call is read far more often than it is written. Nobody can read `createOrder(cart, true, null, 60)`, so everyone opens the function to count its parameters. **Can someone read a call to yours and know what it does?** Required arguments come first, and one options object holds the rest. `fn(subject, other, options)` is the most it takes, except for maths. More means two jobs, so split it.

Each definition a reader must open costs them the thread. `const save = createSaver(order)` reads well, and does not say what `save()` does. **What does a reader have to open before they can follow you?** Use a factory only when it saves its callers more than that.

A bare name has lost where it came from. `total` could be the cart's or the order's, and `order.total` cannot. **When a reader meets this value, how do they know whose it is?** Take the object under one name and read its fields: `save(order: Order)`, then `order.total`. Do not take it apart in the parameter list. React components may, because that is how they are usually written.

Steps written in every branch are changed in some. An order is paid by card, by gift card or on delivery, and three branches each check, convert, store and apply. **What is the same in all of yours, and why is it written more than once?** Write the steps once, and put the differences in data. Outside services are the exception: each is a class behind an interface.

People look for a feature in one place. Nine loose functions deal with payments, and someone has to find all nine to know what the shop can do. **Where would someone see everything your feature does?** In a class. In client code, use plain functions or a factory, so unused parts are not downloaded.

A reader follows either steps or details, and not both at once. To change the email, someone reads 200 lines about stock. Split into 40 tiny functions, the same code makes them jump 40 times. **Does yours do the work, or call the functions that do?** One that calls others reads as a list of steps, with the details in small named functions.

## Types the compiler can check

A cast makes the compiler repeat what you told it. The server sends a price as text, the code says `toy as Toy`, and the cart shows €12.5012.50. **What does the compiler know about your value, and what does it only believe because you said so?** Fix the type where the value comes from.

A wrong value travels until something breaks. Saved carts from an older version enter the app unchecked, and eleven places look for missing fields. **Where does this value enter the app, and who checks it there?** Parse it once, at that point. A value the app creates needs no written type.

What compiles will be written. The address in `ship(order, address)` is optional for pick-ups, and one day a parcel leaves without one. **Which wrong call to yours still compiles?** Make it a type error when that takes only a small change.

## What happens when it fails

A hidden failure looks like an answer. The list of toys fails to load, the function returns an empty list, and customers read that there are no toys. **When yours fails, what does the person see, and what does the developer see?** The code that asked for the data decides what to show. The function that fetches it only throws.

Not every failure should stop the work. The statistics service is down for an hour, and nobody can buy anything. **Does any other code depend on this having worked?** If none does, the error may be swallowed. If some does, it may not.

A person can only act on what they are told. "Something went wrong" hides a mistyped order number, and "Order not found" on a train with no signal frightens someone. **Is your error an answer, or the lack of one?** Say "not found", and let them correct it. Say "no connection" in one place for the whole app, and disable the controls that need it.

A mistake that says nothing costs an hour to find. Someone uses the shop's upload field without `accept`, and it does nothing and prints nothing. **What happens when yours is used wrongly, and who finds out?** Go through each input: missing, out of range, or in conflict with another. Name the thing and what to pass: `` UploadField: pass `accept` or `maxSize` ``. A site throws. A module throws in development and only logs in production: why should an error in a package break the code that installed it? A value that can become valid later disables its control instead.

## The order inside a file

A file is read from the top. **In what order does a reader need the things in yours?** Imports, types, constants, then the code, with a blank line between steps that do different things.

## Which comments to write

A comment that repeats the code hides the one that is needed. "Multiply the price" stands above a multiplication, and nothing stands above `await wait(300)`. **What would a reader ask here that the code cannot answer?** Try a better name first. In a public library, the API also has JSDoc. In an app, only what is not trivial does.

A comment is not checked by anything. One says "called by the checkout", which stopped calling it last year. **What would make yours untrue, and would the person who does it see the comment?** Write the reason for the code below it, and not who calls it.

## Finding and fixing a bug

Code that could cause a bug is not the cause. A cart is empty after signing in, a developer adds a check to a likely line, and the report comes back. **Have you seen the bug happen?** Follow the path that runs, and prove the bug with a test that fails. See [`tests.md`](./tests.md). If the symptom is the same after a fix, the cause was wrong, so start again instead of adding to the first fix.

Strange code is sometimes the fix for something worse. Signing in clears the cart because two people once shared a computer. **What if this was written that way for a reason?** Look for a note, a comment or a commit. If one explains it, say so before you change the code.

A bug shows in one place and starts in another. The cart was saved without its owner, and so is the wish list, which nobody has reported yet. **Where does yours start, and what else was built the same way?** Fix it there. If the fix is trivial, make it and explain it after. If it changes how things are built, explain the cause, say what you would do, and wait.
