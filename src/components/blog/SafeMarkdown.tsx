import React from "react";

function renderInlineFormatting(text: string): React.ReactNode[] {
  // Safely splits **bold** tokens into <strong> elements without raw HTML injection
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-navy-950">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export function SafeMarkdown({ content }: { content: string }) {
  const lines = content.split(/\r?\n/);
  const elements: React.ReactNode[] = [];
  let listBuffer: string[] = [];
  let orderedBuffer: string[] = [];

  const flushLists = (keyPrefix: number) => {
    if (listBuffer.length > 0) {
      elements.push(
        <ul
          key={`ul-${keyPrefix}`}
          className="my-4 list-disc space-y-2 pl-6 text-base leading-relaxed text-slate-700"
        >
          {listBuffer.map((item, i) => (
            <li key={i}>{renderInlineFormatting(item)}</li>
          ))}
        </ul>
      );
      listBuffer = [];
    }
    if (orderedBuffer.length > 0) {
      elements.push(
        <ol
          key={`ol-${keyPrefix}`}
          className="my-4 list-decimal space-y-2 pl-6 text-base leading-relaxed text-slate-700"
        >
          {orderedBuffer.map((item, i) => (
            <li key={i}>{renderInlineFormatting(item)}</li>
          ))}
        </ol>
      );
      orderedBuffer = [];
    }
  };

  lines.forEach((rawLine, index) => {
    const line = rawLine.trim();

    if (!line) {
      flushLists(index);
      return;
    }

    if (line.startsWith("## ")) {
      flushLists(index);
      elements.push(
        <h2
          key={`h2-${index}`}
          className="mt-8 mb-3 font-serif text-2xl font-bold text-navy-950 sm:text-3xl"
        >
          {line.slice(3)}
        </h2>
      );
      return;
    }

    if (line.startsWith("### ")) {
      flushLists(index);
      elements.push(
        <h3
          key={`h3-${index}`}
          className="mt-6 mb-2 font-serif text-xl font-bold text-navy-950 sm:text-2xl"
        >
          {line.slice(4)}
        </h3>
      );
      return;
    }

    if (line.startsWith("- ") || line.startsWith("* ")) {
      if (orderedBuffer.length > 0) flushLists(index);
      listBuffer.push(line.slice(2));
      return;
    }

    const orderedMatch = line.match(/^\d+\.\s+(.*)$/);
    if (orderedMatch) {
      if (listBuffer.length > 0) flushLists(index);
      orderedBuffer.push(orderedMatch[1]);
      return;
    }

    flushLists(index);
    elements.push(
      <p
        key={`p-${index}`}
        className="my-4 text-base leading-relaxed text-slate-700"
      >
        {renderInlineFormatting(line)}
      </p>
    );
  });

  flushLists(lines.length + 1);

  return <div className="max-w-none">{elements}</div>;
}
