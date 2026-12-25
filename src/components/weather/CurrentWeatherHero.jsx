import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Thermometer,
  Droplets,
  Wind,
  Gauge,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import SurfaceCard from '../ui/SurfaceCard';
import { getWeatherMeta } from '../../config/weatherConfig';

const AUTO_ROTATE_MS = 3000;

export default function CurrentWeatherHero({
  city,
  weather,
  unit,
  onToggleUnit,
}) {
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const current = weather?.current;
  const tempSymbol = unit === 'fahrenheit' ? '°F' : '°C';
  const windSymbol = unit === 'fahrenheit' ? 'mph' : 'km/h';

  const metrics = useMemo(() => {
    if (!current) return [];
    return [
      {
        id: 'feels-like',
        label: 'Feels Like',
        value:
          current.apparent_temperature !== undefined
            ? `${Math.round(current.apparent_temperature)}${tempSymbol}`
            : '--',
        note: 'Apparent temperature',
        Icon: Thermometer,
        accent: 'text-amber-300',
      },
      {
        id: 'humidity',
        label: 'Humidity',
        value:
          current.relative_humidity_2m !== undefined
            ? `${Math.round(current.relative_humidity_2m)}%`
            : '--',
        note: 'Relative moisture',
        Icon: Droplets,
        accent: 'text-sky-300',
      },
      {
        id: 'wind',
        label: 'Wind',
        value:
          current.wind_speed_10m !== undefined
            ? `${Math.round(current.wind_speed_10m)} ${windSymbol}`
            : '--',
        note: '10m surface breeze',
        Icon: Wind,
        accent: 'text-teal-300',
      },
      {
        id: 'pressure',
        label: 'Pressure',
        value:
          current.surface_pressure !== undefined
            ? `${Math.round(current.surface_pressure)} hPa`
            : '--',
        note: 'Atmospheric pressure',
        Icon: Gauge,
        accent: 'text-indigo-300',
      },
    ];
  }, [current, tempSymbol, windSymbol]);

  const scrollToIndex = (index) => {
    if (!metrics.length) return;
    const wrapped = ((index % metrics.length) + metrics.length) % metrics.length;
    setActiveIndex(wrapped);

    const el = trackRef.current;
    if (el) {
      el.scrollTo({
        left: wrapped * el.clientWidth,
        behavior: 'smooth',
      });
    }
  };

  // Auto-rotate every 3 seconds unless paused by hover/interaction
  useEffect(() => {
    if (isPaused || metrics.length <= 1) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => {
        const next = (prev + 1) % metrics.length;
        const el = trackRef.current;
        if (el) {
          el.scrollTo({
            left: next * el.clientWidth,
            behavior: 'smooth',
          });
        }
        return next;
      });
    }, AUTO_ROTATE_MS);

    return () => clearInterval(timer);
  }, [isPaused, metrics.length]);

  // Keep active dot synced when user manually swipes/scrolls on x-axis
  const handleScroll = () => {
    const el = trackRef.current;
    if (!el || !el.clientWidth || !metrics.length) return;
    const next = Math.round(el.scrollLeft / el.clientWidth);
    if (next !== activeIndex && next >= 0 && next < metrics.length) {
      setActiveIndex(next);
    }
  };

  if (!current) return null;

  const { Icon: WeatherIcon, accent, label } = getWeatherMeta(current.weather_code);
  const temperature = Math.round(current.temperature_2m);

  return (
    <SurfaceCard className="p-5 sm:p-6">
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        {/* Left: City + Main Temperature + Unit Toggle */}
        <div className="flex items-start justify-between gap-4 md:justify-start md:gap-6">
          <div className="space-y-1">
            <p className="text-xs font-medium uppercase tracking-widest text-sky-400">
              {[city.name, city.country].filter(Boolean).join(', ')}
            </p>
            <div className="flex items-center gap-3">
              <WeatherIcon className={`h-11 w-11 ${accent}`} />
              <span className="text-5xl font-bold tracking-tight text-white sm:text-6xl">
                {temperature}
                {tempSymbol}
              </span>
            </div>
            <p className="text-sm text-slate-300">{label}</p>
          </div>

          <button
            type="button"
            onClick={onToggleUnit}
            className="shrink-0 rounded-xl border border-sky-400/30 bg-sky-500/10 px-3.5 py-2 text-xs font-semibold text-sky-200 transition duration-200 ease-in-out hover:border-sky-400/60 hover:bg-sky-500/20 cursor-pointer"
            title="Switch temperature unit"
          >
            Switch to {unit === 'celsius' ? '°F' : '°C'}
          </button>
        </div>

        {/* Right: Single Auto-Rotating + Manual X-Axis Metric Carousel */}
        <div
          className="w-full md:w-72"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          <div
            ref={trackRef}
            onScroll={handleScroll}
            className="flex w-full snap-x snap-mandatory overflow-x-auto scroll-smooth rounded-2xl border border-white/10 bg-white/5 [scrollbar-none] [&::-webkit-scrollbar]:hidden"
          >
            {metrics.map(({ id, label: metricLabel, value, note, Icon, accent: iconAccent }) => (
              <div
                key={id}
                className="flex w-full shrink-0 snap-center items-center justify-between px-4 py-3.5 transition-all duration-300 ease-in-out"
              >
                <div className="space-y-0.5">
                  <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                    {metricLabel}
                  </p>
                  <p className="text-2xl font-bold text-white">{value}</p>
                  <p className="text-xs text-slate-400">{note}</p>
                </div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-slate-900/70">
                  <Icon className={`h-5 w-5 ${iconAccent}`} />
                </div>
              </div>
            ))}
          </div>

          {/* Controls + Indicator Dots */}
          <div className="mt-2.5 flex items-center justify-between px-1">
            <div className="flex items-center gap-1.5">
              {metrics.map((m, idx) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => scrollToIndex(idx)}
                  aria-label={`Show ${m.label}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ease-in-out cursor-pointer ${
                    idx === activeIndex
                      ? 'w-5 bg-sky-400'
                      : 'w-1.5 bg-white/25 hover:bg-white/45'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => scrollToIndex(activeIndex - 1)}
                aria-label="Previous metric"
                className="rounded-lg border border-white/10 bg-white/5 p-1 text-slate-300 transition duration-200 ease-in-out hover:border-sky-400/40 hover:text-white cursor-pointer"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => scrollToIndex(activeIndex + 1)}
                aria-label="Next metric"
                className="rounded-lg border border-white/10 bg-white/5 p-1 text-slate-300 transition duration-200 ease-in-out hover:border-sky-400/40 hover:text-white cursor-pointer"
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </SurfaceCard>
  );
}