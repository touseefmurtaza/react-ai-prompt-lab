import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { Copy, Gauge, RefreshCw, Sparkles } from "lucide-react";
import "./styles.css";

type Tone = "Concise" | "Consultative" | "Technical";

const templates = {
  Concise: "Summarize {{topic}} for {{audience}} in five bullets. Include risks and next steps.",
  Consultative:
    "Act as a senior AI consultant. Explain {{topic}} to {{audience}}, ask clarifying questions, and propose a phased rollout.",
  Technical:
    "Create an implementation plan for {{topic}}. Include architecture, data flow, API boundaries, tests, and deployment risks."
};

function scorePrompt(prompt: string) {
  const hasRole = /act as|you are|senior|expert/i.test(prompt);
  const hasContext = prompt.length > 120;
  const hasOutput = /bullet|json|table|plan|steps|summary/i.test(prompt);
  const hasConstraints = /risk|limit|must|avoid|include|exclude/i.test(prompt);
  const score = [hasRole, hasContext, hasOutput, hasConstraints].filter(Boolean).length * 25;

  return {
    score,
    checks: [
      { label: "Role clarity", ok: hasRole },
      { label: "Context depth", ok: hasContext },
      { label: "Output format", ok: hasOutput },
      { label: "Constraints", ok: hasConstraints }
    ]
  };
}

function App() {
  const [tone, setTone] = useState<Tone>("Consultative");
  const [topic, setTopic] = useState("AI support automation for a SaaS company");
  const [audience, setAudience] = useState("non-technical founders");

  const prompt = useMemo(
    () => templates[tone].replace("{{topic}}", topic).replace("{{audience}}", audience),
    [audience, tone, topic]
  );
  const result = useMemo(() => scorePrompt(prompt), [prompt]);

  return (
    <main>
      <section className="workspace">
        <aside>
          <div className="brand">
            <Sparkles />
            <span>Prompt Lab</span>
          </div>
          <label>
            Topic
            <textarea value={topic} onChange={(event) => setTopic(event.target.value)} />
          </label>
          <label>
            Audience
            <input value={audience} onChange={(event) => setAudience(event.target.value)} />
          </label>
          <div className="tones" aria-label="Tone selector">
            {(["Concise", "Consultative", "Technical"] as Tone[]).map((item) => (
              <button className={tone === item ? "active" : ""} key={item} onClick={() => setTone(item)}>
                {item}
              </button>
            ))}
          </div>
        </aside>

        <section className="editor">
          <div className="toolbar">
            <div>
              <p>Generated prompt</p>
              <h1>{tone} assistant prompt</h1>
            </div>
            <button onClick={() => navigator.clipboard.writeText(prompt)}>
              <Copy size={18} />
              Copy
            </button>
          </div>
          <div className="prompt">{prompt}</div>
          <div className="checks">
            {result.checks.map((check) => (
              <span className={check.ok ? "ok" : "missing"} key={check.label}>
                {check.label}
              </span>
            ))}
          </div>
        </section>

        <aside className="score">
          <Gauge />
          <strong>{result.score}</strong>
          <p>prompt quality score</p>
          <button onClick={() => setTopic("Customer churn prediction using product analytics")}>
            <RefreshCw size={17} />
            Load example
          </button>
        </aside>
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")!).render(<App />);
