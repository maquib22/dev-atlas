import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";

const source = readFileSync(new URL("../public/js-runner.js", import.meta.url), "utf8");
function execute(code, tests) {
  let result;
  const self = { postMessage(value) { result = value; } };
  runInNewContext(source, { self });
  self.onmessage({ data: { code, tests } });
  return JSON.parse(JSON.stringify(result));
}

test("captures console output", () => {
  assert.deepEqual(execute("console.log(2 + 3); console.log({ active: true });"), {
    messages: ["5", '{"active":true}'], tests: [],
  });
});

test("reports passing and failing implementation tests", () => {
  const result = execute("function double(n) { return n * 2; }", 'return [{name:"correct",pass:double(4)===8},{name:"incorrect",pass:double(4)===4}];');
  assert.deepEqual(result.tests, [{ name: "correct", pass: true }, { name: "incorrect", pass: false }]);
});

test("reports syntax and runtime errors", () => {
  assert.match(execute("const = ;").error, /SyntaxError/);
  assert.match(execute("throw new Error('failed')").error, /failed/);
});

test("caps recorded log entries", () => {
  assert.equal(execute("for (let i = 0; i < 150; i++) console.log(i)").messages.length, 100);
});
