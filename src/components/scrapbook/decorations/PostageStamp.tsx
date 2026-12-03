import { Heart } from "lucide-react";

export interface PostageStampProps {
  label?: string;
  sublabel?: string;
  rotation?: number;
  className?: string;
}

/**
 * Vintage perforated keepsake stamp with postmark accent.
 */
export function PostageStamp({
  label = "KEEPSAKE",
  sublabel = "VOL. I",
  rotation = 6,
  className = "",
}: PostageStampProps) {
  return (
    <div
      aria-hidden="true"
      style={{ transform: `rotate(${rotation}deg)` }}
      className={`pointer-events-none relative inline-flex flex-col items-center justify-center rounded-sm border-2 border-dotted border-brown/45 bg-cream-light px-2.5 py-2 text-center paper-elevation ${className}`}
    >
      <div className="flex flex-col items-center border border-rose/45 bg-blush/35 px-2 py-1">
        <Heart className="h-3 w-3 fill-rose text-rose-deep" />
        <span className="mt-0.5 font-body text-[8px] font-semibold tracking-[0.18em] text-brown-deep">
          {label}
        </span>
        <span className="font-handwriting text-xs leading-none text-rose-deep">
          {sublabel}
        </span>
      </div>
    </div>
  );
}
