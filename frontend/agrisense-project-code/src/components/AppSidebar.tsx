import { Link, useRouterState } from "@tanstack/react-router";
import { LayoutDashboard, Sprout, Bot, BarChart3, CloudSun, History, Settings, Leaf, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { useEffect } from "react";

const items = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard },
  { title: "Crop Prediction", url: "/predict", icon: Sprout },
  { title: "AI Assistant", url: "/assistant", icon: Bot },
  { title: "Analytics", url: "/analytics", icon: BarChart3 },
  { title: "Weather", url: "/weather", icon: CloudSun },
  { title: "History", url: "/history", icon: History },
  { title: "Settings", url: "/settings", icon: Settings },
];

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const path = useRouterState({ select: (r) => r.location.pathname });
  return (
    <>
      <Link to="/" onClick={onNavigate} className="mb-6 flex items-center gap-3 px-2">
        <div className="gradient-primary flex h-10 w-10 items-center justify-center rounded-xl shadow-[var(--shadow-glow)] animate-glow-pulse">
          <Leaf className="h-5 w-5 text-primary-foreground" />
        </div>
        <div>
          <div className="text-base font-bold tracking-tight text-gradient">AgriSense</div>
          <div className="text-xs text-muted-foreground">AI Farming Suite</div>
        </div>
      </Link>
      <nav className="flex flex-col gap-1">
        {items.map((it) => {
          const active = path === it.url;
          return (
            <Link
              key={it.url}
              to={it.url}
              onClick={onNavigate}
              className={cn(
                "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all",
                active
                  ? "text-primary-foreground"
                  : "text-foreground/70 hover:bg-sidebar-accent hover:text-foreground",
              )}
            >
              {active && (
                <motion.span
                  layoutId="active-pill"
                  className="gradient-primary absolute inset-0 -z-10 rounded-xl shadow-[var(--shadow-glow)]"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <it.icon className="h-4 w-4" />
              <span>{it.title}</span>
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto glass card-glow rounded-xl p-4 text-xs text-muted-foreground">
        <div className="text-foreground font-semibold mb-1">Pro Tip</div>
        Use real soil test values for the most accurate AI predictions.
      </div>
    </>
  );
}

export function AppSidebar({ mobileOpen, onClose }: { mobileOpen?: boolean; onClose?: () => void }) {
  useEffect(() => {
    if (mobileOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      <aside className="glass sticky top-0 hidden h-screen w-64 shrink-0 flex-col gap-2 border-r p-4 md:flex">
        <SidebarContent />
      </aside>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="fixed inset-0 z-40 bg-background/60 backdrop-blur-sm md:hidden"
            />
            <motion.aside
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="glass fixed left-0 top-0 z-50 flex h-screen w-72 flex-col gap-2 border-r p-4 md:hidden"
            >
              <button
                onClick={onClose}
                className="absolute right-3 top-3 rounded-lg p-1 text-muted-foreground hover:bg-accent"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
              <SidebarContent onNavigate={onClose} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}