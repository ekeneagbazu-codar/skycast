import { Droplets, Wind, Gauge, Thermometer, MapPin } from 'lucide-react';
import SurfaceCard from '../ui/SurfaceCard';
import Button from '../ui/Button';
import { getWeatherMeta } from '../../config/weatherConfig';

export default function CurrentWeatherHero({ city, weather, unit, onToggleUnit }) {
  if (!weather?.current) return null;

  const { current } = weather;
  const { label, Icon, accent } = getWeatherMeta(current.weather_code);
  const tempSymbol = unit === 'fahrenheit' ? '°F' : '°C';
  const windSymbol = unit === 'fahrenheit' ? 'mph' : 'km/h';

  const metrics = [
    {
      label: 'Feels like',
      value: `${Math.round(current.apparent_temperature)}${tempSymbol}`,
      Icon: Thermometer,
    },
    {
      label: 'Humidity',
      value: `${current.relative_humidity_2m}%`,
      Icon: Droplets,
    },
    {
      label: 'Wind',
      value: `${Math.round(current.wind_speed_10m)} ${windSymbol}`,
      Icon: Wind,
    },
    {
      label: 'Pressure',
      value: `${Math.round(current.surface_pressure)} hPa`,
      Icon: Gauge,
    },
  ];

  return (
    <SurfaceCard className="p-6 sm:p-8">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-1.5 text-sm text-sky-300">
            <MapPin className="h-4 w-4" />
            <span>
              {city.name}
              {city.country ? `, ${city.country}` : ''}
            </span>
          </div>

          <div className="mt-3 flex items-center gap-4">
            <Icon className={`h-14 w-14 sm:h-16 sm:w-16 ${accent}`} />
            <div>
              <div className="text-5xl font-bold tracking-tight text-white sm:text-6xl">
                {Math.round(current.temperature_2m)}
                <span className="text-3xl text-sky-400">{tempSymbol}</span>
              </div>
              <p className="mt-1 text-sm text-slate-300">{label}</p>
            </div>
          </div>
        </div>

        <Button variant="secondary" onClick={onToggleUnit} className="self-start sm:self-center">
          Switch to {unit === 'celsius' ? '°F' : '°C'}
        </Button>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {metrics.map(({ label: mLabel, value, Icon: MetricIcon }) => (
          <div
            key={mLabel}
            className="rounded-xl border border-white/10 bg-white/5 p-3.5"
          >
            <div className="flex items-center gap-1.5 text-xs text-slate-400">
              <MetricIcon className="h-3.5 w-3.5 text-sky-400" />
              <span>{mLabel}</span>
            </div>
            <p className="mt-1.5 text-lg font-semibold text-white">{value}</p>
          </div>
        ))}
      </div>
    </SurfaceCard>
  );
}