# HTTP server and data access

Write down the answers that decide something.

## Structure

1. **Does the same person maintain the frontend?** Then sort the server the way the frontend is sorted, with the same feature names. Someone changing a feature then finds both halves by the same name.

## Route

1. **Can I see three parts: validation, logic, response?** That is the whole route.
2. **Is the logic doing too many things?** Move it to a function above the handler. If there is a lot of it, or other routes need it, move it to a class for that feature.
3. **Do its siblings look the same?** Read two or three. Same checks, same order, same response shape, with every key on both success and failure.
4. **Who may call it, and where is that checked?** A prefix is protected in the same change as its first route. Read the middleware, never assume.

## Input

1. **What comes from outside, and is all of it parsed before the first write?** Body, query and params, with the project's schema library.
2. **Which values must the caller not decide?** The owner, the price, the app version. The server sets those.

## Outside sources

1. **Does this talk to a service that is not ours?** Then it is a class behind an interface, one for each service, even when there is only one. Each class is the single place to manage its service, so changing Slack never opens the file for Google Sheets. This holds however small the class is: a table of addresses and request bodies puts them all in one file again.
2. **Does the interface say what is done, and not how?** `send(person, message)`, never `url`, `apiKey` or `toBody`. A service with its own SDK or a second login step then fits without a change to the others.
3. **Do the classes repeat a step?** Share that step in a function they call. A cache is another class with the same interface around the first.
4. **What does the caller get when that service fails?** An error with a code, thrown. Never `{}`, and never cached.
5. **Does every page view reach that service?** Save its answers for a while, or each reload spends its rate limit and waits for it. Never save a failure.

## Data

1. **Which rule belongs to the data and not to the route?** A password is hashed by the user model, not by each route that saves one.
2. **What does a write that matched nothing return?** Not found, not 200.
3. **If it stops halfway, what is left behind?** Writes that belong together are one transaction.
4. **Does anything depend on this side effect having worked?** Only one that nothing depends on, such as analytics, may swallow its error.
