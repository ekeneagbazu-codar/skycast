import { useState } from 'react';
import { Search, MapPin, Loader2, Trash2 } from 'lucide-react';
import Button from '../ui/Button';

export default function SearchBar({
  onSearch,
  onSelectCity,
  onClearRecent,
  results = [],
  recentCities = [],
  isSearching = false,
}) {
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim().length >= 2) {
      onSearch(query);
    }
  };

  const handlePick = (city) => {
    setQuery('');
    onSelectCity(city);
  };

  return (
    <div className="w-full space-y-3">
      <form onSubmit={handleSubmit} className="relative flex gap-2">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search any city (e.g. Lagos, London, Tokyo)..."
            maxLength={80}
            className="w-full rounded-xl border border-white/15 bg-slate-900/70 py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-400 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20"
          />
        </div>
        <Button type="submit" disabled={isSearching || query.trim().length < 2}>
          {isSearching ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Search'}
        </Button>
      </form>

      {results.length > 0 && (
        <div className="rounded-xl border border-white/10 bg-slate-900/95 p-1.5 shadow-2xl backdrop-blur-md">
          {results.map((city) => (
            <button
              key={city.id}
              type="button"
              onClick={() => handlePick(city)}
              className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm text-slate-200 transition hover:bg-white/10 cursor-pointer"
            >
              <MapPin className="h-4 w-4 shrink-0 text-sky-400" />
              <span className="font-medium">{city.name}</span>
              <span className="text-xs text-slate-400">
                {[city.admin1, city.country].filter(Boolean).join(', ')}
              </span>
            </button>
          ))}
        </div>
      )}

      {recentCities.length > 0 && (
        <div className="flex items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-slate-400">Recent:</span>
            {recentCities.map((city) => (
              <button
                key={`${city.latitude}-${city.longitude}`}
                type="button"
                onClick={() => handlePick(city)}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300 transition duration-200 ease-in-out hover:border-sky-400/50 hover:bg-sky-500/10 hover:text-white cursor-pointer"
              >
                {city.name}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onClearRecent}
            className="inline-flex shrink-0 items-center gap-1 rounded-lg px-2 py-1 text-xs text-slate-400 transition duration-200 ease-in-out hover:bg-red-500/10 hover:text-red-300 cursor-pointer"
            title="Clear recent searches"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Clear</span>
          </button>
        </div>
      )}
    </div>
  );
}