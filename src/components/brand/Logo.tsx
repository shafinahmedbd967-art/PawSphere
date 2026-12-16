import { clsx } from 'clsx';

/** Paw print shapes on a 48×48 grid. Reused by the logo, favicon and decorations. */
export function PawGlyph({ className, fill = 'currentColor' }: { className?: string; fill?: string }) {
  return (
    <g fill={fill} className={className}>
      <path d="M24 23c-4.4 0-8.6 4.4-8.6 8.1 0 2.6 2 3.9 4.3 3.9 1.6 0 2.8-.8 4.3-.8s2.7.8 4.3.8c2.3 0 4.3-1.3 4.3-3.9 0-3.7-4.2-8.1-8.6-8.1z" />
      <ellipse cx="15.6" cy="21.5" rx="2.7" ry="3.5" transform="rotate(-22 15.6 21.5)" />
      <ellipse cx="20.6" cy="15.8" rx="2.8" ry="3.7" transform="rotate(-8 20.6 15.8)" />
      <ellipse cx="27.4" cy="15.8" rx="2.8" ry="3.7" transform="rotate(8 27.4 15.8)" />
      <ellipse cx="32.4" cy="21.5" rx="2.7" ry="3.5" transform="rotate(22 32.4 21.5)" />
    </g>
  );
}

/** The PawSphere mark: a paw resting inside a sphere, with a small orbit to suggest "sphere". */
export function LogoMark({ size = 36, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      className={className}
      role="img"
      aria-label="PawSphere logo"
    >
      <circle cx="24" cy="24" r="21" fill="#3F7D4E" />
      <path
        d="M6.5 30.5C11 38 19 41.5 27 40.6"
        fill="none"
        stroke="#F3BD5C"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <circle cx="31.5" cy="39.8" r="2.1" fill="#F3BD5C" />
      <g transform="translate(0 -1)">
        <PawGlyph fill="#FBF7EF" />
      </g>
    </svg>
  );
}

export default function Logo({ size = 36, showText = true, className }: {
  size?: number;
  showText?: boolean;
  className?: string;
}) {
  return (
    <span className={clsx('inline-flex items-center gap-2', className)}>
      <LogoMark size={size} className="transition-transform duration-500 group-hover:rotate-[-10deg]" />
      {showText && (
        <span className="font-display font-bold text-[1.35rem] leading-none tracking-tight">
          <span className="text-white">Paw</span>
          <span className="text-primary-500 dark:text-primary-300">Sphere</span>
        </span>
      )}
    </span>
  );
}
