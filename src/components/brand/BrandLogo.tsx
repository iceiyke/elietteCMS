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
  const rawId = React.useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const goldGradId = `sovereign-gold-${rawId}`;
  const goldBrightId = `sovereign-bright-${rawId}`;

  return (
    <div
      className={`inline-flex items-center gap-3 sm:gap-3.5 select-none ${className}`}
    >
      {/* Option 1: The Sovereign Shield & Keystone Crest */}
      <svg
        width="46"
        height="46"
        viewBox="0 0 56 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient
            id={goldGradId}
            x1="6"
            y1="4"
            x2="50"
            y2="52"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#F2D99D" />
            <stop offset="35%" stopColor="#C5A059" />
            <stop offset="70%" stopColor="#9A7432" />
            <stop offset="100%" stopColor="#E6C885" />
          </linearGradient>
          <linearGradient
            id={goldBrightId}
            x1="10"
            y1="8"
            x2="46"
            y2="48"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#FFF0C7" />
            <stop offset="50%" stopColor="#D4AF63" />
            <stop offset="100%" stopColor="#A88038" />
          </linearGradient>
        </defs>

        {/* Outer Bevelled Heraldic Shield */}
        <path
          d="M28 3L49 10.5V27.5C49 40.5 39.8 49.4 28 53.5C16.2 49.4 7 40.5 7 27.5V10.5L28 3Z"
          fill={isDarkSurface ? "#0B1D36" : "#071324"}
          stroke={`url(#${goldGradId})`}
          strokeWidth="2"
        />

        {/* Inner Filigree Shield Line */}
        <path
          d="M28 7.2L45 13.3V27.2C45 37.9 37.5 45.5 28 49.2C18.5 45.5 11 37.9 11 27.2V13.3L28 7.2Z"
          stroke="#C5A059"
          strokeOpacity="0.38"
          strokeWidth="1"
        />

        {/* Crown Diamond Keystone */}
        <path
          d="M28 10.5L31.2 13.7L28 16.9L24.8 13.7L28 10.5Z"
          fill={`url(#${goldBrightId})`}
        />

        {/* Sculpted Architectural 'E' & Spine */}
        <path
          d="M18.5 19.5H37.5L35.5 22.8H22.5V26.6H34.2L32.6 29.8H22.5V33.8H36.5L34.5 37.2H18.5V19.5Z"
          fill={`url(#${goldBrightId})`}
        />

        {/* Bottom Honour Point Chevron */}
        <path
          d="M25 41.5L28 44.5L31 41.5"
          stroke={`url(#${goldGradId})`}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>

      {/* Executive Wordmark Lockup */}
      <div className="flex flex-col">
        <span
          className={`font-serif text-xl sm:text-[22px] font-bold tracking-[0.18em] uppercase leading-none ${
            isDarkSurface ? "text-white" : "text-navy-950"
          }`}
        >
          ELIETTE
        </span>
        <div className="mt-1.5 flex items-center gap-2">
          <span
            aria-hidden="true"
            className={`inline-block h-px w-3.5 sm:w-4 shrink-0 ${
              isDarkSurface ? "bg-gold-300/50" : "bg-gold-600/45"
            }`}
          />
          <span
            className={`whitespace-nowrap text-[10px] sm:text-[10.5px] font-semibold tracking-[0.22em] uppercase leading-none ${
              isDarkSurface ? "text-gold-300" : "text-gold-600"
            }`}
          >
            COMPANY LIMITED
          </span>
        </div>
        {showTagline && (
          <span
            className={`mt-1.5 text-[11px] tracking-wide ${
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
