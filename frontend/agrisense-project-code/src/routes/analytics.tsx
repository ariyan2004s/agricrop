import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { AnalyticsPanel } from "@/components/AnalyticsPanel";

export const Route = createFileRoute("/analytics")({
  head: () => ({ meta: [{ title: "Analytics — AgriSense" }] }),
  component: () => (
    <AppShell title="Analytics" subtitle="Visualise rainfall, yield and farming trends">
      <AnalyticsPanel />
    </AppShell>
  ),
});