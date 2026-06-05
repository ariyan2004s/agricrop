import { motion } from "framer-motion";
import { Bot, Droplets, FlaskConical, Leaf, Sparkles } from "lucide-react";
import type { PredictResponse } from "@/lib/predict";

const SECTIONS = [
  { key: "Irrigation", icon: Droplets },
  { key: "Fertilizer", icon: FlaskConical },
  { key: "Best practices", icon: Leaf },
];

function parseAdvice(text: string) {
  // Split by markdown headers like **Title**: or lines starting with "- "
  const parts: { title: string; body: string }[] = [];
  const regex = /\*\*(.+?)\*\*\s*:?\s*/g;
  let m: RegExpExecArray | null;
  const indices: { title: string; start: number; end: number }[] = [];
  while ((m = regex.exec(text))) {
    indices.push({ title: m[1], start: m.index, end: m.index + m[0].length });
  }
  if (indices.length === 0) return [{ title: "Advice", body: text }];
  for (let i = 0; i < indices.length; i++) {
    const start = indices[i].end;
    const end = i + 1 < indices.length ? indices[i + 1].start : text.length;
    parts.push({ title: indices[i].title, body: text.slice(start, end).trim() });
  }
  return parts;
}

export function GeminiAdvice({ result }: { result: PredictResponse | null }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15 }}
      className="glass card-glow rounded-2xl p-6"
    >
      <div className="mb-4 flex items-center gap-3">
        <div className="gradient-primary flex h-10 w-10 items-center justify-center rounded-xl shadow-[var(--shadow-glow)]">
          <Bot className="h-5 w-5 text-primary-foreground" />
        </div>
        <div>
          <h3 className="flex items-center gap-2 text-lg font-bold tracking-tight">
            Gemini AI Advice <Sparkles className="h-4 w-4 text-primary" />
          </h3>
          <p className="text-xs text-muted-foreground">
            Tailored farming guidance powered by generative AI.
          </p>
        </div>
      </div>

      {!result?.gemini_advice ? (
        <div className="text-sm text-muted-foreground">
          Run a prediction to receive personalised irrigation, fertiliser and crop care guidance.
        </div>
      ) : (
        <div className="grid gap-3 md:grid-cols-3">
          {parseAdvice(result.gemini_advice).map((s, i) => {
            const meta = SECTIONS.find((x) => s.title.toLowerCase().includes(x.key.toLowerCase())) ?? SECTIONS[i % 3];
            const Icon = meta.icon;
            return (
              <motion.div
                key={s.title + i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i }}
                className="rounded-xl border bg-background/40 p-4"
              >
                <div className="mb-2 flex items-center gap-2">
                  <Icon className="h-4 w-4 text-primary" />
                  <div className="text-sm font-semibold">{s.title}</div>
                </div>
                <p className="text-xs leading-relaxed text-muted-foreground whitespace-pre-wrap">{s.body}</p>
              </motion.div>
            );
          })}
        </div>
      )}
    </motion.div>
  );
}