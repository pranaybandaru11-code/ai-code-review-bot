import { useState, useCallback } from "react";
import { reviewCode } from "../services/api";
import { saveToLocalStorage } from "../utils/saveToLocalStorage";

export function useStreaming() {
  const [output, setOutput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isDone, setIsDone] = useState(false);

  const startReview = useCallback(async (code, language, mode) => {
    setOutput("");
    setError(null);
    setIsDone(false);
    setIsLoading(true);

    try {
      const response = await reviewCode(code, language, mode);
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let fullText = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        fullText += chunk;
        setOutput((prev) => prev + chunk);
      }

      setIsDone(true);
      setIsLoading(false);
      saveToLocalStorage({ code, language, mode, output: fullText });

    } catch (err) {
      setError(err.message);
      setIsLoading(false);
    }
  }, []);

  return { output, isLoading, error, isDone, startReview };
}