import { useState, useEffect, useRef } from "react";
import Prism from "prismjs";
import jsPDF from "jspdf";
import "prismjs/components/prism-javascript";
import "prismjs/components/prism-python";
import "prismjs/components/prism-java";
import "prismjs/components/prism-css";
import "prismjs/components/prism-bash";

// Section header colors
const SECTION_STYLES = {
  "🐛 Bugs": "text-red-400 border-red-800 bg-red-950/30",
  "⚡ Performance Issues": "text-yellow-400 border-yellow-800 bg-yellow-950/30",
  "🔒 Security Risks": "text-orange-400 border-orange-800 bg-orange-950/30",
  "💡 Suggestions": "text-blue-400 border-blue-800 bg-blue-950/30",
  "✅ Corrected Code": "text-green-400 border-green-800 bg-green-950/30",
};

function ReviewOutput({ output, isLoading, isDone, error }) {
  const [copied, setCopied] = useState(false);
  const outputRef = useRef(null);

  useEffect(() => {
    if (outputRef.current) {
      Prism.highlightAllUnder(outputRef.current);
    }
  }, [output]);

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.setTextColor(220, 50, 50);
    doc.text("AI Code Review Report", 20, 20);
    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    doc.text(`Generated: ${new Date().toLocaleString()}`, 20, 30);
    doc.setFontSize(11);
    doc.setTextColor(30, 30, 30);
    const lines = doc.splitTextToSize(output, 170);
    doc.text(lines, 20, 45);
    doc.save("code-review.pdf");
  };

  const renderOutput = (text) => {
    // Split by code blocks first
    const parts = text.split(/(```[\s\S]*?```)/g);

    return parts.map((part, i) => {
      // Render code blocks with Prism
      const codeMatch = part.match(/```(\w+)?\n?([\s\S]*?)```/);
      if (codeMatch) {
        const lang = codeMatch[1] || "javascript";
        const code = codeMatch[2];
        return (
          <pre key={i} className={`language-${lang}`}>
            <code className={`language-${lang}`}>{code}</code>
          </pre>
        );
      }

      // Split by section headers (## 🐛 Bugs etc.)
      const lines = part.split("\n");
      return (
        <div key={i}>
          {lines.map((line, j) => {
            // Check if line is a section header
            const sectionKey = Object.keys(SECTION_STYLES).find((key) =>
              line.includes(key)
            );

            if (sectionKey) {
              return (
                <div
                  key={j}
                  className={`flex items-center gap-2 mt-5 mb-2 px-3 py-2 
                              rounded-lg border ${SECTION_STYLES[sectionKey]}`}
                >
                  <span className="font-bold text-sm font-mono">
                    {sectionKey}
                  </span>
                </div>
              );
            }

            // Regular text lines
            if (line.trim() === "") {
              return <div key={j} className="h-2" />;
            }

            return (
              <p
                key={j}
                className="text-zinc-300 text-sm font-mono leading-relaxed"
              >
                {line}
              </p>
            );
          })}
        </div>
      );
    });
  };

  // Skeleton loading
  if (isLoading && !output) {
    return (
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
          <span className="text-xs font-mono text-zinc-500">Analyzing your code...</span>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 flex flex-col gap-3">
          <div className="h-3 bg-zinc-800 rounded animate-pulse w-3/4"></div>
          <div className="h-3 bg-zinc-800 rounded animate-pulse w-full"></div>
          <div className="h-3 bg-zinc-800 rounded animate-pulse w-5/6"></div>
          <div className="h-3 bg-zinc-800 rounded animate-pulse w-2/3"></div>
          <div className="h-3 bg-zinc-800 rounded animate-pulse w-full"></div>
          <div className="h-3 bg-zinc-800 rounded animate-pulse w-3/4"></div>
          <div className="h-3 bg-zinc-800 rounded animate-pulse w-1/2"></div>
        </div>
      </div>
    );
  }

  if (!output && !isLoading && !error) {
    return (
      <div className="flex flex-col items-center justify-center h-72 
                      border border-dashed border-zinc-800 rounded-xl gap-3">
        <span className="text-4xl">👈</span>
        <p className="text-zinc-600 text-sm font-mono text-center">
          Paste your code and hit<br />
          <span className="text-red-500">Review Code</span> to start
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="border border-red-900 bg-red-950/50 rounded-xl p-6">
        <div className="flex items-start gap-3">
          <span className="text-red-500 text-xl">⚠</span>
          <div>
            <p className="text-red-400 font-mono text-sm font-semibold mb-1">Error</p>
            <p className="text-zinc-400 font-mono text-xs">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-mono text-zinc-500">
          {isLoading ? (
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
              Streaming review...
            </span>
          ) : (
            <span className="text-green-500">✓ Review complete</span>
          )}
        </span>

        <div className="flex items-center gap-2">
          {output && (
            <button
              onClick={handleCopy}
              className="text-xs font-mono px-3 py-1.5 border border-zinc-700 
                         hover:border-red-500 text-zinc-500 hover:text-red-400 
                         rounded-lg transition-all"
            >
              {copied ? "✓ Copied!" : "Copy"}
            </button>
          )}
          {isDone && output && (
            <button
              onClick={handleDownloadPDF}
              className="text-xs font-mono px-3 py-1.5 border border-zinc-700 
                         hover:border-green-500 text-zinc-500 hover:text-green-400 
                         rounded-lg transition-all"
            >
              ↓ Download PDF
            </button>
          )}
        </div>
      </div>

      <div
        ref={outputRef}
        className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 
                   max-h-[560px] overflow-y-auto"
      >
        {renderOutput(output)}
        {isLoading && (
          <span className="inline-block w-2 h-4 bg-red-500 ml-0.5 animate-pulse" />
        )}
      </div>
    </div>
  );
}

export default ReviewOutput;