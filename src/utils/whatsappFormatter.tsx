import React from 'react';

/**
 * Parses WhatsApp-formatted text (*bold*, _italic_, ~strike~, `code`) into React elements
 */
export function formatWhatsAppText(text: string): React.ReactNode[] {
  if (!text) return [];

  // Split by line breaks first
  const lines = text.split('\n');

  return lines.map((line, lineIdx) => {
    // Process line formatting
    const formattedLine = parseLineFormatting(line);

    return (
      <React.Fragment key={lineIdx}>
        {formattedLine}
        {lineIdx < lines.length - 1 && <br />}
      </React.Fragment>
    );
  });
}

function parseLineFormatting(text: string): React.ReactNode[] {
  // Regex to match *bold*, _italic_, ~strikethrough~, `code`
  const regex = /(\*[^*]+\*|_[^_]+_|~[^~]+~|`[^`]+`)/g;
  const parts = text.split(regex);

  return parts.map((part, index) => {
    if (part.startsWith('*') && part.endsWith('*') && part.length >= 2) {
      return (
        <strong key={index} className="font-semibold text-stone-900 dark:text-stone-100">
          {part.slice(1, -1)}
        </strong>
      );
    }
    if (part.startsWith('_') && part.endsWith('_') && part.length >= 2) {
      return (
        <em key={index} className="italic">
          {part.slice(1, -1)}
        </em>
      );
    }
    if (part.startsWith('~') && part.endsWith('~') && part.length >= 2) {
      return (
        <span key={index} className="line-through text-stone-400">
          {part.slice(1, -1)}
        </span>
      );
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length >= 2) {
      return (
        <code key={index} className="bg-stone-200 dark:bg-stone-800 px-1 py-0.5 rounded text-xs font-mono">
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}
