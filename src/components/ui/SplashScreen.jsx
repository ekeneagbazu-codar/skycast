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
      <div className="relative flex items-center justify-center">
        {/* Soft loading glow behind the logo */}
        <div
          aria-hidden="true"
          className="absolute h-60 w-60 sm:h-72 sm:w-72 rounded-full bg-sky-400/25 blur-3xl animate-pulse"
        />

        <img
          src="/skycast-splash.png"
          alt="SkyCast — Built by C-Tech Solutions"
          className="relative z-10 w-56 sm:w-64 h-auto rounded-2xl shadow-2xl shadow-sky-500/25 ring-1 ring-sky-300/25 animate-pulse"
        />
      </div>
    </div>
  );
}