export interface SpiralBindingProps {
  coilCount?: number;
  variant?: "cover" | "inside";
  className?: string;
}

/**
 * Restrained antique-bronze & warm-brown spiral wire binding along the left spine.
 * Shares geometry between the closed cover and inside preview so the book stays unified.
 */
export function SpiralBinding({
  coilCount = 9,
  variant = "cover",
  className = "",
}: SpiralBindingProps) {
  const spineBg =
    variant === "cover"
      ? "bg-blush/65 shadow-[inset_-4px_0_10px_rgba(81,64,57,0.08)]"
      : "bg-cream-aged shadow-[inset_-10px_0_16px_rgba(81,64,57,0.11)]";

  return (
    <aside
      aria-hidden="true"
      className={`relative z-10 flex w-7 sm:w-9 shrink-0 flex-col items-center justify-between border-r border-brown/25 py-6 ${spineBg} ${className}`}
    >
      {/* Subtle bookmark ribbon peeking at top */}
      <span className="absolute top-0 right-1.5 h-5 w-1.5 rounded-b-sm bg-rose/75 shadow-xs" />

      {Array.from({ length: coilCount }).map((_, index) => (
        <div
          key={`spiral-coil-${index}`}
          className="relative flex w-full items-center justify-end pr-1.5 sm:pr-2"
        >
          {/* Punched binding eyelet */}
          <span className="h-2.5 w-2.5 rounded-full border border-brown/45 bg-cream-aged shadow-[inset_0_1px_2px_rgba(81,64,57,0.32)]" />

          {/* Curved metallic-bronze wire coil */}
          <svg
            viewBox="0 0 28 14"
            fill="none"
            className="pointer-events-none absolute left-0 h-3.5 w-6 sm:w-7 drop-shadow-[0_1px_1px_rgba(81,64,57,0.22)]"
          >
            <path
              d="M2 8.5 C6 2.5, 18 2.5, 22.5 7.2"
              stroke="#7A513E"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M3.5 7.4 C7.5 3.2, 17 3.2, 21.5 6.8"
              stroke="#C69F68"
              strokeOpacity="0.65"
              strokeWidth="0.9"
              strokeLinecap="round"
            />
          </svg>
        </div>
      ))}
    </aside>
  );
}
