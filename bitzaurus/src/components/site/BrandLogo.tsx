import { cn } from "../../lib/utils";

type BrandLogoProps = {
  className?: string;
  /** Height overrides; defaults to header size */
  imgClassName?: string;
  /** Force white wordmark (e.g. on dark nav bar) */
  onDark?: boolean;
};

/** Wordmark from /logo-white.png — mist in dark mode, charcoal in light (never pure B/W). */
export function BrandLogo({ className, imgClassName, onDark }: BrandLogoProps) {
  return (
    <span className={cn("inline-flex items-center", className)}>
      <img
        src="/logo-white.png"
        alt="Bitzaurus"
        className={cn(
          "h-3 w-auto md:h-3.5",
          onDark
            ? "brightness-100 opacity-90"
            : "brightness-0 opacity-[0.72] dark:brightness-100 dark:opacity-90",
          imgClassName,
        )}
      />
    </span>
  );
}
