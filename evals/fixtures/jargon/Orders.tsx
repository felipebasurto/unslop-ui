import { Sparkles } from "lucide-react";
import { Badge, Button } from "./ui";

type Order = { id: string; customer: string; category: string; status: "active" | "overdue"; dueDate: string };

export function Orders({ orders, onCreate, onCopy }: { orders: Order[]; onCreate: () => void; onCopy: (id: string) => void }) {
  return (
    <main className="grid gap-6 p-8">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Orders</h1>
        <Button onClick={onCreate}><Sparkles className="size-4" /> Create order</Button>
      </header>
      {orders.length === 0 && <p>No order entities returned by OrdersService. Create an order to see it here.</p>}
      <ul className="grid gap-2">
        {orders.map((order) => (
          <li key={order.id} className="flex items-center gap-4">
            <span>{order.customer}</span>
            <span className="text-sm">{order.category} · {order.dueDate}</span>
            {order.status === "active" && <Badge>Active</Badge>}
            {order.status === "overdue" && <Badge>Overdue</Badge>}
            <code className="font-mono text-xs">{order.id}</code>
            <button aria-label="Copy order ID" onClick={() => onCopy(order.id)}>
              <CopyIcon />
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}

function CopyIcon() {
  return <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><rect x="4" y="4" width="9" height="9" /></svg>;
}
