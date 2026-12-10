import React from "react";
import { FormattedText } from "@/components/ui/FormattedText";

export function SafeMarkdown({ content }: { content: string }) {
  return (
    <FormattedText
      content={content}
      mode="blocks"
      variant="article"
      className="max-w-none"
    />
  );
}
