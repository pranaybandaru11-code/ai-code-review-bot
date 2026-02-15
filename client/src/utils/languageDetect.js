export function detectLanguage(code) {
  if (!code.trim()) return "javascript";

  if (/^def |^import |^from .* import|print\(/.test(code)) return "python";
  if (/interface |type .* =|: string|: number/.test(code)) return "typescript";
  if (/public class|System\.out|public static void main/.test(code)) return "java";
  if (/#include|std::|cout/.test(code)) return "cpp";
  if (/SELECT|INSERT|UPDATE|DELETE/i.test(code)) return "sql";

  return "javascript";
}

export const LANGUAGES = [
  { value: "javascript", label: "JavaScript" },
  { value: "typescript", label: "TypeScript" },
  { value: "python", label: "Python" },
  { value: "java", label: "Java" },
  { value: "cpp", label: "C++" },
  { value: "sql", label: "SQL" },
  { value: "html", label: "HTML" },
  { value: "css", label: "CSS" },
];