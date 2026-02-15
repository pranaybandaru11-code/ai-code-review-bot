import { useState, useEffect } from "react";
import { getHistory, clearHistory } from "../utils/saveToLocalStorage";

function HistoryPanel({ onRestore }) {
  const [history, setHistory] = useState([]);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setHistory(getHistory());
  }, []);

  const handleClear = () => {
    clearHistory();
    setHistory([]);
  };

  if (history.length === 0) return null;

  return (
    <div>
      <button
        onClick={() => { setIsOpen(!isOpen); setHistory(getHistory()); }}
        className="w-full flex items-center justify-between px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-xs font-mono text-gray-500 hover:text-gray-300"
      >
        <span>📋 History ({history.length})</span>
        <span>{isOpen ? "▲" : "▼"}</span>
      </button>

      {isOpen && (
        <div className="mt-2 flex flex-col gap-1">
          {history.map((item) => (
            <button
              key={item.id}
              onClick={() => onRestore(item)}
              className="w-full text-left px-3 py-2 bg-gray-900 border border-gray-800 rounded-lg hover:border-red-500 transition-all"
            >
              <div className="flex justify-between mb-1">
                <span className="text-xs font-mono text-red-400">{item.language} · {item.mode}</span>
                <span className="text-xs font-mono text-gray-600">{item.timestamp}</span>
              </div>
              <p className="text-xs font-mono text-gray-600 truncate">
                {item.code.slice(0, 60)}...
              </p>
            </button>
          ))}
          <button
            onClick={handleClear}
            className="text-xs font-mono text-gray-700 hover:text-red-500 text-right transition-all"
          >
            Clear history
          </button>
        </div>
      )}
    </div>
  );
}

export default HistoryPanel;