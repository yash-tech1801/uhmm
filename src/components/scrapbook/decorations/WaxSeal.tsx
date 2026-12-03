export interface WaxSealProps {
  initial?: string;
  className?: string;
}

/**
 * Vintage dusty-rose wax seal with embossed monogram for bookbinding accents.
 */
export function WaxSeal({ initial = "V", className = "" }: WaxSealProps) {
  return (
    <div
      aria-hidden="true"
      className={`relative inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-rose-deep text-cream-light shadow-[0_4px_10px_rgba(81,64,57,0.24),inset_0_2px_3px_rgba(255,255,255,0.25),inset_0_-3px_5px_rgba(81,64,57,0.28)] ${className}`}
    >
      <span className="absolute inset-1 rounded-full border border-cream-light/35" />
      <span className="font-display italic text-lg font-semibold tracking-tight drop-shadow-[0_1px_1px_rgba(81,64,57,0.3)]">
        {initial}
      </span>
    </div>
  );
}
