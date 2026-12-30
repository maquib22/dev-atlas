export type Lesson = {
  id: string;
  title: string;
  description: string;
  level: string;
  paragraphs: string[];
  steps: { title: string; detail: string }[];
  example: string;
  challenge: { title: string; instructions: string; starter: string; tests: string; hint: string };
  quiz: { question: string; options: string[]; answer: number; explanation: string }[];
  interview: string[];
};

export const lessons: Lesson[] = [
  {
    id: "execution-context",
    title: "Execution context",
    description: "Build a mental model of how JavaScript prepares and executes your code.",
    level: "Core JavaScript",
    paragraphs: [
      "An execution context is the runtime's record of the environment where code is evaluated. It tracks bindings, the surrounding lexical environment and other execution state.",
      "When a script begins, JavaScript establishes its top-level context. Calling an ordinary function creates a new function execution context. The engine pushes it onto the call stack, executes the function, and removes it when execution returns.",
      "Before executing statements, the engine establishes declarations according to their scope. A var binding is initialized to undefined, while let and const bindings cannot be accessed before their initialization. This is why the temporal dead zone matters."
    ],
    steps: [
      { title: "Global context", detail: "The script begins and defines the functions." },
      { title: "Function context", detail: "calculateTotal() is called and receives its own local bindings." },
      { title: "Nested call", detail: "applyTax() runs in a new context above calculateTotal()." },
      { title: "Return", detail: "Each function returns and its context is popped from the stack." },
    ],
    example: `function applyTax(amount) {
  return amount * 1.18;
}

function calculateTotal(price, quantity) {
  const subtotal = price * quantity;
  return applyTax(subtotal);
}

console.log(calculateTotal(250, 2));`,
    challenge: {
      title: "Calculate an order total",
      instructions: "Implement calculateTotal(price, quantity, taxRate). Use a local subtotal and return the amount including tax. taxRate is a decimal, such as 0.18. Round the result to two decimal places.",
      starter: `function calculateTotal(price, quantity, taxRate) {
  // Write your implementation here.
}`,
      tests: `return [
  { name: "Includes tax", pass: calculateTotal(250, 2, 0.18) === 590 },
  { name: "Zero quantity", pass: calculateTotal(99, 0, 0.18) === 0 },
  { name: "Rounds to two decimals", pass: calculateTotal(19.99, 3, 0.07) === 64.17 }
];`,
      hint: "First multiply price by quantity. Then multiply the subtotal by (1 + taxRate). Use Math.round(total * 100) / 100."
    },
    quiz: [
      { question: "What happens when a function is called?", options: ["Its execution context is pushed onto the call stack", "A new browser thread is always created", "The global context is deleted", "All local variables become global"], answer: 0, explanation: "An ordinary synchronous function call pushes a context onto the call stack. It is removed when the call returns." },
      { question: "What happens when you access a let binding before initialization?", options: ["It evaluates to null", "It evaluates to undefined", "A ReferenceError is thrown", "The declaration runs immediately"], answer: 2, explanation: "The binding exists but is uninitialized during the temporal dead zone, so accessing it throws a ReferenceError." },
    ],
    interview: ["Explain the relationship between execution contexts and the call stack.", "How do var, let, const and function declarations differ before execution?", "What causes a stack overflow in recursive JavaScript?"]
  },
  {
    id: "variables-and-values",
    title: "Variables & values",
    description: "Understand bindings, primitive values and predictable data transformations.",
    level: "Fundamentals",
    paragraphs: [
      "A variable is a named binding to a value. JavaScript has seven primitive types: undefined, null, boolean, number, bigint, string and symbol. Objects are the remaining type.",
      "Use const when a binding should not be reassigned and let when reassignment is necessary. Const does not make the contents of an object immutable.",
      "JavaScript is dynamically typed: the value has a type, not the binding itself. Explicit conversion and strict equality help make business logic predictable."
    ],
    steps: [
      { title: "Declare", detail: "Create a binding with const or let." },
      { title: "Evaluate", detail: "Evaluate the expression to produce a value." },
      { title: "Initialize", detail: "Associate the binding with the value." },
    ],
    example: `const product = { price: 250 };
const quantity = 3;
const total = product.price * quantity;

console.log(total);
console.log(typeof total);
product.price = 300;
console.log(product.price);`,
    challenge: { title: "Normalize a price", instructions: "Implement normalizePrice(value). Convert a numeric string or number to a number. Return 0 for invalid or negative values.", starter: "function normalizePrice(value) {\n  // Write your implementation here.\n}", tests: 'return [{ name: "Numeric string", pass: normalizePrice("250") === 250 }, { name: "Number", pass: normalizePrice(15) === 15 }, { name: "Invalid", pass: normalizePrice("oops") === 0 }, { name: "Negative", pass: normalizePrice(-20) === 0 }];', hint: "Use Number(value), Number.isFinite(), and a condition for negative values." },
    quiz: [{ question: "Can you change a property of an object assigned to const?", options: ["No, const freezes every object", "Yes, unless the object itself prevents mutation", "Only inside a function"], answer: 1, explanation: "Const prevents reassignment of the binding, not mutation of the object." }],
    interview: ["Explain the difference between a binding and a value.", "Why does typeof null return object?"]
  },
  {
    id: "closures",
    title: "Scope & closures",
    description: "Understand lexical scope, private state and functions that retain access to their environment.",
    level: "Intermediate",
    paragraphs: ["Lexical scope determines which bindings a function can access based on where the function is defined.", "A closure combines a function with access to its lexical environment. Returned functions can still access bindings from their enclosing function after that function returns.", "Closures are useful for private state, event handlers, factories and memoization. Each call to a factory can create independent state."],
    steps: [{ title: "Factory call", detail: "Create an independent count binding." }, { title: "Return function", detail: "The returned function has access to count." }, { title: "Later calls", detail: "Each call updates the same retained binding." }],
    example: `function makeCounter() {
  let count = 0;
  return () => ++count;
}

const first = makeCounter();
const second = makeCounter();
console.log(first());
console.log(first());
console.log(second());`,
    challenge: { title: "Build a counter factory", instructions: "Implement createCounter(start). Return a function that increments its private value by one and returns the new value. Independent counters must not share state.", starter: "function createCounter(start = 0) {\n  // Write your implementation here.\n}", tests: 'const a = createCounter(0); const b = createCounter(10); return [{ name: "Returns a function", pass: typeof a === "function" }, { name: "Retains state", pass: a() === 1 && a() === 2 }, { name: "Independent instances", pass: b() === 11 && a() === 3 }];', hint: "Declare a local variable initialized to start, then return a function that increments it." },
    quiz: [{ question: "Where does a closure obtain its surrounding bindings?", options: ["From the caller's scope", "From the scope where the function was defined", "Only from global variables"], answer: 1, explanation: "JavaScript uses lexical scope, so closures reference the environment where the function was created." }],
    interview: ["How can closures implement private state?", "Why might retaining a closure increase memory usage?"]
  }
];

export const sections = [
  { id: "overview", label: "Overview" },
  { id: "mental-model", label: "Mental model" },
  { id: "examples", label: "Code example" },
  { id: "practice", label: "Implementation" },
  { id: "quiz", label: "Knowledge check" },
  { id: "interview", label: "Interview questions" },
  { id: "notes", label: "My notes" },
];
