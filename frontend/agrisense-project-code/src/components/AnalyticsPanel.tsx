import { motion } from "framer-motion";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Activity, Droplets, Sprout, TrendingUp } from "lucide-react";

const rainfall = [
  { m: "Jan", mm: 40 }, { m: "Feb", mm: 55 }, { m: "Mar", mm: 80 },
  { m: "Apr", mm: 120 }, { m: "May", mm: 180 }, { m: "Jun", mm: 220 },
  { m: "Jul", mm: 260 }, { m: "Aug", mm: 240 }, { m: "Sep", mm: 190 },
  { m: "Oct", mm: 120 }, { m: "Nov", mm: 70 }, { m: "Dec", mm: 45 },
];
const yieldData = [
  { crop: "Rice", t: 4.2 }, { crop: "Wheat", t: 3.6 }, { crop: "Maize", t: 5.1 },
  { crop: "Cotton", t: 2.4 }, { crop: "Mango", t: 3.0 },
];
const distribution = [
  { name: "Cereals", value: 42 },
  { name: "Fruits", value: 24 },
  { name: "Pulses", value: 18 },
  { name: "Vegetables", value: 16 },
];
const COLORS = ["oklch(0.55 0.17 150)", "oklch(0.72 0.18 145)", "oklch(0.65 0.15 90)", "oklch(0.7 0.14 200)"];

const stats = [
  { label: "Predictions", value: "1,284", icon: Sprout, delta: "+12%" },
  { label: "Avg. Confidence", value: "93%", icon: TrendingUp, delta: "+3%" },
  { label: "Rainfall (YTD)", value: "1.6k mm", icon: Droplets, delta: "+8%" },
  { label: "Active Fields", value: "27", icon: Activity, delta: "+2" },
];

export function AnalyticsPanel() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="glass card-glow rounded-2xl p-4"
          >
            <div className="flex items-center justify-between">
              <s.icon className="h-4 w-4 text-primary" />
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">
                {s.delta}
              </span>
            </div>
            <div className="mt-3 text-2xl font-bold">{s.value}</div>
            <div className="text-xs text-muted-foreground">{s.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass card-glow rounded-2xl p-5 lg:col-span-2"
        >
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-sm font-bold tracking-tight">Annual Rainfall Analysis</h3>
            <span className="text-xs text-muted-foreground">mm / month</span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={rainfall}>
                <defs>
                  <linearGradient id="rainG" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="oklch(0.55 0.17 150)" stopOpacity={0.55} />
                    <stop offset="95%" stopColor="oklch(0.55 0.17 150)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.6 0.02 145 / 0.2)" />
                <XAxis dataKey="m" stroke="currentColor" fontSize={11} />
                <YAxis stroke="currentColor" fontSize={11} />
                <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 12 }} />
                <Area type="monotone" dataKey="mm" stroke="oklch(0.55 0.17 150)" strokeWidth={2.5} fill="url(#rainG)" isAnimationActive animationDuration={1400} animationEasing="ease-out" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="glass card-glow rounded-2xl p-5"
        >
          <h3 className="mb-3 text-sm font-bold tracking-tight">Crop Distribution</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={distribution} dataKey="value" innerRadius={45} outerRadius={80} paddingAngle={3} animationDuration={1400}>
                  {distribution.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="glass card-glow rounded-2xl p-5 lg:col-span-3"
        >
          <h3 className="mb-3 text-sm font-bold tracking-tight">Average Yield by Crop (t/ha)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={yieldData}>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.6 0.02 145 / 0.2)" />
                <XAxis dataKey="crop" stroke="currentColor" fontSize={11} />
                <YAxis stroke="currentColor" fontSize={11} />
                <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 12 }} />
                <defs>
                  <linearGradient id="barG" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="oklch(0.78 0.2 140)" />
                    <stop offset="100%" stopColor="oklch(0.45 0.17 155)" />
                  </linearGradient>
                </defs>
                <Bar dataKey="t" fill="url(#barG)" radius={[8, 8, 0, 0]} animationDuration={1400} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </div>
  );
}