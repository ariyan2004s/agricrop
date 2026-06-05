import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CloudSun, CloudRain, Sun, Cloud, Snowflake, CloudFog, Droplets, Wind, Thermometer, MapPin, Loader2 } from "lucide-react";

type Daily = { date: string; tmax: number; tmin: number; code: number; precip: number };
type Weather = {
  city: string;
  current: { temp: number; humidity: number; wind: number; code: number; precip: number };
  daily: Daily[];
};

function codeMeta(code: number) {
  if (code === 0) return { label: "Clear", icon: Sun };
  if (code <= 3) return { label: "Partly cloudy", icon: CloudSun };
  if (code <= 48) return { label: "Foggy", icon: CloudFog };
  if (code <= 67) return { label: "Rain", icon: CloudRain };
  if (code <= 77) return { label: "Snow", icon: Snowflake };
  if (code <= 82) return { label: "Showers", icon: CloudRain };
  if (code <= 99) return { label: "Storm", icon: CloudRain };
  return { label: "Cloudy", icon: Cloud };
}

async function reverseCity(lat: number, lon: number): Promise<string> {
  try {
    const r = await fetch(
      `https://geocoding-api.open-meteo.com/v1/reverse?latitude=${lat}&longitude=${lon}&count=1&language=en`,
    );
    const j = await r.json();
    const p = j?.results?.[0];
    if (p) return [p.name, p.admin1, p.country_code].filter(Boolean).join(", ");
  } catch {}
  return `${lat.toFixed(2)}, ${lon.toFixed(2)}`;
}

async function fetchWeather(lat: number, lon: number): Promise<Weather> {
  const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
    `&current=temperature_2m,relative_humidity_2m,precipitation,weather_code,wind_speed_10m` +
    `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum&forecast_days=7&timezone=auto`;
  const [data, city] = await Promise.all([fetch(url).then((r) => r.json()), reverseCity(lat, lon)]);
  return {
    city,
    current: {
      temp: Math.round(data.current.temperature_2m),
      humidity: data.current.relative_humidity_2m,
      wind: Math.round(data.current.wind_speed_10m),
      code: data.current.weather_code,
      precip: data.current.precipitation,
    },
    daily: (data.daily.time as string[]).map((date, i) => ({
      date,
      tmax: Math.round(data.daily.temperature_2m_max[i]),
      tmin: Math.round(data.daily.temperature_2m_min[i]),
      code: data.daily.weather_code[i],
      precip: data.daily.precipitation_sum[i],
    })),
  };
}

export function WeatherWidget({ compact = false }: { compact?: boolean }) {
  const [weather, setWeather] = useState<Weather | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const load = (lat: number, lon: number) =>
      fetchWeather(lat, lon)
        .then((w) => !cancelled && setWeather(w))
        .catch(() => !cancelled && setError("Could not load weather"));

    if (typeof navigator !== "undefined" && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => load(pos.coords.latitude, pos.coords.longitude),
        () => load(28.6139, 77.209), // fallback: New Delhi
        { timeout: 4000 },
      );
    } else {
      load(28.6139, 77.209);
    }
    return () => {
      cancelled = true;
    };
  }, []);

  if (error) {
    return (
      <div className="glass card-glow rounded-2xl p-5 text-sm text-muted-foreground">{error}</div>
    );
  }

  if (!weather) {
    return (
      <div className="glass card-glow flex h-full items-center justify-center rounded-2xl p-8 text-sm text-muted-foreground">
        <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Loading forecast...
      </div>
    );
  }

  const meta = codeMeta(weather.current.code);
  const Icon = meta.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass card-glow flex h-full flex-col gap-4 rounded-2xl p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-1 text-[11px] uppercase tracking-widest text-muted-foreground">
            <MapPin className="h-3 w-3" /> <span className="truncate">{weather.city}</span>
          </div>
          <div className="mt-1 flex items-end gap-2">
            <span className="text-5xl font-extrabold tracking-tight text-gradient">
              {weather.current.temp}°
            </span>
            <span className="mb-1 text-xs text-muted-foreground">{meta.label}</span>
          </div>
        </div>
        <div className="gradient-primary flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl shadow-[var(--shadow-glow)] animate-float">
          <Icon className="h-7 w-7 text-primary-foreground" />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 text-xs">
        {[
          { i: Droplets, l: "Humidity", v: `${weather.current.humidity}%` },
          { i: Wind, l: "Wind", v: `${weather.current.wind} km/h` },
          { i: Thermometer, l: "Rain", v: `${weather.current.precip} mm` },
        ].map((m) => (
          <div key={m.l} className="rounded-xl border border-primary/15 bg-background/40 px-2.5 py-2">
            <m.i className="mb-1 h-3.5 w-3.5 text-primary" />
            <div className="font-semibold">{m.v}</div>
            <div className="text-[10px] text-muted-foreground">{m.l}</div>
          </div>
        ))}
      </div>

      {!compact && (
        <div>
          <div className="mb-2 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
            7-day forecast
          </div>
          <div className="grid grid-cols-7 gap-1.5">
            {weather.daily.map((d, i) => {
              const m = codeMeta(d.code);
              const I = m.icon;
              return (
                <motion.div
                  key={d.date}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i }}
                  className="flex flex-col items-center rounded-xl border border-primary/10 bg-background/40 px-1 py-2 text-center"
                >
                  <div className="text-[10px] font-semibold text-muted-foreground">
                    {new Date(d.date).toLocaleDateString(undefined, { weekday: "short" })}
                  </div>
                  <I className="my-1 h-4 w-4 text-primary" />
                  <div className="text-xs font-bold">{d.tmax}°</div>
                  <div className="text-[9px] text-muted-foreground">{d.tmin}°</div>
                </motion.div>
              );
            })}
          </div>
        </div>
      )}
    </motion.div>
  );
}
