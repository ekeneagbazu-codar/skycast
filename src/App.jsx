import { useEffect, useState, lazy, Suspense } from 'react';
import { Loader2, AlertCircle } from 'lucide-react';
import SplashScreen from './components/ui/SplashScreen';
import DigitalClock from './components/ui/DigitalClock';
import SearchBar from './components/weather/SearchBar';
import CurrentWeatherHero from './components/weather/CurrentWeatherHero';
import { DEFAULT_CITY } from './config/weatherConfig';
import { searchCities, fetchWeather } from './services/openMeteoService';
import { loadRecentCities, saveRecentCities } from './utils/storage';

const ForecastTabs = lazy(() => import('./components/weather/ForecastTabs'));
const CityMapCard = lazy(() => import('./components/weather/CityMapCard'));

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [city, setCity] = useState(DEFAULT_CITY);
  const [unit, setUnit] = useState('celsius');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [recentCities, setRecentCities] = useState(() => loadRecentCities());

  const currentYear = new Date().getFullYear();

  useEffect(() => {
    let active = true;

    async function loadWeather() {
      setLoading(true);
      setError('');
      try {
        const data = await fetchWeather(city.latitude, city.longitude, unit);
        if (active) setWeather(data);
      } catch (err) {
        if (active) setError(err.message || 'Unable to load weather data.');
      } finally {
        if (active) setLoading(false);
      }
    }

    loadWeather();
    return () => {
      active = false;
    };
  }, [city, unit]);

  const handleSearch = async (query) => {
    setIsSearching(true);
    setError('');
    try {
      const results = await searchCities(query);
      setSearchResults(results);
      if (results.length === 0) {
        setError(`No cities found for "${query}".`);
      }
    } catch (err) {
      setError(err.message || 'Search failed. Try again.');
    } finally {
      setIsSearching(false);
    }
  };

  const handleSelectCity = (selected) => {
    setCity(selected);
    setSearchResults([]);
    setRecentCities((prev) => {
      const next = [
        selected,
        ...prev.filter(
          (c) =>
            !(
              c.latitude === selected.latitude &&
              c.longitude === selected.longitude
            )
        ),
      ].slice(0, 5);
      saveRecentCities(next);
      return next;
    });
  };

  const handleClearRecent = () => {
    setRecentCities([]);
    saveRecentCities([]);
  };

  if (showSplash) {
    return <SplashScreen onComplete={() => setShowSplash(false)} />;
  }

  return (
    <div className="min-h-screen bg-linear-to-b from-[#061124] via-slate-950 to-slate-900 text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-5xl flex-col gap-6 px-4 pb-6 sm:px-6">
        {/* Pinned Header + Search Bar */}
        <div className="sticky top-0 z-40 -mx-4 flex flex-col gap-4 border-b border-white/10 bg-[#061124]/85 px-4 py-4 backdrop-blur-md sm:-mx-6 sm:px-6">
          <header className="flex items-center justify-between">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                window.location.reload();
              }}
              aria-label="Refresh SkyCast"
              className="inline-block rounded-xl transition-transform duration-300 ease-in-out hover:scale-105"
            >
              <img
                src="/skycast-logo.png"
                alt="SkyCast"
                className="h-20 w-26 rounded-xl object-cover ring-1 ring-sky-400/30 shadow-lg shadow-sky-500/15"
              />
            </a>

            <DigitalClock />
          </header>

          <SearchBar
            onSearch={handleSearch}
            onSelectCity={handleSelectCity}
            onClearRecent={handleClearRecent}
            results={searchResults}
            recentCities={recentCities}
            isSearching={isSearching}
          />
        </div>

        {error && (
          <div className="flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {loading ? (
          <div className="flex items-center justify-center py-20 text-sky-400">
            <Loader2 className="h-8 w-8 animate-spin" />
          </div>
        ) : (
          <div className="space-y-6">
            <CurrentWeatherHero
              city={city}
              weather={weather}
              unit={unit}
              onToggleUnit={() =>
                setUnit((u) => (u === 'celsius' ? 'fahrenheit' : 'celsius'))
              }
            />

            <Suspense
              fallback={
                <div className="h-44 animate-pulse rounded-2xl border border-white/10 bg-slate-900/60" />
              }
            >
              <ForecastTabs weather={weather} unit={unit} />
              <CityMapCard city={city} weather={weather} unit={unit} />
            </Suspense>
          </div>
        )}

        <footer className="mt-auto border-t border-white/10 pt-5 text-center text-xs text-slate-400">
          <div className="flex flex-col items-center gap-1.5">
            <p className="font-medium text-slate-300">
              &copy; {currentYear} SkyCast. All rights reserved.
            </p>
            <p className="text-slate-500">
              Built by C-Tech Solutions &bull; Weather data by{' '}
              <a
                href="https://open-meteo.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sky-400 hover:underline"
              >
                Open-Meteo
              </a>{' '}
              (CC BY 4.0)
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}