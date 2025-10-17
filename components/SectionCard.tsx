
import React, { useMemo } from 'react';

interface SectionCardProps {
  title: string;
  content: string;
}

const SectionCard: React.FC<SectionCardProps> = ({ title, content }) => {
  const formattedContent = useMemo(() => {
    const codeBlockRegex = /```([\s\S]*?)```/g;
    const parts = content.split(codeBlockRegex);

    return parts.map((part, index) => {
      if (index % 2 === 1) { // This is a code block
        return (
          <pre key={index} className="bg-gray-950/70 text-cyan-300 p-4 rounded-md overflow-x-auto text-sm my-4 border border-gray-700">
            <code>{part.trim()}</code>
          </pre>
        );
      }

      // This is regular text, process for lists
      return part.split('\n').map((line, lineIndex) => {
        const trimmedLine = line.trim();
        if (trimmedLine.startsWith('* ') || trimmedLine.startsWith('- ')) {
          return (
            <li key={`${index}-${lineIndex}`} className="ml-6 list-disc list-outside text-gray-300">
              {trimmedLine.substring(2)}
            </li>
          );
        }
        if (trimmedLine.match(/^\d+\.\s/)) { // Numbered list
          return (
             <li key={`${index}-${lineIndex}`} className="ml-6 list-decimal list-outside text-gray-300">
              {trimmedLine.substring(trimmedLine.indexOf(' ') + 1)}
            </li>
          )
        }
        return <p key={`${index}-${lineIndex}`} className="my-2 leading-relaxed text-gray-300">{line}</p>;
      });
    });
  }, [content]);

  return (
    <div className="bg-gray-800/60 border border-gray-700 rounded-lg shadow-lg overflow-hidden transition-all duration-300 hover:shadow-cyan-500/10 hover:border-cyan-700/50">
      <div className="p-5">
        <h2 className="text-xl font-semibold text-cyan-400 mb-3">{title}</h2>
        <div className="prose prose-invert max-w-none">
            {formattedContent}
        </div>
      </div>
    </div>
  );
};

export default SectionCard;
