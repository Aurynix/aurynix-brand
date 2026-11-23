// components/Logo.tsx — the Aurynix logo exactly as the aurynix.dev header draws it:
// the mark, then "Aurynix" in Inter ExtraBold, tracking-tight, text-ink (follows light/dark).
type Props = { size?: number; withWordmark?: boolean; className?: string };

const A = "M16 7 L26 25 H6 Z M16 13.6 L18.4 19.4 H13.6 Z M12.4 22.9 H19.6 L21.2 25 H10.8 Z";

export function AurynixMark({ size = 34, className }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} className={className} aria-hidden="true">
      <defs>
        <linearGradient id="aurynix-mark" x1="0" y1="0" x2="0.5" y2="1">
          <stop offset="0" stopColor="#8f80ff" />
          <stop offset="1" stopColor="#5f4fd6" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="8" fill="url(#aurynix-mark)" />
      <path fill="#fff" fillRule="evenodd" d={A} />
    </svg>
  );
}

export function Logo({ size = 34, withWordmark = true, className }: Props) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 font-extrabold tracking-tight text-ink ${className ?? ""}`}
      style={{ fontSize: size * 0.59 }}
    >
      <AurynixMark size={size} />
      {withWordmark ? "Aurynix" : <span className="sr-only">Aurynix</span>}
    </span>
  );
}
