"use client";

import { useEffect, useRef, useState } from "react";

type Result = { messages: string[]; tests: { name: string; pass: boolean }[]; error?: string };

export function CodePanel({ initialCode, tests, label }: { initialCode: string; tests?: string; label: string }) {
  const [code, setCode] = useState(initialCode);
  const [result, setResult] = useState<Result | null>(null);
  const [running, setRunning] = useState(false);
  const [copyState, setCopyState] = useState("Copy");
  const workerRef = useRef<Worker | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  function stop() {
    workerRef.current?.terminate();
    workerRef.current = null;
    if (timerRef.current) clearTimeout(timerRef.current);
  }

  useEffect(() => () => {
    workerRef.current?.terminate();
    if (timerRef.current) clearTimeout(timerRef.current);
  }, []);

  function run() {
    stop();
    setRunning(true);
    setResult(null);
    try {
      const worker = new Worker("/js-runner.js");
      workerRef.current = worker;
      const finish = (value: Result) => {
        stop();
        setResult(value);
        setRunning(false);
      };
      worker.onmessage = ({ data }: MessageEvent<Result>) => finish(data);
      worker.onerror = () => finish({ messages: [], tests: [], error: "Unable to execute this code." });
      timerRef.current = setTimeout(() => finish({ messages: [], tests: [], error: "Execution timed out after 2 seconds." }), 2000);
      worker.postMessage({ code, tests });
    } catch {
      stop();
      setRunning(false);
      setResult({ messages: [], tests: [], error: "Code execution is not available in this browser." });
    }
  }

  async function copy() {
    try { await navigator.clipboard.writeText(code); setCopyState("Copied"); }
    catch { setCopyState("Copy failed"); }
  }

  return (
    <div className="code-panel">
      <div className="code-toolbar">
        <span className="code-file"><span className="file-dot" />{label}</span>
        <div className="toolbar-actions">
          <button type="button" onClick={copy}>{copyState}</button>
          <button type="button" onClick={() => { stop(); setRunning(false); setResult(null); setCode(initialCode); setCopyState("Copy"); }}>Reset</button>
          <button type="button" className="primary-button" onClick={run} disabled={running}>{running ? "Running…" : tests ? "Run tests" : "▶ Run code"}</button>
        </div>
      </div>
      <div className="editor">
        <div aria-hidden="true" className="line-numbers">{code.split("\n").map((_, i) => <div key={i}>{i + 1}</div>)}</div>
        <textarea aria-label={tests ? "Your JavaScript solution" : "Editable JavaScript example"} value={code} onChange={e => { setCode(e.target.value); setCopyState("Copy"); }} rows={Math.max(7, code.split("\n").length)} spellCheck={false} wrap="off" />
      </div>
      <div className="console-panel" aria-live="polite">
        <span className="console-label">{tests ? "Test results" : "Output"}</span>
        {!result && <p className="muted">{running ? "Executing JavaScript…" : tests ? "Run your solution to check the test cases." : "Run the example to see the result here."}</p>}
        {result?.messages.map((message, i) => <pre key={i}>{message}</pre>)}
        {result?.tests.map((test, i) => <p key={i} className={test.pass ? "success-text" : "error-text"}>{test.pass ? "✓" : "✕"} {test.name}</p>)}
        {result?.error && <pre className="error-text">{result.error}</pre>}
        {result && !result.error && !result.messages.length && !result.tests.length && <p className="muted">Finished — no output.</p>}
      </div>
    </div>
  );
}
