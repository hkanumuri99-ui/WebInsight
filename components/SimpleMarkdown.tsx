import React from 'react';

interface SimpleMarkdownProps {
  content: string;
}

const SimpleMarkdown: React.FC<SimpleMarkdownProps> = ({ content }) => {
  // Helper to process text for simple bolding **text**
  const processText = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={index} className="text-blue-400">{part.slice(2, -2)}</strong>;
      }
      return part;
    });
  };

  const renderTable = (lines: string[]) => {
    // Filter separator lines (e.g., |---|---|)
    const dataLines = lines.filter(line => !line.match(/^\|?\s*[-:]+\s*\|/));
    
    if (dataLines.length < 2) return null;

    const headers = dataLines[0].split('|').filter(c => c.trim() !== '').map(c => c.trim());
    const rows = dataLines.slice(1).map(line => 
      line.split('|').filter(c => c.trim() !== '').map(c => c.trim())
    );

    return (
      <div className="overflow-x-auto my-6 rounded-lg border border-slate-700">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-100 uppercase font-semibold">
            <tr>
              {headers.map((h, i) => (
                <th key={i} className="px-6 py-4 border-b border-slate-700">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700 bg-slate-900/50">
            {rows.map((row, rIdx) => (
              <tr key={rIdx} className="hover:bg-slate-800/50 transition-colors">
                {row.map((cell, cIdx) => (
                  <td key={cIdx} className="px-6 py-4 whitespace-pre-wrap">{processText(cell)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  // Split content into blocks based on lines
  const lines = content.split('\n');
  const elements: React.ReactNode[] = [];
  
  let currentTableLines: string[] = [];
  let inTable = false;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();

    // Check for Table
    if (line.startsWith('|')) {
      inTable = true;
      currentTableLines.push(line);
      continue;
    } else if (inTable) {
      inTable = false;
      elements.push(renderTable(currentTableLines));
      currentTableLines = [];
    }

    // Headers
    if (line.startsWith('# ')) {
        // Skip Score header as it's handled separately
        if (!line.includes("SCORE:")) {
             elements.push(<h1 key={i} className="text-3xl font-bold text-white mt-8 mb-4">{line.replace('# ', '')}</h1>);
        }
    } else if (line.startsWith('## ')) {
      elements.push(<h2 key={i} className="text-2xl font-semibold text-blue-300 mt-8 mb-4 border-b border-slate-700 pb-2">{line.replace('## ', '')}</h2>);
    } else if (line.startsWith('### ')) {
      elements.push(<h3 key={i} className="text-xl font-semibold text-slate-200 mt-6 mb-2">{line.replace('### ', '')}</h3>);
    } 
    // Lists
    else if (line.startsWith('- ') || line.startsWith('* ')) {
      elements.push(
        <li key={i} className="ml-4 list-disc text-slate-300 mb-1 pl-2 marker:text-blue-500">
          {processText(line.substring(2))}
        </li>
      );
    }
    // Numbered Lists
    else if (line.match(/^\d+\.\s/)) {
        elements.push(
            <div key={i} className="ml-4 flex gap-2 text-slate-300 mb-1">
                <span className="font-bold text-blue-500 min-w-[20px]">{line.split('.')[0]}.</span>
                <span>{processText(line.replace(/^\d+\.\s/, ''))}</span>
            </div>
        )
    }
    // Paragraphs
    else if (line.length > 0) {
      elements.push(<p key={i} className="text-slate-400 mb-3 leading-relaxed">{processText(line)}</p>);
    }
  }

  // Flush remaining table if ends with table
  if (inTable && currentTableLines.length > 0) {
    elements.push(renderTable(currentTableLines));
  }

  return <div className="space-y-2">{elements}</div>;
};

export default SimpleMarkdown;