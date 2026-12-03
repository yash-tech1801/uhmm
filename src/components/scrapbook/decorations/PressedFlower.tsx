export interface PressedFlowerProps {
  variant?: "rose-sprig" | "cosmos" | "dried-leaf";
  rotation?: number;
  className?: string;
}

/**
 * Hand-crafted botanical SVG illustrations styled like delicate pressed flowers
 * tucked between scrapbook paper layers.
 */
export function PressedFlower({
  variant = "rose-sprig",
  rotation = 0,
  className = "",
}: PressedFlowerProps) {
  if (variant === "cosmos") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 120 140"
        fill="none"
        style={{ transform: `rotate(${rotation}deg)` }}
        className={`pointer-events-none select-none ${className}`}
      >
        {/* Stem */}
        <path
          d="M60 134 C58 104, 62 78, 60 52"
          stroke="#9B6B55"
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.72"
        />
        {/* Leaves */}
        <path
          d="M60 98 C46 92, 36 82, 32 72 C42 75, 52 84, 60 94"
          fill="#9BA38F"
          fillOpacity="0.45"
          stroke="#7A826E"
          strokeWidth="0.9"
          strokeOpacity="0.55"
        />
        <path
          d="M60 88 C74 82, 84 74, 88 64 C78 66, 68 75, 60 85"
          fill="#9BA38F"
          fillOpacity="0.4"
          stroke="#7A826E"
          strokeWidth="0.9"
          strokeOpacity="0.55"
        />
        {/* Pressed petals */}
        <g opacity="0.88">
          <ellipse
            cx="60"
            cy="30"
            rx="11"
            ry="20"
            fill="#EFCBD0"
            stroke="#C9828C"
            strokeWidth="0.9"
          />
          <ellipse
            cx="60"
            cy="30"
            rx="11"
            ry="20"
            transform="rotate(60 60 48)"
            fill="#F5DFE2"
            stroke="#C9828C"
            strokeWidth="0.9"
          />
          <ellipse
            cx="60"
            cy="30"
            rx="11"
            ry="20"
            transform="rotate(120 60 48)"
            fill="#EFCBD0"
            stroke="#C9828C"
            strokeWidth="0.9"
          />
          <ellipse
            cx="60"
            cy="30"
            rx="11"
            ry="20"
            transform="rotate(180 60 48)"
            fill="#F5DFE2"
            stroke="#C9828C"
            strokeWidth="0.9"
          />
          <ellipse
            cx="60"
            cy="30"
            rx="11"
            ry="20"
            transform="rotate(240 60 48)"
            fill="#EFCBD0"
            stroke="#C9828C"
            strokeWidth="0.9"
          />
          <ellipse
            cx="60"
            cy="30"
            rx="11"
            ry="20"
            transform="rotate(300 60 48)"
            fill="#F5DFE2"
            stroke="#C9828C"
            strokeWidth="0.9"
          />
        </g>
        <circle
          cx="60"
          cy="48"
          r="7.5"
          fill="#C69F68"
          fillOpacity="0.72"
          stroke="#9B6B55"
          strokeWidth="0.9"
        />
        <circle cx="58" cy="46.5" r="1.1" fill="#514039" opacity="0.45" />
        <circle cx="62" cy="48.5" r="1.1" fill="#514039" opacity="0.45" />
        <circle cx="59.5" cy="50.5" r="1" fill="#514039" opacity="0.45" />
      </svg>
    );
  }

  if (variant === "dried-leaf") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 110 150"
        fill="none"
        style={{ transform: `rotate(${rotation}deg)` }}
        className={`pointer-events-none select-none ${className}`}
      >
        <path
          d="M55 142 C53 105, 56 64, 54 18"
          stroke="#9B6B55"
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity="0.68"
        />
        {[
          { y: 112, dir: -1, scale: 0.92 },
          { y: 92, dir: 1, scale: 1 },
          { y: 74, dir: -1, scale: 0.9 },
          { y: 56, dir: 1, scale: 0.85 },
          { y: 38, dir: -1, scale: 0.72 },
        ].map((leaf, idx) => (
          <path
            key={idx}
            d={`M54 ${leaf.y} C${54 + leaf.dir * 18 * leaf.scale} ${leaf.y - 6}, ${54 + leaf.dir * 26 * leaf.scale} ${leaf.y - 18}, ${54 + leaf.dir * 24 * leaf.scale} ${leaf.y - 26} C${54 + leaf.dir * 12 * leaf.scale} ${leaf.y - 22}, ${54 + leaf.dir * 4 * leaf.scale} ${leaf.y - 11}, 54 ${leaf.y}`}
            fill={idx % 2 === 0 ? "#9BA38F" : "#C9828C"}
            fillOpacity={idx % 2 === 0 ? "0.35" : "0.28"}
            stroke="#9B6B55"
            strokeOpacity="0.45"
            strokeWidth="0.9"
          />
        ))}
        <path
          d="M54 22 C49 12, 50 5, 55 2 C60 5, 61 12, 54 22"
          fill="#EFCBD0"
          fillOpacity="0.65"
          stroke="#C9828C"
          strokeWidth="0.9"
        />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 130 160"
      fill="none"
      style={{ transform: `rotate(${rotation}deg)` }}
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Curved stem */}
      <path
        d="M66 152 C60 118, 68 88, 63 54"
        stroke="#9B6B55"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.72"
      />
      {/* Pressed leaves */}
      <path
        d="M63 114 C46 108, 35 96, 30 84 C43 85, 55 95, 63 108"
        fill="#9BA38F"
        fillOpacity="0.42"
        stroke="#6E7861"
        strokeOpacity="0.55"
        strokeWidth="0.9"
      />
      <path
        d="M64 96 C80 90, 92 78, 96 66 C83 68, 71 78, 64 91"
        fill="#9BA38F"
        fillOpacity="0.38"
        stroke="#6E7861"
        strokeOpacity="0.55"
        strokeWidth="0.9"
      />
      {/* Delicate dusty-rose blossom */}
      <path
        d="M63 54 C46 54, 38 38, 46 25 C52 30, 56 38, 63 45"
        fill="#EFCBD0"
        fillOpacity="0.86"
        stroke="#C9828C"
        strokeWidth="0.95"
      />
      <path
        d="M63 54 C80 54, 88 38, 80 25 C74 30, 70 38, 63 45"
        fill="#EFCBD0"
        fillOpacity="0.86"
        stroke="#C9828C"
        strokeWidth="0.95"
      />
      <path
        d="M49 36 C49 20, 57 12, 63 12 C69 12, 77 20, 77 36 C77 48, 70 53, 63 53 C56 53, 49 48, 49 36 Z"
        fill="#C9828C"
        fillOpacity="0.7"
        stroke="#AE6873"
        strokeWidth="0.95"
      />
      <path
        d="M55 36 C56 26, 60 21, 63 21 C66 21, 70 26, 71 36"
        stroke="#F7EBDD"
        strokeOpacity="0.65"
        strokeWidth="1"
        strokeLinecap="round"
      />
      {/* Tiny secondary bud */}
      <path
        d="M64 78 C72 68, 79 62, 85 52"
        stroke="#9B6B55"
        strokeWidth="1.15"
        strokeLinecap="round"
        opacity="0.65"
      />
      <path
        d="M84 53 C81 44, 86 38, 92 38 C94 45, 90 52, 84 53 Z"
        fill="#EFCBD0"
        fillOpacity="0.9"
        stroke="#C9828C"
        strokeWidth="0.85"
      />
    </svg>
  );
}
