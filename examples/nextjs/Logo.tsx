// components/Logo.tsx — the Aurynix logo the way the aurynix.dev header and footer draw it.
// Copy the four small lockups from logo/ into public/brand/ first.
//
// Small-size files (heavier stitches) are for 24–60 px; above that use the regular
// lockup-light/-dark files. Both colour versions are in the page and CSS shows the one
// matching <html data-theme>, so the right logo is there on first paint.
import Image from "next/image";

const files = {
  en: { light: "lockup-small-light", dark: "lockup-small-dark", w: 512.818, h: 150 },
  ar: { light: "lockup-ar-small-light", dark: "lockup-ar-small-dark", w: 469.56, h: 150 },
} as const;

type Props = {
  /** "ar" shows the Arabic lockup (أورينكس). */
  variant?: keyof typeof files;
  /** Rendered height in px (24–60 for these files); width follows the logo's proportions. */
  height?: number;
  priority?: boolean;
  className?: string;
};

export function Logo({ variant = "en", height = 42, priority, className = "" }: Props) {
  const f = files[variant];
  const width = Math.round((f.w / f.h) * height);
  return (
    <span className={`inline-flex shrink-0 ${className}`}>
      <Image src={`/brand/${f.light}.svg`} alt="Aurynix" width={width} height={height} priority={priority} className="dark:hidden" />
      <Image src={`/brand/${f.dark}.svg`} alt="Aurynix" width={width} height={height} priority={priority} className="hidden dark:block" />
    </span>
  );
}
