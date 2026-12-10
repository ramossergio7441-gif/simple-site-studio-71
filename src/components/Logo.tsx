import { Link } from "@tanstack/react-router";

export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <circle cx="24" cy="24" r="22" fill="none" stroke="currentColor" strokeOpacity="0.35" strokeWidth="2" />
      <circle cx="24" cy="24" r="14" fill="none" stroke="currentColor" strokeOpacity="0.35" strokeWidth="2" />
      <g className="animate-radar">
        <path d="M24 24 L24 2 A22 22 0 0 1 43 13 Z" className="fill-primary" fillOpacity="0.85" />
      </g>
      <circle cx="24" cy="24" r="4" className="fill-primary" />
      <path d="M8 30 h32" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-3 text-foreground" aria-label="Radar Automotivo — início">
      <LogoMark />
      <span className="leading-none">
        <span className="block font-display text-xl tracking-wide">RADAR</span>
        <span className="block text-[0.65rem] font-semibold tracking-[0.35em] text-primary">AUTOMOTIVO</span>
      </span>
    </Link>
  );
}
