function ModeToggle({ mode, onChange }) {
  return (
    <div className="flex items-center gap-1 bg-zinc-900 border border-zinc-700 rounded-lg p-1">
      
      <button
        onClick={() => onChange("gentle")}
        className={`px-3 py-1.5 rounded-md text-xs font-mono font-medium transition-all ${
          mode === "gentle"
            ? "bg-green-900/50 text-green-400 border border-green-800"
            : "text-zinc-500 hover:text-zinc-300"
        }`}
      >
        🌱 Gentle
      </button>

      <button
        onClick={() => onChange("strict")}
        className={`px-3 py-1.5 rounded-md text-xs font-mono font-medium transition-all ${
          mode === "strict"
            ? "bg-red-900/50 text-red-400 border border-red-800"
            : "text-zinc-500 hover:text-zinc-300"
        }`}
      >
        🔥 Strict
      </button>

    </div>
  );
}

export default ModeToggle;