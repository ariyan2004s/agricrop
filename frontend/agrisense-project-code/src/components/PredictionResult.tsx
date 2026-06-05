import { motion, AnimatePresence } from "framer-motion";
import { Sprout, TrendingUp } from "lucide-react";
import type { PredictResponse } from "@/lib/predict";

const CROP_IMG: Record<string, string> = {
  rice: "https://images.unsplash.com/photo-1568347877321-f8935c7dc5a8?w=800",
  wheat: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=800",
  maize: "https://images.unsplash.com/photo-1601593768799-76d3c19a52d5?w=800",
  cotton: "https://images.unsplash.com/photo-1599639957043-f3aa5c986398?w=800",
  banana: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=800",
  coffee: "https://images.unsplash.com/photo-1442975631115-c4f7b05b8a2c?w=800",
  mango: "https://images.unsplash.com/photo-1553279768-865429fa0078?w=800",
  apple: "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=800",
  grapes: "https://images.unsplash.com/photo-1599819177626-aaa1b1f48bb3?w=800",
};

function imgFor(crop: string) {
  const k = crop.toLowerCase();
  return CROP_IMG[k] || `https://source.unsplash.com/800x600/?${encodeURIComponent(k)},farm,crop`;
}

export function PredictionResult({ result }: { result: PredictResponse | null }) {
  return (
    <AnimatePresence mode="wait">
      {result ? (
        <motion.div
          key={result.recommended_crop}
          initial={{ opacity: 0, y: 20, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ type: "spring", stiffness: 220, damping: 22 }}
          className="glass overflow-hidden rounded-2xl"
        >
          <div className="relative h-48 w-full overflow-hidden">
            <img
              src={imgFor(result.recommended_crop)}
              alt={result.recommended_crop}
              className="h-full w-full object-cover"
              onError={(e) => ((e.currentTarget as HTMLImageElement).src = "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800")}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
            <span className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-background/80 px-3 py-1 text-xs font-semibold backdrop-blur">
              <Sprout className="h-3 w-3 text-primary" /> Recommended
            </span>
          </div>
          <div className="p-6">
            <div className="text-xs uppercase tracking-widest text-muted-foreground">Best Crop For Your Field</div>
            <h3 className="mt-1 text-3xl font-extrabold capitalize tracking-tight text-gradient">
              {result.recommended_crop}
            </h3>

            <div className="mt-5">
              <div className="mb-1.5 flex items-center justify-between text-xs">
                <span className="flex items-center gap-1 font-medium text-muted-foreground">
                  <TrendingUp className="h-3.5 w-3.5" /> Model Confidence
                </span>
                <span className="font-bold text-primary">
                  {Math.round((result.confidence ?? 0.9) * 100)}%
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(result.confidence ?? 0.9) * 100}%` }}
                  transition={{ duration: 0.9, ease: "easeOut" }}
                  className="gradient-primary h-full"
                />
              </div>
            </div>
          </div>
        </motion.div>
      ) : (
        <motion.div
          key="empty"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="glass flex h-full min-h-[320px] flex-col items-center justify-center rounded-2xl p-8 text-center"
        >
          <div className="gradient-primary mb-4 flex h-14 w-14 items-center justify-center rounded-2xl shadow-[var(--shadow-glow)]">
            <Sprout className="h-7 w-7 text-primary-foreground" />
          </div>
          <h3 className="text-lg font-semibold">Awaiting Soil Data</h3>
          <p className="mt-1 max-w-xs text-sm text-muted-foreground">
            Fill the form and run the AI model to discover the perfect crop for your field.
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}