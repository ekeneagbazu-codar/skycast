import { Droplets } from 'lucide-react';
import { getWeatherMeta } from '../../config/weatherConfig';

export default function DailyList({ daily, unit }) {
  if (!daily?.time) return null;

  const tempSymbol = unit === 'fahrenheit' ? '°F' : '°C';

  const days = daily.time.map((dateStr, i) => ({
    dateStr,
    code: daily.weather_code[i],
    max: Math.round(daily.temperature_2m_max[i]),
    min: Math.round(daily.temperature_2m_min[i]),
    rainChance: daily.precipitation_probability_max?.[i] ?? 0,
  }));

  return (
    <div className="divide-y divide-white/10">
      {days.map(({ dateStr, code, max, min, rainChance }, idx) => {
        const { Icon, accent, label } = getWeatherMeta(code);
        const dayLabel =
          idx === 0
            ? 'Today'
            : new Date(`${dateStr}T00:00:00`).toLocaleDateString([], {
                weekday: 'short',
                month: 'short',
                day: 'numeric',
              });

        return (
          <div
            key={dateStr}
            className="flex items-center justify-between gap-4 py-3 text-sm"
          >
            <span className="w-28 font-medium text-slate-200">{dayLabel}</span>

            <div className="flex flex-1 items-center gap-2">
              <Icon className={`h-5 w-5 shrink-0 ${accent}`} />
              <span className="hidden text-xs text-slate-400 sm:inline">
                {label}
              </span>
            </div>

            <div className="flex w-14 items-center gap-1 text-xs text-sky-300">
              <Droplets className="h-3.5 w-3.5" />
              <span>{rainChance}%</span>
            </div>

            <div className="flex w-20 justify-end gap-2 font-medium">
              <span className="text-white">
                {max}
                {tempSymbol}
              </span>
              <span className="text-slate-500">
                {min}
                {tempSymbol}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}