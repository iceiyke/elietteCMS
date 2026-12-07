import React from "react";
import { Info } from "lucide-react";

interface PlaceholderNoticeProps {
  label: string;
  detail?: string;
  variant?: "inline" | "banner" | "dark";
  className?: string;
}

/**
 * Transparently marks corporate details, credentials, or case-study records
 * that await verified stakeholder input—preventing any fabricated claims.
 */
export function PlaceholderNotice({
  label,
  detail,
  variant = "inline",
  className = "",
}: PlaceholderNoticeProps) {
  if (variant === "banner") {
    return (
      <div
        role="note"
        aria-label={`Placeholder content notice: ${label}`}
        className={`flex items-start gap-3 rounded-sm border border-gold-500/45 bg-ivory-50 px-4 py-3 text-xs text-navy-900 ${className}`}
      >
        <Info className="h-4 w-4 text-gold-600 shrink-0 mt-0.5" aria-hidden="true" />
        <div>
          <span className="font-semibold uppercase tracking-wider text-gold-700">
            Placeholder Record — {label}
          </span>
          {detail && <p className="mt-0.5 text-slate-600 leading-relaxed">{detail}</p>}
        </div>
      </div>
    );
  }

  if (variant === "dark") {
    return (
      <span
        className={`inline-flex items-center gap-1.5 rounded-sm border border-gold-500/40 bg-navy-800/80 px-2.5 py-1 text-[11px] font-medium text-gold-300 ${className}`}
      >
        <Info className="h-3 w-3 text-gold-400 shrink-0" aria-hidden="true" />
        <span>[Placeholder: {label}]</span>
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-sm border border-gold-600/35 bg-ivory-100/90 px-2.5 py-0.5 text-[11px] font-medium text-gold-700 ${className}`}
    >
      <Info className="h-3 w-3 text-gold-600 shrink-0" aria-hidden="true" />
      <span>[Placeholder: {label}]</span>
    </span>
  );
}
