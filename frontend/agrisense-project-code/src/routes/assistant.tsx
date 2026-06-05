import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { AIChatbot } from "@/components/AIChatbot";

export const Route = createFileRoute("/assistant")({
  head: () => ({ meta: [{ title: "AI Assistant — AgriSense" }] }),
  component: () => (
    <AppShell title="AI Assistant" subtitle="Chat with your Gemini-powered farming expert">
      <div className="mx-auto max-w-3xl">
        <AIChatbot />
      </div>
    </AppShell>
  ),
});