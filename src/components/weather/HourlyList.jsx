import { Droplets } from 'lucide-react';
import { getWeatherMeta } from '../../config/weatherConfig';

export default function HourlyList({ hourly, unit }) {
  if (!hourly?.time) return null;

  const tempSymbol = unit === 'fahrenheit' ? '°F' : '°C';
  const now = new Date();

  // Grab the next 24 hourly slots starting from the current hour
  const startIndex = hourly.time.findIndex((t) => new Date(t) >= now);
  const safeStart = startIndex === -1 ? 0 : startIndex;
  const slots = hourly.time.slice(safeStart, safeStart + 24).map((time, idx) => {
    const i = safeStart + idx;
    return {
      time,
      temp: Math.round(hourly.temperature_2m[i]),
      code: hourly.weather_code[i],
      rainChance: hourly.precipitation_probability?.[i] ?? 0,
    };
  });

  return (
    <div className="flex gap-3 overflow-x-auto pb-3 pt-1">
      {slots.map(({ time, temp, code, rainChance }, idx) => {
        const { Icon, accent, label } = getWeatherMeta(code);
        const date = new Date(time);
        const hourLabel =
          idx === 0
            ? 'Now'
            : date.toLocaleTimeString([], { hour: 'numeric', hour12: true });

        return (
          <div
            key={time}
            className="flex min-w-22 shrink-0 flex-col items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-4 text-center transition-all duration-300 ease-in-out hover:-translate-y-1 hover:border-sky-400/50 hover:bg-white/10 hover:shadow-lg hover:shadow-sky-500/15"
          >
            <span className="text-xs font-medium text-slate-400">
              {hourLabel}
            </span>
            <Icon className={`h-7 w-7 ${accent}`} title={label} />
            <span className="text-base font-semibold text-white">
              {temp}
              {tempSymbol}
            </span>
            <div className="flex items-center gap-1 text-[11px] text-sky-300">
              <Droplets className="h-3 w-3" />
              <span>{rainChance}%</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}