import { useEffect, useState } from 'react';

export default function SplashScreen({ onComplete, duration = 2200 }) {
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFading(true), duration - 400);
    const doneTimer = setTimeout(() => onComplete?.(), duration);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, [duration, onComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#061124] transition-opacity duration-400 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <img
        src="/skycast-splash.png"
        alt="SkyCast — Built by C-Tech Solutions"
        className="w-56 sm:w-64 h-auto rounded-2xl shadow-2xl shadow-sky-500/20 animate-pulse"
      />
      <div className="mt-6 h-1 w-40 overflow-hidden rounded-full bg-white/10">
        <div className="h-full w-full origin-left bg-linear-to-r from-sky-400 to-cyan-300 animate-[pulse_1.2s_ease-in-out_infinite]" />
      </div>
    </div>
  );
}