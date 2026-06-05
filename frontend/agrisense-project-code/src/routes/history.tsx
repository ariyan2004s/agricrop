import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";

const rows = [
  { d: "2026-05-22", crop: "Rice", c: 94, n: 90, p: 42, k: 43 },
  { d: "2026-05-18", crop: "Maize", c: 89, n: 75, p: 50, k: 40 },
  { d: "2026-05-12", crop: "Cotton", c: 81, n: 110, p: 60, k: 55 },
  { d: "2026-05-04", crop: "Wheat", c: 92, n: 80, p: 45, k: 38 },
  { d: "2026-04-28", crop: "Mango", c: 87, n: 60, p: 35, k: 60 },
];

export const Route = createFileRoute("/history")({
  head: () => ({ meta: [{ title: "History — AgriSense" }] }),
  component: () => (
    <AppShell title="Prediction History" subtitle="Recent crop recommendations from your fields">
      <div className="glass overflow-x-auto rounded-2xl p-2">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs uppercase tracking-wider text-muted-foreground">
              <th className="p-3">Date</th>
              <th className="p-3">Crop</th>
              <th className="p-3">Confidence</th>
              <th className="p-3">N</th>
              <th className="p-3">P</th>
              <th className="p-3">K</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.d} className="border-t border-border/60 transition-colors hover:bg-background/50">
                <td className="p-3 font-medium">{r.d}</td>
                <td className="p-3 capitalize">{r.crop}</td>
                <td className="p-3">
                  <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary">{r.c}%</span>
                </td>
                <td className="p-3">{r.n}</td>
                <td className="p-3">{r.p}</td>
                <td className="p-3">{r.k}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AppShell>
  ),
});