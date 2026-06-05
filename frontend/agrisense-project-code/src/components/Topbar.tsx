import { Sun, Moon, Bell, Search, Menu } from "lucide-react";
import { useTheme } from "@/lib/theme";
import { Button } from "@/components/ui/button";

export function Topbar({ title, subtitle, onMenuClick }: { title: string; subtitle?: string; onMenuClick?: () => void }) {
  const { theme, toggle } = useTheme();
  return (
    <header className="glass sticky top-0 z-20 mb-6 flex items-center justify-between gap-3 rounded-2xl border px-3 py-3 md:px-5">
      <div className="flex items-center gap-2 min-w-0">
        <Button variant="ghost" size="icon" onClick={onMenuClick} className="rounded-xl md:hidden shrink-0">
          <Menu className="h-5 w-5" />
        </Button>
        <div className="min-w-0">
          <h1 className="truncate text-lg font-bold tracking-tight md:text-2xl">{title}</h1>
          {subtitle && <p className="hidden text-xs text-muted-foreground md:block md:text-sm">{subtitle}</p>}
        </div>
      </div>
      <div className="flex items-center gap-2">
        <div className="relative hidden md:block">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            placeholder="Search crops, insights..."
            className="h-10 w-64 rounded-xl border bg-background/60 pl-9 pr-3 text-sm outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
        <Button variant="ghost" size="icon" className="rounded-xl hidden sm:inline-flex">
          <Bell className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="icon" onClick={toggle} className="rounded-xl" aria-label="Toggle theme">
          {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </Button>
      </div>
    </header>
  );
}