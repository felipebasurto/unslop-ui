import { Line, LineChart, XAxis, YAxis } from "recharts";

type Row = { id: string; project: string; owner: string; requests: number };
type Point = { day: string; requests: number | null };

export function Usage({ rows, points, failed }: { rows: Row[]; points: Point[]; failed: boolean }) {
  return (
    <main className="grid gap-8 p-8">
      <h1 className="font-mono text-2xl font-semibold uppercase tracking-widest">Usage</h1>
      {failed && <p role="alert" className="text-red-600">Usage could not be loaded. Reload the page to try again.</p>}
      <LineChart width={640} height={240} data={points}>
        <XAxis dataKey="day" />
        <YAxis />
        <Line type="monotone" dataKey="requests" stroke="#2563eb" dot={false} />
      </LineChart>
      <section className="rounded-lg border p-4">
        <h2 className="text-lg font-semibold text-fuchsia-500">Projects</h2>
        <div className="mt-4 rounded-md border p-2">
          <table className="w-full rounded border">
            <tbody>
              {rows.map((row) => (
                <tr key={row.id}>
                  <td>{row.project}</td>
                  <td className="font-mono">{row.owner}</td>
                  <td className="text-right tabular-nums">{row.requests}</td>
                  <td><code className="font-mono text-xs">{row.id}</code></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
