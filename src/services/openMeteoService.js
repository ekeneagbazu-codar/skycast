import { OPEN_METEO } from '../config/weatherConfig';

async function fetchWithTimeout(url) {
  const controller = new AbortController();
  const timeoutId = setTimeout(
    () => controller.abort(),
    OPEN_METEO.REQUEST_TIMEOUT_MS
  );

  try {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) {
      throw new Error(`Request failed (${response.status})`);
    }
    return await response.json();
  } catch (err) {
    if (err.name === 'AbortError') {
      throw new Error('Request timed out. Please check your connection.', { cause: err });
    }
    throw err;
  } finally {
    clearTimeout(timeoutId);
  }
}

export async function searchCities(query) {
  const cleanQuery = query.trim().slice(0, 80);
  if (cleanQuery.length < 2) return [];

  const params = new URLSearchParams({
    name: cleanQuery,
    count: '5',
    language: 'en',
    format: 'json',
  });

  const data = await fetchWithTimeout(`${OPEN_METEO.GEOCODING_URL}?${params}`);
  return data.results || [];
}

export async function fetchWeather(latitude, longitude, unit = 'celsius') {
  const tempUnit = unit === 'fahrenheit' ? 'fahrenheit' : 'celsius';
  const windUnit = unit === 'fahrenheit' ? 'mph' : 'kmh';

  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current: [
      'temperature_2m',
      'relative_humidity_2m',
      'apparent_temperature',
      'weather_code',
      'wind_speed_10m',
      'surface_pressure',
    ].join(','),
    hourly: 'temperature_2m,weather_code,precipitation_probability',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max',
    temperature_unit: tempUnit,
    wind_speed_unit: windUnit,
    timezone: 'auto',
  });

  return await fetchWithTimeout(`${OPEN_METEO.FORECAST_URL}?${params}`);
}