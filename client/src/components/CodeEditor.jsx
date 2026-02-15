import { useEffect } from "react";
import { detectLanguage, LANGUAGES } from "../utils/languageDetect";
import ModeToggle from "./ModeToggle";

function CodeEditor({ code, setCode, language, setLanguage, mode, setMode, source, setSource, onSubmit, isLoading }) {

  useEffect(() => {
    if (!code.trim()) return;
    const timer = setTimeout(() => {
      setLanguage(detectLanguage(code));
    }, 600);
    return () => clearTimeout(timer);
  }, [code]);

  return (
    <div className="flex flex-col gap-4">
      
      <div className="flex items-center justify-between flex-wrap gap-2">
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="bg-zinc-900 border border-zinc-700 text-zinc-200 text-xs font-mono 
                     px-3 py-2 rounded-lg focus:outline-none focus:border-red-500 
                     transition-colors cursor-pointer"
        >
          {LANGUAGES.map((l) => (
            <option key={l.value} value={l.value}>{l.label}</option>
          ))}
        </select>
        <ModeToggle mode={mode} onChange={setMode} />
      </div>

      {/* Source input field */}
      <div className="flex items-center gap-2">
        <span className="text-xs font-mono text-zinc-500 whitespace-nowrap">
          📎 Source:
        </span>
        <input
          type="text"
          value={source}
          onChange={(e) => setSource(e.target.value)}
          placeholder="e.g. VS Code, LeetCode, GitHub..."
          className="flex-1 bg-zinc-900 border border-zinc-700 text-zinc-300 
                     text-xs font-mono px-3 py-2 rounded-lg focus:outline-none 
                     focus:border-red-500 transition-colors placeholder-zinc-700"
        />
      </div>

      <div className="relative">
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          onKeyDown={(e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === "Enter") onSubmit();
          }}
          placeholder="// Paste your code here..."
          spellCheck={false}
          className="w-full h-72 bg-zinc-900 border border-zinc-700 rounded-xl p-4 
                     text-zinc-200 font-mono text-sm resize-none focus:outline-none 
                     focus:border-red-500 transition-colors placeholder-zinc-700"
        />
        <span className="absolute bottom-3 right-3 text-xs text-zinc-700 font-mono">
          {code.length} chars
        </span>
      </div>

      <button
        onClick={onSubmit}
        disabled={!code.trim() || isLoading}
        className={`w-full py-3 rounded-xl font-mono text-sm font-bold transition-all
          ${code.trim() && !isLoading
            ? "bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-900/30"
            : "bg-zinc-800 text-zinc-600 cursor-not-allowed"
          }`}
      >
        {isLoading ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
            </svg>
            Reviewing...
          </span>
        ) : (
          "Review Code →"
        )}
      </button>

    </div>
  );
}

export default CodeEditor;