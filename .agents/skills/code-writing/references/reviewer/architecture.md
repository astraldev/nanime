# Architecture: for the reviewer

A finding says which reason below the code goes against, and what it will cost. Read the file of the same name in `writer/` too, where there is one.

**Code that decides something in two places will one day decide differently.** Each value, rule, resource and fix has one owner, and the rest ask it. The lowest layer that serves every caller is where a rule is enforced and a defect is fixed. When one change touches every caller, the owner is wrong. A list that repeats what the source already knows, such as names, selectors or a dependency map, is a second owner.

**A part you can lift out is a part you can change.** Imports point one way: utilities, core, features, entry points. The core never names a feature, siblings do not reach into each other, and one outside service stays behind one class. Ask what breaks if this folder is deleted. Shared code may hold an option that any caller could turn on, off by default, and never one that names a single feature.

**Every layer costs a reader a hop.** A file, option, adapter or package has to save more than that. A split follows a real limit, such as another runtime or another job, and not a tidy scheme. A workaround for one case does not become a rule for all.

**A timing patch means the state has the wrong owner.** Flags such as `isHydrating`, a delayed start, a lock or a watcher inside `onMounted` hide that. Fix the model, and delete the patches around the old one in the same change.

**What happened outlives what is being edited.** Clearing an input does not erase an event. An entity, its order and its links change together. Work that failed for a passing reason is retried, and work that got an answer is not.

**What is not public will change without notice.** Private properties, patched lifecycle hooks and copied vendor code all break on an upgrade.

## Facts

- A module sorts its folders by kind, and a site by feature. What exists without any feature is in `core/`.
- No `index` barrels: they hide where a symbol lives and hurt tree-shaking.
- Imports that leave their folder use an alias, not `../../`.
- Text from outside as a key needs a `Map` or `Object.create(null)`, not `{}`.
- Clear an in-flight guard where the guarded call runs, not in `.finally()`.
- A new storage version must not leave an open tab, or a full quota, with an empty view.
- Judge by this project's needs, never by "other libraries do it".
