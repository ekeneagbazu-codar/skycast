const VARIANTS = {
  primary: 'bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold',
  secondary: 'bg-white/10 hover:bg-white/20 text-white border border-white/15',
  ghost: 'hover:bg-white/10 text-slate-300 hover:text-white',
};

export default function Button({
  children,
  variant = 'primary',
  className = '',
  type = 'button',
  ...props
}) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${VARIANTS[variant] || VARIANTS.primary} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}