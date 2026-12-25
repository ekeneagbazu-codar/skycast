import { useState } from 'react';
import { Clock, CalendarDays } from 'lucide-react';
import SurfaceCard from '../ui/SurfaceCard';
import Button from '../ui/Button';
import HourlyList from './HourlyList';
import DailyList from './DailyList';

export default function ForecastTabs({ weather, unit }) {
  const [activeTab, setActiveTab] = useState('hourly');

  if (!weather?.hourly || !weather?.daily) return null;

  const tabs = [
    { id: 'hourly', label: '24-Hour', Icon: Clock },
    { id: 'daily', label: '7-Day', Icon: CalendarDays },
  ];

  return (
    <SurfaceCard className="p-5 sm:p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-white">Forecast</h2>
        <div className="flex gap-2">
          {tabs.map(({ id, label, Icon }) => (
            <Button
              key={id}
              variant={activeTab === id ? 'primary' : 'ghost'}
              onClick={() => setActiveTab(id)}
              className="px-3 py-1.5 text-xs"
            >
              <Icon className="h-3.5 w-3.5" />
              {label}
            </Button>
          ))}
        </div>
      </div>

      {activeTab === 'hourly' ? (
        <HourlyList hourly={weather.hourly} unit={unit} />
      ) : (
        <DailyList daily={weather.daily} unit={unit} />
      )}
    </SurfaceCard>
  );
}