import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { useTheme } from "@/lib/theme";
import { Moon, Sun } from "lucide-react";

export const Route = createFileRoute("/settings")({
  head: () => ({ meta: [{ title: "Settings — AgriSense" }] }),
  component: SettingsPage,
});

function SettingsPage() {
  const { theme, toggle } = useTheme();
  return (
    <AppShell title="Settings" subtitle="Customise your AgriSense experience">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="glass rounded-2xl p-6">
          <h3 className="text-sm font-bold">Appearance</h3>
          <p className="mt-1 text-xs text-muted-foreground">Switch between light and dark themes.</p>
          <button
            onClick={toggle}
            className="gradient-primary mt-4 inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-glow)]"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            Switch to {theme === "dark" ? "light" : "dark"}
          </button>
        </div>
        <div className="glass rounded-2xl p-6">
          <h3 className="text-sm font-bold">API Endpoint</h3>
          <p className="mt-1 text-xs text-muted-foreground">Configured backend used by the prediction service.</p>
          <code className="mt-3 block rounded-lg border bg-background/60 px-3 py-2 text-xs">
            POST http://127.0.0.1:8000/predict
          </code>
        </div>
      </div>
    </AppShell>
  );
}