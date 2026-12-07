import React from "react";

interface BrandLogoProps {
  variant?: "light" | "dark";
  showTagline?: boolean;
  className?: string;
}

export function BrandLogo({
  variant = "light",
  showTagline = false,
  className = "",
}: BrandLogoProps) {
  const isDarkSurface = variant === "dark";
  const gradientId = React.useId();

  return (
    <div className={`inline-flex items-center gap-3.5 select-none ${className}`}>
      {/* Custom Architectural Crest Emblem */}
      <svg
        width="40"
        height="40"
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1.5"
          y="1.5"
          width="41"
          height="41"
          rx="2"
          fill={isDarkSurface ? "#0B1D36" : "#071324"}
          stroke="#C5A059"
          strokeWidth="1.5"
        />
        <rect
          x="5.5"
          y="5.5"
          width="33"
          height="33"
          rx="1"
          stroke="#C5A059"
          strokeOpacity="0.35"
          strokeWidth="0.85"
        />
        {/* Stylized Geometric 'E' Pillars representing Multi-Divisional Strength */}
        <path
          d="M14 13H30V16H17.5V20.5H27.5V23.5H17.5V28H30V31H14V13Z"
          fill={`url(#${gradientId})`}
        />
        <defs>
          <linearGradient
            id={gradientId}
            x1="14"
            y1="13"
            x2="30"
            y2="31"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#DFC286" />
            <stop offset="0.5" stopColor="#C5A059" />
            <stop offset="1" stopColor="#DFC286" />
          </linearGradient>
        </defs>
      </svg>

      <div className="flex flex-col">
        <span
          className={`font-serif text-xl sm:text-2xl font-bold tracking-[0.14em] uppercase leading-none ${
            isDarkSurface ? "text-white" : "text-navy-950"
          }`}
        >
          Eliette
        </span>
        <span
          className={`text-[10px] font-semibold tracking-[0.24em] uppercase mt-1 ${
            isDarkSurface ? "text-gold-400" : "text-gold-600"
          }`}
        >
          Company Limited
        </span>
        {showTagline && (
          <span
            className={`text-[11px] mt-1 tracking-wide ${
              isDarkSurface ? "text-ivory-200/80" : "text-slate-600"
            }`}
          >
            Quality, Comfort, Integrity Every Time.
          </span>
        )}
      </div>
    </div>
  );
}
