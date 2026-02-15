const Groq = require("groq-sdk");

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

function buildPrompt(mode) {
  const base = `You are a senior software engineer performing a code review.
Structure your response EXACTLY using these section headers:
## 🐛 Bugs
## ⚡ Performance Issues
## 🔒 Security Risks
## 💡 Suggestions
## ✅ Corrected Code

Always include all 5 sections. Reference line numbers where possible.
At the end always provide the complete corrected code in a code block.`;

  if (mode === "strict") {
    return base + "\nTONE: Be direct and harsh. Point out every issue.";
  }
  return base + "\nTONE: Be kind and encouraging. Explain issues simply.";
}

async function streamCodeReview(code, language, mode, res) {
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.setHeader("Transfer-Encoding", "chunked");
  res.removeHeader("Content-Length");

  const stream = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    stream: true,
    messages: [
      { role: "system", content: buildPrompt(mode) },
      { role: "user", content: "Review this " + language + " code:\n\n" + code },
    ],
  });

  for await (const chunk of stream) {
    const text = chunk.choices[0]?.delta?.content ?? "";
    if (text) res.write(text);
  }

  res.end();
}

module.exports = { streamCodeReview };