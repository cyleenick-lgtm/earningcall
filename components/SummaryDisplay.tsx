import React from 'react';

interface SummaryDisplayProps {
  summaryText: string;
  titleColor: string;
  textColor: string;
}

// Helper function to parse simple inline Markdown (bold)
const parseInlineMarkdown = (text: string): React.ReactNode => {
    // Split text by bold markers (**...**) including the markers themselves
    const parts = text.split(/(\*\*.*?\*\*)/g);

    return parts.map((part, i) => {
        if (part.startsWith('**') && part.endsWith('**')) {
            // This is a bold part, remove markers and wrap in <strong>
            return <strong key={i}>{part.slice(2, -2)}</strong>;
        }
        // This is a regular text part
        return part;
    });
};


export const SummaryDisplay: React.FC<SummaryDisplayProps> = ({ summaryText, titleColor, textColor }) => {
  const renderLine = (line: string, index: number) => {
    const trimmedLine = line.trim();
    if (!trimmedLine) return null;

    // Main Headers
    if (trimmedLine.startsWith('#')) {
      return (
        <h2 key={index} className="text-2xl font-bold mt-6 mb-3 border-b-2 pb-2" style={{ color: titleColor, borderColor: titleColor }}>
          {trimmedLine.substring(1).trim()}
        </h2>
      );
    }
    
    // Subheadings (must come before standard bullet points)
    // This logic specifically identifies bullet points that act as subheadings.
    // A subheading is defined as a line starting with a bullet ('-' or '•')
    // and ending with a colon (':'), even if it contains markdown like **bold**.
    // This ensures it gets proper styling (larger font, top margin) and no bullet icon.
    if ((trimmedLine.startsWith('-') || trimmedLine.startsWith('•')) && !/^(q|a)[\.:]/i.test(trimmedLine)) {
        const content = trimmedLine.substring(1).trim();
        // Robust check: remove all markdown asterisk markers and check if it ends with a colon.
        const textContent = content.replace(/\*/g, ''); 
        
        if (textContent.endsWith(':')) {
             return (
                <h3 key={index} className="text-lg font-semibold mb-2 mt-6" style={{ color: textColor }}>
                    {parseInlineMarkdown(content)}
                </h3>
            );
        }
    }


    // Q&A
    if (trimmedLine.toLowerCase().startsWith('q:')) {
      return (
        <p key={index} className="mt-4" style={{ color: textColor }}>
          <span className="font-bold text-blue-400">Q:</span> {parseInlineMarkdown(trimmedLine.substring(2).trim())}
        </p>
      );
    }
    if (trimmedLine.toLowerCase().startsWith('q.')) {
        return (
          <p key={index} className="mt-4" style={{ color: textColor }}>
            <span className="font-bold text-blue-400">Q.</span> {parseInlineMarkdown(trimmedLine.substring(2).trim())}
          </p>
        );
      }
    if (trimmedLine.toLowerCase().startsWith('a:')) {
      return (
        <p key={index} className="mt-2" style={{ color: textColor }}>
          <span className="font-bold text-green-400">A:</span> {parseInlineMarkdown(trimmedLine.substring(2).trim())}
        </p>
      );
    }
    if (trimmedLine.toLowerCase().startsWith('a.')) {
        return (
          <p key={index} className="mt-2" style={{ color: textColor }}>
            <span className="font-bold text-green-400">A.</span> {parseInlineMarkdown(trimmedLine.substring(2).trim())}
          </p>
        );
      }

    // Standard bullet points
    if (trimmedLine.startsWith('-') || trimmedLine.startsWith('•')) {
      return (
        <li key={index} className="ml-6 list-none relative" style={{ color: textColor }}>
          <span className="absolute -left-5 top-1.5" style={{ color: titleColor }}>•</span>
          {parseInlineMarkdown(trimmedLine.substring(1).trim())}
        </li>
      );
    }

    // Catch-all for other text lines
    return <p key={index} className="mb-1 mt-3" style={{ color: textColor }}>{parseInlineMarkdown(trimmedLine)}</p>;
  };

  return (
    <div className="prose prose-invert max-w-none prose-p:my-1 prose-li:my-1">
        {summaryText.split('\n').map(renderLine)}
    </div>
  );
};