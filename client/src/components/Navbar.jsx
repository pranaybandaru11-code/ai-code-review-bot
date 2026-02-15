function Navbar() {
  return (
    <nav className="border-b border-zinc-800 bg-zinc-950 px-6 py-4">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center">
            <span className="text-white text-sm font-bold font-mono">&lt;/&gt;</span>
          </div>
          <span className="text-white font-bold text-lg font-mono">
            code<span className="text-red-500">review</span>.ai
          </span>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-xs text-zinc-500 font-mono">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            <span>Groq powered</span>
          </div>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;