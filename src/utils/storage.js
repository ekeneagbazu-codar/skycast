const RECENT_CITIES_KEY = 'skycast_recent';
const MAX_RECENT = 5;

function isValidCity(item) {
  if (!item || typeof item !== 'object') return false;

  const hasValidName =
    typeof item.name === 'string' &&
    item.name.trim().length > 0 &&
    item.name.length <= 80;

  const hasValidCoords =
    typeof item.latitude === 'number' &&
    Number.isFinite(item.latitude) &&
    item.latitude >= -90 &&
    item.latitude <= 90 &&
    typeof item.longitude === 'number' &&
    Number.isFinite(item.longitude) &&
    item.longitude >= -180 &&
    item.longitude <= 180;

  return hasValidName && hasValidCoords;
}

function sanitizeCity(item) {
  return {
    id: item.id ?? `${item.latitude}-${item.longitude}`,
    name: item.name.trim().slice(0, 80),
    country: typeof item.country === 'string' ? item.country.trim().slice(0, 60) : '',
    admin1: typeof item.admin1 === 'string' ? item.admin1.trim().slice(0, 60) : '',
    latitude: item.latitude,
    longitude: item.longitude,
  };
}

export function loadRecentCities() {
  try {
    const raw = localStorage.getItem(RECENT_CITIES_KEY);
    if (!raw) return [];

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    return parsed.filter(isValidCity).map(sanitizeCity).slice(0, MAX_RECENT);
  } catch {
    return [];
  }
}

export function saveRecentCities(cities) {
  try {
    if (!Array.isArray(cities)) return;
    const safeList = cities
      .filter(isValidCity)
      .map(sanitizeCity)
      .slice(0, MAX_RECENT);
    localStorage.setItem(RECENT_CITIES_KEY, JSON.stringify(safeList));
  } catch {
    // Ignore storage quota or private-browsing errors silently
  }
}