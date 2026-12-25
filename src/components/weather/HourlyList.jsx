import { Droplets } from 'lucide-react';
import { getWeatherMeta } from '../../config/weatherConfig';

export default function HourlyList({ hourly, unit }) {
  if (!hourly?.time) return null;

  const tempSymbol = unit === 'fahrenheit' ? '°F' : '°C';
  const now = new Date();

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
    <div className="flex gap-2 overflow-x-auto pb-2 pt-1">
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
            className="flex min-w-17.5 shrink-0 flex-col items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-2 py-2.5 text-center transition-all duration-300 ease-in-out hover:-translate-y-1 hover:border-sky-400/50 hover:bg-white/10 hover:shadow-md hover:shadow-sky-500/15"
          >
            <span className="text-[10px] font-medium text-slate-400">
              {hourLabel}
            </span>
            <Icon className={`h-5 w-5 ${accent}`} title={label} />
            <span className="text-sm font-semibold text-white">
              {temp}
              {tempSymbol}
            </span>
            <div className="flex items-center gap-0.5 text-[10px] text-sky-300">
              <Droplets className="h-2.5 w-2.5" />
              <span>{rainChance}%</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}