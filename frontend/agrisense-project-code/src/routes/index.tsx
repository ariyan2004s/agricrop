import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AppShell } from "@/components/AppShell";
import { PredictionForm } from "@/components/PredictionForm";
import { PredictionResult } from "@/components/PredictionResult";
import { GeminiAdvice } from "@/components/GeminiAdvice";
import { AnalyticsPanel } from "@/components/AnalyticsPanel";
import { AIChatbot } from "@/components/AIChatbot";
import { Hero } from "@/components/Hero";
import { WeatherWidget } from "@/components/WeatherWidget";
import type { PredictResponse } from "@/lib/predict";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const [result, setResult] = useState<PredictResponse | null>(null);
  return (
    <AppShell title="Smart Farming Dashboard" subtitle="AI-powered crop intelligence for modern agriculture">
      <Hero />
      <div className="mb-6">
        <WeatherWidget />
      </div>
      <div id="predict" className="grid gap-6 lg:grid-cols-3 scroll-mt-24">
        <div className="lg:col-span-2">
          <PredictionForm onResult={setResult} />
        </div>
        <PredictionResult result={result} />
      </div>

      <div className="mt-6">
        <GeminiAdvice result={result} />
      </div>

      <div id="analytics" className="mt-10 scroll-mt-24">
        <h2 className="mb-4 text-xl font-bold tracking-tight">Farm Analytics</h2>
        <AnalyticsPanel />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 glass card-glow rounded-2xl p-6">
          <h2 className="mb-2 text-xl font-bold tracking-tight">Farming Insights</h2>
          <p className="text-sm text-muted-foreground">
            AgriSense fuses soil chemistry, climate data and Gemini-powered guidance to help you grow the right crop at the right time —
            increasing yield while reducing water and fertiliser waste.
          </p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {[
              "Real-time crop recommendations from 7-factor soil + climate inputs",
              "Tailored irrigation & fertiliser plans for every recommendation",
              "Trend analysis on rainfall, yield and crop distribution",
              "Ask follow-up questions to the AI assistant any time",
            ].map((t) => (
              <li key={t} className="rounded-xl border border-primary/20 bg-background/40 p-3 text-sm transition-all hover:border-primary/60 hover:bg-primary/5">{t}</li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-1">
          <AIChatbot />
        </div>
      </div>
    </AppShell>
  );
}
