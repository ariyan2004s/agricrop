import { motion } from "framer-motion";
import { Sparkles, Leaf, Brain, Zap } from "lucide-react";
import hero from "@/assets/hero-futuristic.jpg";

export function Hero() {
  return (
    <section className="relative mb-8 overflow-hidden rounded-3xl border border-white/10">
      <div className="absolute inset-0">
        <img
          src={hero}
          alt="Futuristic agriculture AI"
          className="h-full w-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-background/85 via-background/40 to-background/90" />
        <div className="absolute inset-0 hero-grid opacity-60" />
      </div>

      {/* Floating glow orbs */}
      <div className="pointer-events-none absolute -left-10 top-10 h-40 w-40 rounded-full bg-primary/40 blur-3xl animate-float" />
      <div className="pointer-events-none absolute right-10 bottom-6 h-52 w-52 rounded-full bg-[oklch(0.7_0.2_160)]/40 blur-3xl animate-float-slow" />

      <div className="relative grid gap-8 px-6 py-12 md:grid-cols-5 md:px-12 md:py-16">
        <div className="md:col-span-3">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary backdrop-blur"
          >
            <Sparkles className="h-3.5 w-3.5" /> Powered by Gemini AI · v2.6
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="mt-4 text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl"
          >
            Grow smarter with{" "}
            <span className="text-gradient neon-text">agricultural intelligence</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-4 max-w-xl text-sm text-muted-foreground md:text-base"
          >
            Real-time crop recommendations, irrigation strategies and yield forecasts —
            fused from soil chemistry, climate data and Gemini-powered guidance.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mt-6 flex flex-wrap gap-3"
          >
            <a
              href="#predict"
              className="gradient-primary inline-flex h-11 items-center gap-2 rounded-xl px-5 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-glow)] transition-transform hover:scale-[1.03] animate-glow-pulse"
            >
              <Zap className="h-4 w-4" /> Run Prediction
            </a>
            <a
              href="#analytics"
              className="glass inline-flex h-11 items-center gap-2 rounded-xl px-5 text-sm font-semibold transition-transform hover:scale-[1.03]"
            >
              <Brain className="h-4 w-4 text-primary" /> Explore Insights
            </a>
          </motion.div>

          <div className="mt-8 grid max-w-md grid-cols-3 gap-3">
            {[
              { v: "1.2M+", l: "Predictions" },
              { v: "93%", l: "Accuracy" },
              { v: "27k", l: "Fields" },
            ].map((s, i) => (
              <motion.div
                key={s.l}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.05 }}
                className="glass card-glow rounded-xl px-3 py-2"
              >
                <div className="text-lg font-bold tracking-tight">{s.v}</div>
                <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{s.l}</div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="relative hidden md:col-span-2 md:block">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="glass card-glow absolute right-0 top-2 w-64 rounded-2xl p-4 animate-float"
          >
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Leaf className="h-3.5 w-3.5 text-primary" /> Recommended crop
            </div>
            <div className="mt-2 text-2xl font-bold">Rice</div>
            <div className="mt-1 text-xs text-primary">Confidence 96%</div>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-primary/10">
              <div className="h-full w-[96%] gradient-primary animate-shimmer" />
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="glass card-glow absolute bottom-0 right-12 w-56 rounded-2xl p-4 animate-float-slow"
          >
            <div className="text-xs text-muted-foreground">Soil moisture</div>
            <div className="mt-2 flex items-end gap-1.5">
              {[40, 65, 50, 80, 70, 90, 60].map((h, i) => (
                <div
                  key={i}
                  className="w-3 rounded-sm gradient-primary"
                  style={{ height: `${h * 0.5}px`, opacity: 0.6 + i * 0.05 }}
                />
              ))}
            </div>
            <div className="mt-2 text-[10px] text-muted-foreground">Last 7 days</div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
