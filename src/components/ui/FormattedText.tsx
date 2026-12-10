import React from "react";
import { optimizeImageUrl } from "@/lib/image-utils";

function isSafeHref(rawHref: string): boolean {
  const href = rawHref.trim();
  if (!href) return false;
  if (href.startsWith("/") && !href.startsWith("//")) return true;
  if (href.startsWith("#")) return true;
  return /^(https?:|mailto:|tel:)/i.test(href);
}

function isSafeImageSrc(rawSrc: string): boolean {
  const src = rawSrc.trim();
  if (!src) return false;
  if (src.startsWith("/") && !src.startsWith("//")) return true;
  return /^https?:\/\//i.test(src) || /^data:image\/(png|jpeg|jpg|webp|gif|avif);base64,/i.test(src);
}

/**
 * Parses inline tokens (**bold**, __underline__, *italic*, [label](url))
 * into pure React elements without dangerouslySetInnerHTML.
 */
export function renderInlineTokens(
  text: string,
  tone: "default" | "inverse" = "default"
): React.ReactNode[] {
  const tokenRegex =
    /(\*\*[^*\n]+\*\*|__[^_\n]+__|\*[^*\n]+\*|\[[^\]\n]+\]\([^)\s]+\))/g;
  const parts = text.split(tokenRegex);

  const strongClass =
    tone === "inverse" ? "font-semibold text-white" : "font-semibold text-navy-950";
  const linkClass =
    tone === "inverse"
      ? "font-medium text-gold-300 underline decoration-gold-400/70 underline-offset-2 hover:text-white"
      : "font-medium text-navy-950 underline decoration-gold-500 underline-offset-2 hover:text-gold-700";

  return parts.map((part, idx) => {
    if (!part) return null;

    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={idx} className={strongClass}>
          {part.slice(2, -2)}
        </strong>
      );
    }

    if (part.startsWith("__") && part.endsWith("__") && part.length > 4) {
      return (
        <span key={idx} className="underline underline-offset-2">
          {part.slice(2, -2)}
        </span>
      );
    }

    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return (
        <em key={idx} className="italic">
          {part.slice(1, -1)}
        </em>
      );
    }

    const linkMatch = part.match(/^\[([^\]\n]+)\]\(([^)\s]+)\)$/);
    if (linkMatch) {
      const [, label, href] = linkMatch;
      if (isSafeHref(href)) {
        const isExternal = /^https?:\/\//i.test(href);
        return (
          <a
            key={idx}
            href={href}
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noopener noreferrer" : undefined}
            className={linkClass}
          >
            {label}
          </a>
        );
      }
      return <React.Fragment key={idx}>{label}</React.Fragment>;
    }

    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function renderLinesWithBreaks(
  lines: string[],
  tone: "default" | "inverse" = "default"
): React.ReactNode {
  return lines.map((ln, i) => (
    <React.Fragment key={i}>
      {i > 0 && <br />}
      {renderInlineTokens(ln, tone)}
    </React.Fragment>
  ));
}

export interface FormattedTextProps {
  content: string;
  /**
   * "inline" renders formatted text + <br /> inside a <span> (safe inside <p>, <li>, cards).
   * "blocks" renders full paragraphs, lists, headings, quotes, images, and preserved line breaks.
   */
  mode?: "inline" | "blocks";
  tone?: "default" | "inverse";
  variant?: "compact" | "article";
  className?: string;
}

export function FormattedText({
  content,
  mode = "blocks",
  tone = "default",
  variant = "compact",
  className = "",
}: FormattedTextProps) {
  if (!content) return null;

  if (mode === "inline") {
    const lines = content.split(/\r?\n/);
    return (
      <span className={className}>
        {renderLinesWithBreaks(lines, tone)}
      </span>
    );
  }

  const lines = content.split(/\r?\n/);
  const elements: React.ReactNode[] = [];
  let paragraphBuffer: string[] = [];
  let unorderedBuffer: string[] = [];
  let orderedBuffer: string[] = [];
  let quoteBuffer: string[] = [];

  const pClass =
    variant === "article"
      ? "my-4 text-base leading-relaxed text-slate-700"
      : tone === "inverse"
      ? "my-2.5 first:mt-0 last:mb-0 leading-relaxed text-ivory-100/85"
      : "my-2.5 first:mt-0 last:mb-0 leading-relaxed";

  const listClass =
    variant === "article"
      ? "my-4 space-y-2 pl-6 text-base leading-relaxed text-slate-700"
      : tone === "inverse"
      ? "my-2.5 space-y-1.5 pl-5 leading-relaxed text-ivory-100/85"
      : "my-2.5 space-y-1.5 pl-5 leading-relaxed";

  const flushAll = (keySeed: number) => {
    if (paragraphBuffer.length > 0) {
      elements.push(
        <p key={`p-${keySeed}`} className={pClass}>
          {renderLinesWithBreaks(paragraphBuffer, tone)}
        </p>
      );
      paragraphBuffer = [];
    }
    if (unorderedBuffer.length > 0) {
      elements.push(
        <ul key={`ul-${keySeed}`} className={`list-disc ${listClass}`}>
          {unorderedBuffer.map((item, i) => (
            <li key={i}>{renderInlineTokens(item, tone)}</li>
          ))}
        </ul>
      );
      unorderedBuffer = [];
    }
    if (orderedBuffer.length > 0) {
      elements.push(
        <ol key={`ol-${keySeed}`} className={`list-decimal ${listClass}`}>
          {orderedBuffer.map((item, i) => (
            <li key={i}>{renderInlineTokens(item, tone)}</li>
          ))}
        </ol>
      );
      orderedBuffer = [];
    }
    if (quoteBuffer.length > 0) {
      elements.push(
        <blockquote
          key={`bq-${keySeed}`}
          className="my-4 border-l-3 border-gold-500 bg-ivory-50/80 py-2.5 pl-4 pr-3 italic text-navy-900"
        >
          {renderLinesWithBreaks(quoteBuffer, tone)}
        </blockquote>
      );
      quoteBuffer = [];
    }
  };

  lines.forEach((rawLine, index) => {
    const trimmed = rawLine.trim();

    if (!trimmed) {
      flushAll(index);
      return;
    }

    if (trimmed === "---" || trimmed === "***") {
      flushAll(index);
      elements.push(
        <hr key={`hr-${index}`} className="my-6 border-t border-ivory-200" />
      );
      return;
    }

    const imgMatch = trimmed.match(/^!\[([^\]]*)\]\(([^)\s]+)\)$/);
    if (imgMatch) {
      flushAll(index);
      const [, altText, rawSrc] = imgMatch;
      if (isSafeImageSrc(rawSrc)) {
        elements.push(
          <figure key={`img-${index}`} className="my-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={optimizeImageUrl(rawSrc, 1080, 78)}
              alt={altText || "Article illustration"}
              loading="lazy"
              decoding="async"
              className="w-full rounded-sm border border-navy-900/15 object-cover shadow-sm"
            />
            {altText && (
              <figcaption className="mt-2 text-center text-xs text-slate-500">
                {altText}
              </figcaption>
            )}
          </figure>
        );
      }
      return;
    }

    if (trimmed.startsWith("## ")) {
      flushAll(index);
      elements.push(
        <h2
          key={`h2-${index}`}
          className={
            variant === "article"
              ? "mt-8 mb-3 font-serif text-2xl font-bold text-navy-950 sm:text-3xl"
              : "mt-5 mb-2 font-serif text-xl font-bold text-navy-950"
          }
        >
          {renderInlineTokens(trimmed.slice(3), tone)}
        </h2>
      );
      return;
    }

    if (trimmed.startsWith("### ")) {
      flushAll(index);
      elements.push(
        <h3
          key={`h3-${index}`}
          className={
            variant === "article"
              ? "mt-6 mb-2 font-serif text-xl font-bold text-navy-950 sm:text-2xl"
              : "mt-4 mb-1.5 font-serif text-lg font-bold text-navy-950"
          }
        >
          {renderInlineTokens(trimmed.slice(4), tone)}
        </h3>
      );
      return;
    }

    if (
      trimmed.startsWith("- ") ||
      trimmed.startsWith("* ") ||
      trimmed.startsWith("• ")
    ) {
      if (
        paragraphBuffer.length > 0 ||
        orderedBuffer.length > 0 ||
        quoteBuffer.length > 0
      ) {
        flushAll(index);
      }
      unorderedBuffer.push(trimmed.slice(2));
      return;
    }

    const orderedMatch = trimmed.match(/^\d+\.\s+(.*)$/);
    if (orderedMatch) {
      if (
        paragraphBuffer.length > 0 ||
        unorderedBuffer.length > 0 ||
        quoteBuffer.length > 0
      ) {
        flushAll(index);
      }
      orderedBuffer.push(orderedMatch[1]);
      return;
    }

    if (trimmed.startsWith("> ")) {
      if (
        paragraphBuffer.length > 0 ||
        unorderedBuffer.length > 0 ||
        orderedBuffer.length > 0
      ) {
        flushAll(index);
      }
      quoteBuffer.push(trimmed.slice(2));
      return;
    }

    if (
      unorderedBuffer.length > 0 ||
      orderedBuffer.length > 0 ||
      quoteBuffer.length > 0
    ) {
      flushAll(index);
    }
    paragraphBuffer.push(trimmed);
  });

  flushAll(lines.length + 1);

  return <div className={className}>{elements}</div>;
}
