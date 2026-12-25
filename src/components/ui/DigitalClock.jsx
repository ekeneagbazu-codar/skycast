import { useEffect, useState } from 'react';

export default function DigitalClock() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const timeString = now.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

  const dateString = now.toLocaleDateString([], {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div className="flex flex-col items-end rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 backdrop-blur-sm">
      <span className="font-mono text-sm font-semibold tracking-wider text-sky-300 tabular-nums sm:text-base">
        {timeString}
      </span>
      <span className="text-[11px] font-medium text-slate-400">
        {dateString}
      </span>
    </div>
  );
}