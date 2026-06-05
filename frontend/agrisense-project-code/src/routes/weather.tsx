import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { WeatherWidget } from "@/components/WeatherWidget";

export const Route = createFileRoute("/weather")({
  head: () => ({ meta: [{ title: "Weather — AgriSense" }] }),
  component: () => (
    <AppShell title="Weather" subtitle="7-day farming forecast">
      <WeatherWidget />
    </AppShell>
  ),
});