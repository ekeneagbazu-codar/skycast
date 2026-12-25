export default function SurfaceCard({ children, className = '' }) {
  return (
    <div
      className={`rounded-2xl border border-white/10 bg-slate-900/60 backdrop-blur-md shadow-xl ${className}`}
    >
      {children}
    </div>
  );
}