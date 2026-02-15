import { useState } from "react";
import CodeEditor from "../components/CodeEditor";
import ReviewOutput from "../components/ReviewOutput";
import HistoryPanel from "../components/HistoryPanel";
import { useStreaming } from "../hooks/useStreaming";

function Home() {
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState("javascript");
  const [mode, setMode] = useState("gentle");
  const [source, setSource] = useState("");

  const { output, isLoading, error, isDone, startReview } = useStreaming();

  const handleReview = () => {
    if (!code.trim()) return;
    startReview(code, language, mode);
  };

  const handleHistoryRestore = (item) => {
    setCode(item.code);
    setLanguage(item.language);
    setMode(item.mode);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col gap-8">
      
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold font-mono text-white">
          AI Code Review<span className="text-red-500">_</span>
        </h1>
        <p className="text-zinc-500 text-sm font-mono">
          Paste code · pick language · get AI feedback streamed in real-time
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-1 h-4 bg-red-500 rounded"></div>
            <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest">Input</span>
          </div>
          <CodeEditor
            code={code}
            setCode={setCode}
            language={language}
            setLanguage={setLanguage}
            mode={mode}
            setMode={setMode}
            onSubmit={handleReview}
            isLoading={isLoading}
          />
          <HistoryPanel onRestore={handleHistoryRestore} />
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-1 h-4 bg-green-500 rounded"></div>
            <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest">Review</span>
          </div>
          <ReviewOutput
            output={output}
            isLoading={isLoading}
            isDone={isDone}
            error={error}
          />
        </div>

      </div>
    </div>
  );
}

export default Home;