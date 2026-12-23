# Details

The long version of two rules and one process. `SKILL.md` says when to read each.

## U20 decorative motion

`transition-all`, `hover:scale-*` on cards, `animate-bounce`, springs and overshoot on simple UI, a fade or slide entrance on every section as it scrolls into view (`whileInView`, `data-aos`), numbers that count up on page load ("10,000+" ticking from 0) and charts that redraw from zero on every mount. Fix: transition only the properties the element animates (such as `transition-colors`, plus `transform` when keeping a press scale) at 150ms ease-out, keep a press scale of 0.97 to 0.98 if the control has one, render scroll-revealed content in place, and show numbers and charts at their value. Motion that answers something the user did stays (if you shorten its duration to 150ms, update any paired timeout), and so does a number that animates from its old value to a new one. On a marketing page one hero entrance can stay; a reveal on every section cannot. When you remove a decorative animation, remove what depended on it: the hidden starting state (`opacity: 0`, `initial`), and code that waited only for that removed animation (`onAnimationEnd`, `onExitComplete`, a `setTimeout` sized to its duration). Pulsing dots are U10.

## U25 edges that don't agree

In one container, items that should share an edge don't: labels starting at different offsets, icons on different columns, trailing counts and buttons ending at different right edges, toolbar items centred on different lines. The line is where most items already sit: move the minority, never the majority. Fix in the container's padding, gap or a shared spacing variable the rows read, never a one-off margin on a single item (`ml-[3px]`), because the next row added there will miss again.

What to align:

- *Text line and box line.* Labels, values and bare icons share one leading text line. A boxed control (button, input, select, chip) gets its own box line, set back so its label lands on the text line: with a 16px text line and 8px of horizontal padding, the box sits at 8px and nests in the corner while its label continues the text column.
- *Icon column.* Leading icons sit on one column: all left-aligned on the box line, or all centred on one vertical line when their widths differ. Pick one per container. Labels start on one text line after the icon and its gap. Section headers start on the icon column's leading edge, not on the label line. A nested item indents exactly one column: the child's icon where the parent's label starts; a child with no icon starts its label on the child text line.
- *Trailing line.* Trailing items (counts, badges, buttons, menus) share one trailing edge, or one centre line when their widths differ.
- *Bars.* Every item in a toolbar, tab strip or header row centres on one horizontal line. Compare centres, not tops: a 24px button and a 16px icon share a centre. The first item starts on the container's line and the last ends on the trailing line.
- *Edge or centre, never between.* A row is either edge-positioned or centred; an item a few px off-centre reads as a mistake. Align the content, not the affordance: a select's chevron is an affordance, so place it so the label ends on the line. A transparent 1px border counts as ink, so take it back with a -1px margin on that side. An icon's viewBox padding counts too: a 24px glyph drawn in a 20px box sits 2px in, so correct the column or the icon size, not each row.
- *Shapes.* Buttons and fields in one container are all rounded rectangles or all pills. Mix only for one special control.

Move edges only: same components, same order, same sizes. When the project records its lines (a design policy, tokens, a comment that explains a padding), those values are the target: use them, don't re-derive them. When you can render the screen, check it at desktop and narrow widths with overlays open (menus, selects, dialogs); when you can't, read the layout code.

## Large redesigns

When the fixes add up to a new structure, don't code it straight away:

1. Look at how good products solve the same screen (Mobbin or similar if you have access, otherwise the best screens in this product).
2. Draw about three options that differ in structure, not in color or spacing. Use the design tool you have (Figma, Paper, Subframe), or plain static HTML files outside the app if you have none.
3. Show them with one line each on what it favors, recommend one, and wait for the owner to choose.
4. Build the chosen one, then remove the components, routes, queries, styles and tests that only the old version used.
