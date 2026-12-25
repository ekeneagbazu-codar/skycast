import {
  Sun,
  CloudSun,
  Cloud,
  CloudFog,
  CloudDrizzle,
  CloudRain,
  CloudSnow,
  CloudLightning,
} from 'lucide-react';

export const OPEN_METEO = {
  GEOCODING_URL: 'https://geocoding-api.open-meteo.com/v1/search',
  FORECAST_URL: 'https://api.open-meteo.com/v1/forecast',
  REQUEST_TIMEOUT_MS: 8000,
};

export const DEFAULT_CITY = {
  name: 'Lagos',
  country: 'Nigeria',
  admin1: 'Lagos',
  latitude: 6.5244,
  longitude: 3.3792,
};

export const WMO_WEATHER_MAP = {
  0: { label: 'Clear sky', Icon: Sun, accent: 'text-amber-300' },
  1: { label: 'Mainly clear', Icon: CloudSun, accent: 'text-amber-200' },
  2: { label: 'Partly cloudy', Icon: CloudSun, accent: 'text-sky-200' },
  3: { label: 'Overcast', Icon: Cloud, accent: 'text-slate-300' },
  45: { label: 'Foggy', Icon: CloudFog, accent: 'text-slate-400' },
  48: { label: 'Depositing rime fog', Icon: CloudFog, accent: 'text-slate-400' },
  51: { label: 'Light drizzle', Icon: CloudDrizzle, accent: 'text-sky-300' },
  53: { label: 'Moderate drizzle', Icon: CloudDrizzle, accent: 'text-sky-400' },
  55: { label: 'Dense drizzle', Icon: CloudDrizzle, accent: 'text-blue-400' },
  61: { label: 'Slight rain', Icon: CloudRain, accent: 'text-sky-400' },
  63: { label: 'Moderate rain', Icon: CloudRain, accent: 'text-blue-400' },
  65: { label: 'Heavy rain', Icon: CloudRain, accent: 'text-blue-500' },
  71: { label: 'Slight snow', Icon: CloudSnow, accent: 'text-cyan-100' },
  73: { label: 'Moderate snow', Icon: CloudSnow, accent: 'text-cyan-200' },
  75: { label: 'Heavy snow', Icon: CloudSnow, accent: 'text-white' },
  80: { label: 'Rain showers', Icon: CloudRain, accent: 'text-sky-400' },
  81: { label: 'Moderate showers', Icon: CloudRain, accent: 'text-blue-400' },
  82: { label: 'Violent showers', Icon: CloudRain, accent: 'text-blue-500' },
  95: { label: 'Thunderstorm', Icon: CloudLightning, accent: 'text-yellow-300' },
  96: { label: 'Thunderstorm with hail', Icon: CloudLightning, accent: 'text-yellow-400' },
  99: { label: 'Severe thunderstorm', Icon: CloudLightning, accent: 'text-amber-400' },
};

export function getWeatherMeta(code) {
  return (
    WMO_WEATHER_MAP[code] || {
      label: 'Variable conditions',
      Icon: CloudSun,
      accent: 'text-sky-300',
    }
  );
}