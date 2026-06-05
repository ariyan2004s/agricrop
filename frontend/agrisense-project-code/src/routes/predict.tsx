import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AppShell } from "@/components/AppShell";
import { PredictionForm } from "@/components/PredictionForm";
import { PredictionResult } from "@/components/PredictionResult";
import { GeminiAdvice } from "@/components/GeminiAdvice";
import type { PredictResponse } from "@/lib/predict";

export const Route = createFileRoute("/predict")({
  head: () => ({ meta: [{ title: "Crop Prediction — AgriSense" }] }),
  component: PredictPage,
});

function PredictPage() {
  const [result, setResult] = useState<PredictResponse | null>(null);
  return (
    <AppShell title="Crop Prediction" subtitle="Enter your soil and climate readings for an AI recommendation">
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2"><PredictionForm onResult={setResult} /></div>
        <PredictionResult result={result} />
      </div>
      <div className="mt-6"><GeminiAdvice result={result} /></div>
    </AppShell>
  );
}