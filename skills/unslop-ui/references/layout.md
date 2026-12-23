# Layout and behavior rules

Apply these only when the layout pass is on (`--layout`, `--all`, or the user asks to fix layout or behavior). They change structure and some interaction code, so they need more care than the other passes.

**Before editing**

- Open one or two sibling screens and the shared components folder. Note the page container, the tokens and the components for rows, tabs, tooltips, skeletons, dialogs and empty states. Fix with those.
- Add no dependency. If a fix needs a component, a route or data the project lacks, list it as a task.
- Keep every handler, permission check, analytics call and keyboard path that exists today.
- Fix only what a rule names. If the screen needs a new structure to work, stop and follow "Large redesigns" at the end.

## Less on the page

- **U32. Low-value data.** Counts, timestamps, KPI tiles, share bars and percentages nobody acts on ("24 items" over a list, "Updated 2m ago", a tile that repeats the table's total). Fix: remove them from the screen. Keep a value the user acts on or decides by: an unread count, a quota close to its limit, a due date, a balance. If you can't tell from the code whether anyone uses it, list it as a task.
- **U33. Sections and empty states that don't apply.** A section with nothing in it for this user, or a "No data yet" box the user can do nothing about. Fix: don't render it. Show an empty state only when the user can add what is missing, with one button that does it. A filtered list with no matches says so and offers to clear the filter.

## Layout

- **U34. No clear focus.** Several elements equally loud, two filled buttons, a row of equal stat cards (U23). Fix: one dominant element, the thing the screen exists to show or do, and one filled primary button per view. The other actions use the project's secondary or text style. Don't flatten everything: a simple page still needs that one anchor. If the code doesn't show what the screen is for, list it as a task.
- **U35. Grouping that spacing doesn't show.** The same gap everywhere, or a heading as far from its content as from the section above. Fix: small gaps inside a group, clearly larger ones between groups (for example 8px and 32px), from the project's scale.
- **U36. Controls far from what they change.** A page-level toggle that affects one card, a filter above a heading when it filters the table below, a Save button away from its form. Fix: move the control next to its target.
- **U37. Main content below the fold.** Banners, intros, stat rows or tall headers that push the content off the first screen. Fix: remove or shrink what sits above it, so it starts within the first screen at 1440 x 800 (a 14-inch laptop) and nothing overflows at 375 wide.
- **U38. Wasted width.** A page with its own container instead of the shared one, `max-w-*` on text inside an app screen, text that wraps or truncates with free space beside it. Fix: the shared page container, and let content fill it before it wraps or truncates. Long-form reading text (articles, docs, legal) keeps its line length. The `max-w-*` on the page's own wrapper (`<main className="mx-auto max-w-5xl">`) is its container: swap it only for a shared one you found in the project, never just remove it.
- **U39. Layout shift.** Content that moves on load, hover or selection: a border that appears on hover, `font-medium` only on the active tab, a button that changes width while it loads, an image with no size. Fix: reserve the space in every state (a transparent border, fixed dimensions, the same weight). Show selection with color or background, plus `aria-current` or `aria-selected`.

## Behavior

- **U40. Rows that are only partly clickable.** A row where only the name or a small "View" link opens the item. Fix: the whole row is the target, with a cue visible before hover, such as a chevron at its end. Keep a real link or button for the keyboard and stretch its hit area over the row (`after:absolute after:inset-0` inside a `relative` row), instead of an `onClick` on a `div`. Other controls in the row stay separate and above it.
- **U41. Everything at once.** A long list or a wall of detail rendered in full. Fix: a summary first, and a cap with a "Show more" button that reveals the rest. Cap at what fits one screen, about 10 rows. Tables that already paginate or virtualize stay. If the list comes from data and nothing shows it gets long, list it as a task.
- **U42. Loading states that flicker.** A spinner, then a skeleton, then another skeleton; an empty state that flashes before data arrives; a skeleton with a different shape from the content. Fix: one skeleton per view with the size and layout of the final content, and the empty state only once loading has finished and the result is empty.
- **U43. Nested modals.** A dialog that opens another dialog. Fix: a second step inside the same dialog, an inline confirmation, or a page. If the choice changes the flow, propose it as a task and don't edit.
- **U44. View state that a refresh loses.** Tabs, filters, sorting, search or the open page kept only in component state. Fix: keep them in the URL with the router the project already uses, defaults left out, so a view can be shared and survives a refresh. Never put personal or secret data in the URL.

## Consistency

- **U45. One-off versions.** A hand-built button, card, table or tab bar when the project has a component for it, or a fix applied to one of several sibling pages. Fix: use the existing component. When siblings show the same problem, fix them too if they are inside the target, and list the others as a task. Brands, dependencies and integrations show their logo from the project's icon set or assets, with an accessible name. Never draw a logo or fetch one from memory: with no asset, keep the word.

## Check the result

Render the screen if you can. Look at 1440 x 800 and 375 wide, in the loading, empty, one-item and many-item states, and with menus and dialogs open. Tab through it with the keyboard. If you can't render it, read the layout code for each of those cases and say in the report that nobody has looked at it.

Then critique it once more as if someone else had made it, and delete what still isn't needed.

## Large redesigns

When the fixes add up to a new structure, don't code it straight away:

1. Look at how good products solve the same screen (Mobbin or similar if you have access, otherwise the best screens in this product).
2. Draw about three options that differ in structure, not in color or spacing. Use the design tool you have (Figma, Paper, Subframe), or plain static HTML files outside the app if you have none.
3. Show them with one line each on what it favors, recommend one, and wait for the owner to choose.
4. Build the chosen one, then remove the components, routes, queries, styles and tests that only the old version used.
