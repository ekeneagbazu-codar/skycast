import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { Layers, Play, Pause, MapPin, Radio } from 'lucide-react';
import SurfaceCard from '../ui/SurfaceCard';

const RADAR_API = 'https://api.rainviewer.com/public/weather-maps.json';
const RADAR_MAX_NATIVE_ZOOM = 6;

export default function CityMapCard({ city, weather, unit }) {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markerRef = useRef(null);
  const radarLayersRef = useRef([]);

  const [frames, setFrames] = useState([]);
  const [host, setHost] = useState('https://tilecache.rainviewer.com');
  const [frameIndex, setFrameIndex] = useState(0);
  const [radarEnabled, setRadarEnabled] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [radarStatus, setRadarStatus] = useState('Loading radar...');

  const tempSymbol = unit === 'fahrenheit' ? '°F' : '°C';
  const currentTemp =
    weather?.current?.temperature_2m !== undefined
      ? Math.round(weather.current.temperature_2m)
      : null;

  // Initialize Leaflet map once
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [city.latitude, city.longitude],
      zoom: 7,
      minZoom: 2,
      maxZoom: 16,
      zoomControl: true,
      scrollWheelZoom: false,
    });

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(map);

    const marker = L.circleMarker([city.latitude, city.longitude], {
      radius: 9,
      color: '#38bdf8',
      weight: 3,
      fillColor: '#0ea5e9',
      fillOpacity: 0.85,
    }).addTo(map);

    markerRef.current = marker;
    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
      markerRef.current = null;
      radarLayersRef.current = [];
    };
  }, []);

  // Re-center map & update marker whenever city or temperature changes
  useEffect(() => {
    const map = mapInstanceRef.current;
    const marker = markerRef.current;
    if (!map || !marker) return;

    const targetZoom = Math.min(map.getZoom() || 7, 8);
    map.flyTo([city.latitude, city.longitude], targetZoom, { duration: 1.1 });
    marker.setLatLng([city.latitude, city.longitude]);

    const label =
      currentTemp !== null
        ? `<strong>${city.name}</strong><br/>${currentTemp}${tempSymbol}`
        : `<strong>${city.name}</strong>`;
    marker.bindPopup(label);
  }, [city, currentTemp, tempSymbol]);

  // Fetch latest radar frames
  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    async function loadRadarFrames() {
      try {
        const res = await fetch(RADAR_API, { signal: controller.signal });
        if (!res.ok) throw new Error('Radar feed unavailable');
        const data = await res.json();

        const pastFrames = data?.radar?.past ?? [];
        const nowcastFrames = data?.radar?.nowcast ?? [];
        const combined = [...pastFrames, ...nowcastFrames];

        if (!active) return;

        if (combined.length === 0) {
          setFrames([]);
          setRadarStatus('Radar offline (map active)');
          return;
        }

        setHost(data.host || 'https://tilecache.rainviewer.com');
        setFrames(combined);
        setFrameIndex(combined.length - 1);
        setRadarStatus('Live radar');
      } catch (err) {
        if (err.name === 'AbortError' || !active) return;
        setFrames([]);
        setRadarStatus('Radar unavailable (map active)');
      }
    }

    loadRadarFrames();
    return () => {
      active = false;
      controller.abort();
    };
  }, []);

  // Sync Leaflet radar tile layers with toggle + frameIndex
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    radarLayersRef.current.forEach((layer) => map.removeLayer(layer));
    radarLayersRef.current = [];

    if (!radarEnabled || frames.length === 0) return;

    const currentFrame = frames[frameIndex] ?? frames[frames.length - 1];
    if (!currentFrame?.path) return;

    const radarLayer = L.tileLayer(
      `${host}${currentFrame.path}/256/{z}/{x}/{y}/2/1_1.png`,
      {
        opacity: 0.65,
        zIndex: 350,
        maxNativeZoom: RADAR_MAX_NATIVE_ZOOM,
        maxZoom: 16,
      }
    );

    radarLayer.addTo(map);
    radarLayersRef.current = [radarLayer];
  }, [radarEnabled, frames, frameIndex, host]);

  // Animate radar timeline when playing
  useEffect(() => {
    if (!isPlaying || !radarEnabled || frames.length <= 1) return;

    const interval = setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % frames.length);
    }, 700);

    return () => clearInterval(interval);
  }, [isPlaying, radarEnabled, frames.length]);

  const activeTimestamp = frames[frameIndex]?.time
    ? new Date(frames[frameIndex].time * 1000).toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      })
    : null;

  return (
    <SurfaceCard className="overflow-hidden p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <MapPin className="h-4 w-4 text-sky-400" />
          <h2 className="text-base font-semibold text-white">
            Live Map &amp; Radar — {city.name}
          </h2>
          <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] text-slate-300">
            <Radio className="h-3 w-3 text-sky-400" />
            {activeTimestamp ? `${radarStatus} • ${activeTimestamp}` : radarStatus}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setRadarEnabled((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
              radarEnabled
                ? 'border-sky-400/50 bg-sky-500/20 text-sky-200'
                : 'border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            <span>{radarEnabled ? 'Radar On' : 'Radar Off'}</span>
          </button>

          {frames.length > 1 && radarEnabled && (
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:bg-white/10 cursor-pointer"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" />
                  <span>Play</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>

      <div
        ref={mapContainerRef}
        className="skycast-dark-tiles h-72 w-full overflow-hidden rounded-xl border border-white/10 sm:h-80"
      />
    </SurfaceCard>
  );
}