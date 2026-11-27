import { useState } from "react";
import { GoogleGenAI } from "@google/genai";

export default function App() {
  const [input, setInput] = useState("");
  const [mode, setMode] = useState("complexity");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const ai = new GoogleGenAI({
    apiKey: import.meta.env.VITE_GEMINI_API_KEY,
  });

  const handleAnalyze = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setOutput("");

    const prompts = {
      complexity: `Analyze this C++ / DSA code. Give:\n1. Time Complexity (Big O) & why\n2. Space Complexity (Big O) & why\n3. How to optimize it further if possible.\n\nCode:\n${input}`,
      debug: `Find any bugs, edge cases, or memory/logic issues in this code and provide the fixed version with a clear explanation:\n\n${input}`,
      quiz: `Based on these study notes or code topic, create 5 multiple-choice practice questions (MCQs) with options A, B, C, D, followed by an Answer Key with short explanations at the bottom:\n\n${input}`,
      notes: `Summarize these lecture notes into crisp, exam-ready bullet points with key formulas, definitions, and examples:\n\n${input}`,
    };

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompts[mode],
      });
      setOutput(response.text);
    } catch (err) {
      setOutput(`Error: ${err.message}. Check that VITE_GEMINI_API_KEY is set in your .env file.`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ fontFamily: "system-ui, sans-serif", backgroundColor: "#0f172a", color: "#f8fafc", minHeight: "100vh", padding: "24px" }}>
      <div style={{ maxWidth: "1050px", margin: "0 auto" }}>
        <h1 style={{ textAlign: "center", color: "#38bdf8", marginBottom: "6px" }}>AI Study & C++ Code Mentor</h1>
        <p style={{ textAlign: "center", color: "#94a3b8", marginBottom: "24px" }}>Powered by Google Gemini | Built by Shevam Sonowanay</p>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", justifyContent: "center", marginBottom: "20px" }}>
          <button onClick={() => setMode("complexity")} style={tabStyle(mode === "complexity")}>Big-O & Optimization</button>
          <button onClick={() => setMode("debug")} style={tabStyle(mode === "debug")}>Debug C++ Code</button>
          <button onClick={() => setMode("quiz")} style={tabStyle(mode === "quiz")}>Generate 5 MCQs</button>
          <button onClick={() => setMode("notes")} style={tabStyle(mode === "notes")}>Summarize Notes</button>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "20px" }}>
          <div style={{ backgroundColor: "#1e293b", padding: "18px", borderRadius: "12px", border: "1px solid #334155" }}>
            <h3 style={{ marginTop: 0, color: "#cbd5e1" }}>Paste Code or Lecture Notes</h3>
            <textarea
              rows={14}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Paste your C++ solution or Computer Engineering notes here..."
              style={{
                width: "100%",
                boxSizing: "border-box",
                backgroundColor: "#0f172a",
                color: "#f8fafc",
                border: "1px solid #475569",
                borderRadius: "8px",
                padding: "12px",
                fontFamily: "monospace",
                fontSize: "14px",
                resize: "vertical",
              }}
            />
            <button
              onClick={handleAnalyze}
              disabled={loading || !input.trim()}
              style={{
                marginTop: "12px",
                width: "100%",
                backgroundColor: loading ? "#475569" : "#22c55e",
                color: "#0f172a",
                border: "none",
                padding: "12px",
                borderRadius: "8px",
                fontWeight: "bold",
                fontSize: "15px",
                cursor: loading ? "not-allowed" : "pointer",
              }}
            >
              {loading ? "Analyzing with Gemini..." : "Run AI Mentor"}
            </button>
          </div>

          <div style={{ backgroundColor: "#1e293b", padding: "18px", borderRadius: "12px", border: "1px solid #334155" }}>
            <h3 style={{ marginTop: 0, color: "#38bdf8" }}>AI Mentor Output</h3>
            <div
              style={{
                backgroundColor: "#0f172a",
                padding: "14px",
                borderRadius: "8px",
                minHeight: "310px",
                whiteSpace: "pre-wrap",
                fontSize: "14px",
                lineHeight: "1.6",
                color: "#e2e8f0",
                overflowY: "auto",
              }}
            >
              {output || "Select a mode above, paste your C++ code or notes on the left, and click Run AI Mentor."}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const tabStyle = (active) => ({
  backgroundColor: active ? "#38bdf8" : "#1e293b",
  color: active ? "#0f172a" : "#f8fafc",
  border: "1px solid #38bdf8",
  padding: "10px 16px",
  borderRadius: "8px",
  fontWeight: "600",
  cursor: "pointer",
});
