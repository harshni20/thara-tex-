interface BrandWordmarkProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizeClasses = {
  sm: 'text-base sm:text-lg tracking-[0.16em]',
  md: 'text-xl sm:text-2xl tracking-[0.18em]',
  lg: 'text-2xl sm:text-4xl tracking-[0.2em]',
};

const regClasses = {
  sm: 'text-[8px] -top-2 ml-0.5 h-3.5 w-3.5',
  md: 'text-[9px] -top-2.5 ml-1 h-4 w-4',
  lg: 'text-[11px] -top-3.5 ml-1.5 h-5 w-5',
};

const paddingClasses = {
  sm: 'px-2.5 py-1',
  md: 'px-3.5 py-1.5',
  lg: 'px-5 py-2.5',
};

export default function BrandWordmark({ size = 'sm', className = '' }: BrandWordmarkProps) {
  return (
    <span
      className={`inline-flex items-start border border-black/25 bg-white/55 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.9),inset_0_0_12px_rgba(255,255,255,0.4),0_4px_16px_rgba(0,0,0,0.08)] dark:border-white/40 dark:bg-white/[0.08] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.65),inset_1px_0_0_rgba(255,255,255,0.3),0_0_22px_rgba(255,255,255,0.14)] font-display font-black uppercase ${paddingClasses[size]} ${className}`}
    >
      <span className={`brand-wordmark-3d ${sizeClasses[size]}`}>THARA TEX</span>
      <span
        className={`relative inline-flex items-center justify-center rounded-full border border-white/25 bg-gradient-to-b from-zinc-700/80 via-zinc-950/90 to-black font-sans font-bold leading-none text-white/90 backdrop-blur-md shadow-[inset_0_1px_1px_rgba(255,255,255,0.35),0_2px_6px_rgba(0,0,0,0.65)] ${regClasses[size]}`}
        aria-label="Registered trademark"
      >
        R
      </span>
    </span>
  );
}
