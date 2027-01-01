const Logo = ({ className = "w-10 h-10" }) => (
  <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" className={`logo-draw ${className}`} aria-hidden="true">
    <circle cx="32" cy="32" r="28" pathLength="1" /><path d="M32 4C18 18 14 40 12 52M32 4C46 18 50 40 52 52" pathLength="1" /><path d="M8 40Q32 30 56 40" stroke="#C9A66B" pathLength="1" />
  </svg>
);

export default Logo;
