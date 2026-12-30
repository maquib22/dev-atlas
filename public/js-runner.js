/* Local educational runner. A fresh worker is created per execution. */
self.onmessage = ({ data }) => {
  const messages = [];
  const format = (value) => {
    if (typeof value === "string") return value;
    try { return JSON.stringify(value) ?? String(value); }
    catch { return String(value); }
  };
  const capture = (...args) => {
    if (messages.length < 100) messages.push(args.map(format).join(" ").slice(0, 2000));
  };
  try {
    const localConsole = { log: capture, info: capture, warn: capture, error: capture };
    const run = new Function("console", '"use strict";\n' + data.code + "\n" + (data.tests || ""));
    const tests = run(localConsole);
    self.postMessage({ messages, tests: Array.isArray(tests) ? tests : [] });
  } catch (error) {
    self.postMessage({ messages, tests: [], error: String(error) });
  }
};
