import { useState } from "react";
import { motion } from "framer-motion";
import { Loader2, Sparkles, FlaskConical, Thermometer, Droplets, CloudRain } from "lucide-react";
import { predictCrop, type PredictPayload, type PredictResponse } from "@/lib/predict";

const fields: { key: keyof PredictPayload; label: string; unit: string; icon: any; placeholder: string; step?: string }[] = [
  { key: "N", label: "Nitrogen (N)", unit: "kg/ha", icon: FlaskConical, placeholder: "90" },
  { key: "P", label: "Phosphorus (P)", unit: "kg/ha", icon: FlaskConical, placeholder: "42" },
  { key: "K", label: "Potassium (K)", unit: "kg/ha", icon: FlaskConical, placeholder: "43" },
  { key: "temperature", label: "Temperature", unit: "°C", icon: Thermometer, placeholder: "21", step: "0.1" },
  { key: "humidity", label: "Humidity", unit: "%", icon: Droplets, placeholder: "82", step: "0.1" },
  { key: "ph", label: "Soil pH", unit: "", icon: Droplets, placeholder: "6.5", step: "0.1" },
  { key: "rainfall", label: "Rainfall", unit: "mm", icon: CloudRain, placeholder: "200", step: "0.1" },
];

const defaults: PredictPayload = { N: 90, P: 42, K: 43, temperature: 21, humidity: 82, ph: 6.5, rainfall: 200 };

export function PredictionForm({ onResult }: { onResult: (r: PredictResponse) => void }) {
  const [values, setValues] = useState<PredictPayload>(defaults);
  const [loading, setLoading] = useState(false);

  const update = (k: keyof PredictPayload, v: string) =>
    setValues((p) => ({ ...p, [k]: v === "" ? 0 : Number(v) }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const r = await predictCrop(values);
    setLoading(false);
    onResult(r);
  };

  return (
    <motion.form
      onSubmit={submit}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass card-glow rounded-2xl p-6"
    >
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold tracking-tight">Soil & Climate Inputs</h2>
          <p className="text-xs text-muted-foreground">Enter your field readings to predict the ideal crop.</p>
        </div>
        <span className="hidden rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary md:inline-flex">
          <Sparkles className="mr-1 h-3 w-3" /> AI Model v2
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {fields.map((f) => (
          <label key={f.key} className="group block">
            <span className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
              <f.icon className="h-3.5 w-3.5" /> {f.label} {f.unit && <span className="opacity-60">({f.unit})</span>}
            </span>
            <input
              type="number"
              step={f.step ?? "1"}
              value={values[f.key]}
              onChange={(e) => update(f.key, e.target.value)}
              placeholder={f.placeholder}
              className="h-11 w-full rounded-xl border bg-background/70 px-3 text-sm font-medium outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/30"
            />
          </label>
        ))}
      </div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        type="submit"
        disabled={loading}
        className="gradient-primary mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl text-sm font-semibold text-primary-foreground shadow-[var(--shadow-glow)] transition-all hover:brightness-110 disabled:opacity-70"
      >
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Analyzing soil data...
          </>
        ) : (
          <>
            <Sparkles className="h-4 w-4" /> Predict Best Crop
          </>
        )}
      </motion.button>
    </motion.form>
  );
}