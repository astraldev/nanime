# State, stores and composables

A store is a warehouse: it holds a group of related data that separate areas of the app come to. A composable is a shop: it does one focused job for whoever walks in, and may keep what that job needs. The warehouse does not serve customers, and the shop does not stock the whole town.

Each point gives a reason, shows it in a toy shop's website, and asks about yours. If you would not want to defend your answer, change the design before you read on.

## What to store, and for how long

Two stored values that depend on each other will one day disagree. The cart stores its toys and their total. A new button removes a toy and forgets the total, and a customer pays for a train they took out. **Which of your values could disagree with another one, and why are both stored?**

A value kept for the wrong time looks like a fault. A filter from last week hides someone's orders, and a reload throws away the complaint they were writing about it. **How long would the person expect yours to last, and what clears it?**

Answers do not arrive in the order they were asked for. A child types "cat", then "car", and sees cats, because the first answer came last. **When a new request starts, what can the old one still do?** Cancel it where it was made, or ignore its answer.

## Store or composable

Where a value lives decides who shares it. In a store, everyone meets the same one. In a composable, each caller gets its own, so someone signs out in the header and the cart still shows their name. **If two distant parts of the app use yours at once, should they meet the same data?** A value that one component uses needs no store.

A store that can hold anything soon holds everything. In a store called `app` lie the theme, the cart and the customer, and signing out needs a list of what to spare. **What one word names everything in yours, and which value does not fit it?** Split a large store into sections, such as `settings/account` and `settings/profile`. A good line to split on is what only this visit needs against what is private or kept.

The same kind of data is not the same data. A preview and the main video share one player store, and pointing at a card stops the video. **When two places need the same kind, what happens to one when the other changes it?** Give each its section: `player/main` and `player/preview`.

## Changing and fetching data

Steps that belong together get separated by the next caller. Five components mark a message as read and lower the unread number. The sixth forgets the number. **Which steps must someone remember when they change yours from somewhere new?** Those are an action, such as `markRead()`. An action that only repeats an assignment protects nothing, so let callers write that field.

Requests bring loading flags, retries and pages, and these bury the data. **If you removed the requests from your store, what would be left, and who needs it?** One clean call can stay. The rest is a composable's job.

A store lives longer than anything on the screen. The message store checks for news while the message panel is open, so it stops working for the header, which has no panel. **Which part of yours only makes sense while something is on the screen?** That part is a composable beside the store.

## Telling other parts of the app

Whoever names their listeners is edited for each new one. The order store empties the cart, sends the email and updates the statistics. A loyalty card arrives, and the order store has to change. **Who is edited when one more part wants to hear your news?** Say what happened, and let others subscribe. When a store's own work needs one step from another store, it calls that store's action.

A value that stays the same tells nobody anything. A card is declined twice, `lastError` does not change, and the second notice never appears. **Do others need to know what your value is now, or that something happened?** Let them watch the first, and send the second as an event.

## What goes in one composable

Two jobs in one place are changed together, although they change for different reasons. The sale's clock counts, and also saves its end time in the browser. The end time moves to the server, and the counting has to be edited. **Which two reasons to change does yours have?** Put each job in its own composable, and let a third call both. An animation has three: running it, rebuilding it when its options change, and reading the reduced motion setting.

A caller pays for everything a composable sets up, not only for what it reads. To know whether a search is running, 200 cards call `useSearch()`, and each sets up requests, a timer and translations. **What does yours start for someone who only wants to read?** The state can live in `useSearchState()`, with the actions in `useSearch()`, which reads its state from there.

A mode makes each caller carry the other's code. The search takes `mode: 'page' | 'dialog'`, and a fix for the dialog breaks the page. **How much of yours runs in every case?** Give each way its own composable, and let the component pick.

What starts has to stop, and only a component's life says when. The clock counts on after its page is gone. **What does yours need from a component's life?** Say when each thing it starts is stopped. If it needs nothing from a component, make it a utility, so that any file can call it.

## Composables that other people use

Callers cannot see which changes you follow. One changes a duration, and nothing happens. Another changes a colour, and the animation starts again. **What does a caller expect when they change each of your inputs, and what happens instead?**

What strangers can use, they will rely on. An option for the shop's own components is found and built upon, and can no longer be removed. **Which of yours would you be sorry to see a stranger use?** Move it to an internal composable.
