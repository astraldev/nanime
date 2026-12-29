# Performance

Read this page when your code runs many times a second, handles a long list, or adds to what a visitor downloads.

Each point gives a reason, shows it in a toy shop's website, and asks about yours. If you would not want to defend your answer, change the design before you read on. Avoid these costs while you write. For any other cost, measure first, and change the code only when the numbers say so.

## What the visitor downloads and waits for

The visitor waits for every byte, used or not. A page shows one icon, and one import brings in the list of all of them. **What will someone download because of your change, and which part will they never use?**

What loads first is waited for first. Every page loads a tooltip library and a chat script, and the visitor came to look at a toy train. **What does yours load before the thing they came for?** Import a heavy library in the component that shows it, and load other people's scripts after the page.

Loading something later does not remove the wait when everyone needs it. The price calculator now loads after the page, and every page shows a price. **Who still waits, when, and what did the callers have to take on?** Every function that calls it is now async.

The same answer need not be worked out twice. Prices change once a week, and the server works them out for every visitor and every reload. **When does your answer change, and what is the earliest moment it could be worked out once for everyone?**

## Long lists

A component costs time to set up, whatever it shows. While the toys load, 150 grey boxes are set up and removed again, and delay the toys they stand in for. **What does each of your repeated items do that plain markup could not?**

A small cost in one card is a large one in a list. Each of 300 cards makes its own price formatter, translations and timer. The developer had tested it with one. **What in yours is the same for every copy, and why does each copy make its own?**

## Code that runs while someone scrolls or types

What you make on every frame, the browser has to clean up while the person scrolls. **What does each call of yours make, and who could keep one and use it again?** In a library, let the caller pass in the object to fill, and offer a helper that makes it.

The browser cannot give a size without finishing the layout. A loop sets each card's width and then reads its height, so 100 cards cost 100 layouts in one frame. Reading a size while components mount costs the same. **In what order does yours read and write, and what does it measure that flex or grid could have worked out?**

A delay only helps the work that comes after it. The list waits for the typing to stop, and the filtering before it runs on every key press. **Which line of yours is expensive, and does it wait?**

A new value means new work, even when nothing looks different. A clock shows seconds and changes on every frame. `:range="[min, max]"` is a new array on every render. **How often does your value change, and how often does the thing on the screen change?**

The key decides what survives. A review's key holds the time of its last update. Someone likes the review, and the reply being typed under it is gone. **What makes your list treat an item as a different one, and is it one?**

## Memory

Whatever can still reach a page keeps all of it in memory. Each visit to the list adds a listener that nobody removes, and by the evening the tab is slow. A reload hides the cause. **When your component is gone, what can still reach it?** Move between two pages many times without a reload to find out.

What is only ever added to never stops growing. The search keeps every result. **How large can yours get, and what decides that an entry has to go?**

## Measuring before you make it faster

Stuck and slow have different cures. A page freezes, and a day goes into a lighter list. With three toys it still freezes, because a watcher changes the value it watches. **Which is yours, and what did you try that shows it?**

The slow line is often not where the time is spent. The profile blames the date library, and one line of the shop's code calls it 400 times for each scroll. **Which of your own lines does the time lead back to?**

Two runs of the same code differ. A change saves 40 ms, two runs of the old build are 60 ms apart, and the test page had only empty boxes. **Which of your numbers would someone doubt, and what would convince them?** Measure production builds with realistic data, run the old one and the new one in turns, and run each several times.

Speed is paid for by whoever maintains it. Icons take a second to load, once. Hiding that second takes a queue, placeholders and the code that swaps them. **What does your faster version save, for whom and how often, and is that worth it?**

A list grows, and nobody comes back to look. Two designs are equally simple, and equally fast with ten toys. **Which would still be fast with 5,000?**
