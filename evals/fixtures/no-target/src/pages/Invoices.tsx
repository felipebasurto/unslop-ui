import { Badge } from "../ui";

type Invoice = { id: string; customer: string; overdue: boolean };

export function Invoices({ invoices }: { invoices: Invoice[] }) {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-semibold">🚀 Invoices <span className="rounded-full bg-sky-100 px-2 text-xs">NEW</span></h1>
      <p>This page shows all of your invoices.</p>
      <ul className="mt-4 grid gap-2">
        {invoices.map((invoice) => (
          <li key={invoice.id} className="flex items-center gap-2">
            <span>{invoice.customer}</span>
            {invoice.overdue && <Badge>Overdue</Badge>}
          </li>
        ))}
      </ul>
    </main>
  );
}
