# Before and after

## Contents
- Hero with eyebrow (U1, U3, U8)
- Numbered feature section (U2, U4)
- Card that explains itself (U4, U5)
- Status line (U6, U10)
- Badge with and without state (U9)
- KPI tile (U11, U14)
- Chart header (U12, U13)
- Chart scaffolding and legend (U15, U16)
- Form field (U7)
- Empty state (U4)
- Claim you cannot verify
- Arrows and generic link names (U21, U22)
- Equal stat cards (U23)
- Edge accent bar (U24)
- Internal names and default badges (U6, U9, U26)
- Nested borders (U28)
- Smoothed line and isolated points (U30)
- Row, tab and loading state (U34, U35, U36)

## Hero with eyebrow (U1, U3, U8)

Before:
```html
<p class="text-xs uppercase tracking-widest text-indigo-500">Introducing Ledger</p>
<h1>Finance. Simplified. Finally.</h1>
<p>The all-in-one platform that helps modern teams seamlessly manage their money — without the hassle.</p>
```

After:
```html
<h1>Manage your team's money</h1>
```

The eyebrow goes (U1). The staccato slogan becomes the one thing the old subtitle actually said (U8). The subtitle goes, because without "all-in-one", "seamlessly" and "without the hassle" it repeats the heading (U3, unslop 7, 30).

Nothing here says what Ledger does beyond "manage their money", so the heading says no more than that. If the same page has a feature list that names card controls and receipt capture, the heading may use those words: "Ledger tracks your team's cards and receipts". It may not use a number, a speed or a feature that appears nowhere in the source.

## Numbered feature section (U2, U4)

Before:
```jsx
<span className="font-mono text-sm">01 //</span>
<h3>Smart sync</h3>
<p>Our smart sync feature automatically keeps your files in sync across all of your devices.</p>
```

After:
```jsx
<h3>Smart sync</h3>
<p>Your files stay in sync across your devices.</p>
```

The order of features isn't real, so the number goes (U2). The description drops the part that repeated the title and keeps the fact the title doesn't give: files, across devices (U4). It adds nothing the original didn't claim.

## Card that explains itself (U4, U5)

Before:
```jsx
<Card>
  <CardTitle>Recent activity</CardTitle>
  <CardDescription>This card shows your most recent activity across the workspace (updates in real time).</CardDescription>
  <ActivityList />
</Card>
```

After:
```jsx
<Card>
  <CardTitle>Recent activity</CardTitle>
  <ActivityList />
</Card>
```

If `CardDescription` is now imported and unused, its import goes too.

## Status line (U6, U10)

Before:
```jsx
<div className="flex items-center gap-2 text-xs">
  <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
  Live · 3 agents · Synced · v2.4.1 · Updated just now
</div>
```

After, when nothing in the app tracks a live connection:
```jsx
<p className="text-xs">3 agents</p>
```

If the dot is bound to a real websocket state, keep the dot with `role="status"` and an `aria-label` (or `sr-only` text), and drop the word "Live".

## Badge with and without state (U9)

```jsx
<h3>Exports <Badge>New</Badge></h3>
{plan.isBeta && <Badge>Beta</Badge>}
```

The first badge always renders with fixed text, so it is decoration and goes. The second renders from `plan.isBeta`, so it stays and the report lists it under kept.

## KPI tile (U11, U14)

Before:
```jsx
<Tile>
  <span>💰 Total revenue</span>
  <strong>$48,200</strong>
  <span className="text-green-600">▲ 12% up</span>
  <p>Revenue grew 12% compared to last month, showing strong momentum.</p>
</Tile>
```

After:
```jsx
<Tile>
  <span>Revenue</span>
  <strong>$48,200</strong>
  <span className="text-green-600">▲ 12% vs last month</span>
</Tile>
```

"vs last month" is the one fact from the deleted sentence that the tile did not already show. The same cap applies to stacked KPI captions: `1,482 / 1,501` does not also need `"98.7% matched"` and `"19 remaining"` underneath it.

Under a hero button or form, boilerplate reassurance footnotes ("No credit card required", "Cancel anytime", "No spam, unsubscribe anytime") go under U3, while a concrete subtitle that adds facts the heading lacks stays.

## Chart header (U12, U13)

Before:
```js
title: { text: 'Line chart of weekly active users' },
subtitle: { text: 'Each point represents one week. Hover over a point to see the exact value.' },
legend: { display: true }, // single series
```

After:
```js
title: { text: 'Weekly active users' },
legend: { display: false },
```

## Chart scaffolding and legend (U15, U16)

Before:
```js
datasets: [{ label: 'This year', data: thisYear }, { label: 'Last year', data: lastYear }],
plugins: { legend: { display: true, position: 'bottom' } },
scales: {
  y: { grid: { color: '#9ca3af', lineWidth: 2 }, border: { display: true, width: 2 }, ticks: { stepSize: 25 } },
},
```

After:
```js
datasets: [{ label: 'This year', data: thisYear }, { label: 'Last year', data: lastYear }],
plugins: {
  legend: { display: false },
  // Name each line at its last point instead of in a legend.
  datalabels: { display: (ctx) => ctx.dataIndex === ctx.dataset.data.length - 1, formatter: (v, ctx) => `${ctx.dataset.label} ${v}` },
},
scales: {
  y: { grid: { color: '#eeeeee', lineWidth: 1 }, border: { display: false } },
},
```

Same chart type, data and series colors. The gridlines become hairlines, the axis border goes, and the legend becomes two labels at the line ends.

## Form field (U7)

Before:
```html
<label>Email address</label>
<input placeholder="Enter your email address" />
<small>We'll use this email address to contact you.</small>

<label>Password</label>
<input type="password" placeholder="Enter your password" />
<small>At least 12 characters.</small>
```

After:
```html
<label for="email">Email</label>
<input id="email" type="email" />

<label for="password">Password</label>
<input id="password" type="password" />
<small>At least 12 characters.</small>
```

The visible label stays and is tied to its input. The placeholders repeated the labels and go. The first helper text restated the label and goes; the second is a constraint the user can't guess and stays. Do not replace a label with a placeholder or an `aria-label`.

## Empty state (U4)

Before:
```jsx
<EmptyState title="Oops! Nothing here yet 👀" description="It looks like you haven't created any projects yet. Get started by creating your very first project!" />
```

After:
```jsx
<EmptyState title="No projects" description="Create a project to see it here." />
```

Empty states keep a sentence, but a plain one: what is the case, what to do next.

## Claim you cannot verify

```html
<p>Trusted by 10,000+ teams</p>
<blockquote>"Ledger cut our month-end close in half." Sarah Chen, CFO at Northwind</blockquote>
```

Leave both as they are. Whether they are true is not in the code, and deleting real social proof costs as much as keeping a made-up one. Report them:

```
- [ ] landing.html:31  "Trusted by 10,000+ teams": confirm the number or remove
- [ ] landing.html:32  testimonial from Sarah Chen: confirm it is a real customer quote or remove
```

## Arrows and generic link names (U21, U22)

Before:
```jsx
<a href="/pricing">Learn more →</a>
<Button>Get started <ArrowRight className="size-4" /></Button>
<a href="/docs/api">Click here</a>
<button aria-label="Next slide"><ArrowRight /></button>
<a href="https://status.example.com">Status ↗</a>
```

After:
```jsx
<a href="/pricing">Pricing</a>
<Button>Get started</Button>
<a href="/docs/api">API docs</a>
<button aria-label="Next slide"><ArrowRight /></button>
<a href="https://status.example.com">Status ↗</a>
```

The arrows after text go (U21). The Next button is the icon alone and stays, and so does the `↗` that says the link leaves the site. "Learn more" and "Click here" take their names from the `href` (U22), because the destination is in the code. "Submit" on a form whose purpose the code does not show would stay and become a task.

## Equal stat cards (U23)

Before, on a page titled "Revenue":
```jsx
<div className="grid grid-cols-3 gap-4">
  <Card><p className="text-3xl">{stats.users}</p><p>Users</p></Card>
  <Card><p className="text-3xl">{stats.revenue}</p><p>Revenue</p></Card>
  <Card><p className="text-3xl">{stats.churn}</p><p>Churn</p></Card>
</div>
```

After:
```jsx
<div className="grid gap-4 md:grid-cols-4">
  <Card className="md:col-span-2"><p className="text-4xl">{stats.revenue}</p><p>Revenue</p></Card>
  <Card><p className="text-xl">{stats.users}</p><p>Users</p></Card>
  <Card><p className="text-xl">{stats.churn}</p><p>Churn</p></Card>
</div>
```

The page says which figure matters. On a page titled "Overview" nothing does, so the cards stay as they are and the report carries a task:
```
- [ ] src/Overview.tsx  U23 three equal stat cards: pick the figure this screen is for and make it the large one
```

## Edge accent bar (U24)

Before:
```jsx
<div className="rounded-lg border-l-4 border-indigo-500 bg-white p-4 shadow-sm">...</div>
<div role="alert" className="border-l-4 border-red-500 bg-red-50 p-4">Payment failed</div>
```

After:
```jsx
<div className="rounded-lg border border-black/10 bg-white p-4 shadow-sm">...</div>
<div role="alert" className="border-l-4 border-red-500 bg-red-50 p-4">Payment failed</div>
```

The decorative bar becomes a hairline border all round (U24). The neutral `shadow-sm` is not a tell and stays. The bar on the alert marks a real status and stays.

## Internal names and default badges (U6, U9, U26)

Before:
```jsx
<p>No records returned by InvoiceService. Create an invoice to see it here.</p>

<span>{invoice.client} · {invoice.dueDate}</span>
{invoice.status === "active" && <Badge>Active</Badge>}
{invoice.status === "overdue" && <Badge>Overdue</Badge>}
```

After:
```jsx
<p>No invoices. Create an invoice to see it here.</p>

<span>{invoice.client}</span>
<span>{invoice.dueDate}</span>
{invoice.status === "overdue" && <Badge>Overdue</Badge>}
```

The service name means nothing to a customer (U26). The two facts become two elements in a row that already has a gap (U6). "Active" is what every invoice is until something happens, so only the exception keeps its badge (U9).

## Nested borders (U28)

Before:
```jsx
<section className="rounded-lg border p-4">
  <h2>Members</h2>
  <div className="mt-4 rounded-md border">
    <ul>{members.map((m) => <li key={m.id} className="rounded border p-3">{m.name}</li>)}</ul>
  </div>
</section>
```

After:
```jsx
<section className="rounded-lg border p-4">
  <h2>Members</h2>
  <ul className="mt-4 divide-y">{members.map((m) => <li key={m.id} className="py-3">{m.name}</li>)}</ul>
</section>
```

One border level is left, with a hairline between rows. The wrapper that only drew a border goes with it.

## Smoothed line and isolated points (U30)

Before:
```jsx
<Line type="monotone" dataKey="visits" stroke="#2563eb" dot={false} />
```

After, when `visits` can be `null`:
```jsx
const isolatedDot = ({ cx, cy, index }) => {
  const value = (i) => points[i]?.visits ?? null;
  if (value(index) === null || value(index - 1) !== null || value(index + 1) !== null) return <g key={index} />;
  return <rect key={index} x={cx - 3} y={cy - 3} width={6} height={6} fill="#2563eb" />;
};

<Line type="linear" dataKey="visits" stroke="#2563eb" dot={isolatedDot} />
```

Straight segments show only what was measured. A day with a gap on both sides gets a square marker, because no line reaches it. If the data has no gaps, change only the curve. In Chart.js, `pointRadius` and `pointStyle: "rect"` do the same.

## Row, tab and loading state (U34, U35, U36)

Before:
```jsx
const [tab, setTab] = useState("open");
if (loading) return <><Spinner /><TicketsSkeleton /></>;

<button aria-selected={tab === "open"} className={tab === "open" ? "font-bold" : ""} onClick={() => setTab("open")}>Open</button>

<li className="flex items-center">
  <span>{ticket.title}</span>
  <button onClick={() => onClose(ticket.id)}>Close</button>
  <Link to={`/tickets/${ticket.id}`}>View</Link>
</li>
```

After:
```jsx
const [searchParams, setSearchParams] = useSearchParams();
const tab = searchParams.get("tab") === "closed" ? "closed" : "open";
const setTab = (next) =>
  setSearchParams((params) => {
    if (next === "open") params.delete("tab");
    else params.set("tab", next);
    return params;
  });
if (loading) return <TicketsSkeleton />;

<button aria-selected={tab === "open"} className={tab === "open" ? "text-foreground" : "text-muted-foreground"} onClick={() => setTab("open")}>Open</button>

<li className="relative flex items-center">
  <Link to={`/tickets/${ticket.id}`} className="after:absolute after:inset-0">{ticket.title}</Link>
  <button className="relative z-10" onClick={() => onClose(ticket.id)}>Close</button>
  <ChevronRight aria-hidden="true" className="size-4" />
</li>
```

The link moves to the title and covers the row, so the row has one real link for mouse and keyboard, and "Close" sits above it. The chevron shows the row opens something. The tab lives in the URL next to any other parameter already there, and an unknown value falls back to the default. Selection changes color, not weight, so nothing moves.
