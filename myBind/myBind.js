/*
 * Function.prototype.myBind  —  Daily warm-up, 18 Dec 2026
 * Rules: 25 minutes, no AI, no Google.
 *
 * PROBLEM
 * Implement Function.prototype.myBind(thisArg, ...presetArgs) so that it
 * behaves like the built-in bind. It returns a NEW function. When that new
 * function is called, it runs the original function with `this` set to
 * thisArg, and with presetArgs placed before any arguments given at call time.
 * Don't use the built-in bind. call and apply are allowed.
 *
 * EXAMPLES
 *   const user = { name: "Sukhi" };
 *   function greet(greeting, punct) { return `${greeting}, ${this.name}${punct}`; }
 *
 *   const hi = greet.myBind(user, "Hi");
 *   hi("!");  // "Hi, Sukhi!"
 *   hi("?");  // "Hi, Sukhi?"
 *
 *   const full = greet.myBind(user, "Hey", ".");
 *   full();   // "Hey, Sukhi."
 *
 * EDGE CASES
 *   1. Returns the original function's return value.
 *   2. Preset args come first, call-time args are added after them.
 *   3. The bound `this` sticks:
 *        const obj2 = { name: "X", f: hi };
 *        obj2.f("!");                    // still "Hi, Sukhi!"
 *   4. Binding again does nothing:
 *        hi.myBind({ name: "Other" })("!");  // still "Hi, Sukhi!"
 *   5. The original is untouched after binding:
 *        greet.call({ name: "Z" }, "Yo", "!");  // "Yo, Z!"
 *
 * BONUS (only if time is left)
 *   Make it work with `new`:
 *     function Point(x, y) { this.x = x; this.y = y; }
 *     const P = Point.myBind(null, 1);
 *     const p = new P(2);
 *     // p.x === 1, p.y === 2, p instanceof Point === true
 *   Hint: inside the bound function, how can you tell whether it was called
 *   with `new`?
 *
 * WRITTEN QUESTION (answer in the README, 3-5 sentences)
 *   "Why does a method lose its `this` when you pass it as a callback, like
 *    setTimeout(obj.method, 100), and how does bind fix it?"
 *
 * Run: node myBind/myBind.js
 */

// ============================ YOUR CODE ============================

Function.prototype.myBind = function (thisArg, ...presetArgs) {
  const orgFn = this
  return function (...args) {
    const isNew = new.target;
    if (isNew) this.__proto__ = orgFn.prototype
    return orgFn.apply(isNew ? this : (thisArg ?? null), [...presetArgs, ...args])
  }
};

// ========================= TESTS (don't edit) ======================

let passed = 0;
let failed = 0;

function test(name, body) {
  try {
    body();
    passed++;
    console.log(`  ✓ ${name}`);
  } catch (err) {
    failed++;
    console.log(`  ✗ ${name}\n      ${err.message}`);
  }
}

function expectEqual(actual, expected, label = "") {
  if (!Object.is(actual, expected)) {
    throw new Error(`${label}expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`);
  }
}

const user = { name: "Sukhi" };
function greet(greeting, punct) {
  return `${greeting}, ${this.name}${punct}`;
}

console.log("\nFunction.prototype.myBind\n");

test("examples from the problem", () => {
  const hi = greet.myBind(user, "Hi");
  expectEqual(hi("!"), "Hi, Sukhi!", 'hi("!"): ');
  expectEqual(hi("?"), "Hi, Sukhi?", 'hi("?"): ');
  const full = greet.myBind(user, "Hey", ".");
  expectEqual(full(), "Hey, Sukhi.", "full(): ");
});

test("returns a new function", () => {
  const hi = greet.myBind(user, "Hi");
  expectEqual(typeof hi, "function", "typeof: ");
  if (hi === greet) throw new Error("returned the original function instead of a new one");
});

test("returns the original function's return value", () => {
  const result = { ok: true };
  const f = function () { return result; };
  if (f.myBind(null)() !== result) throw new Error("did not return fn's return value");
  expectEqual((() => undefined).myBind(null)(), undefined);
});

test("preset args come first, call-time args after", () => {
  const list = function (...args) { return args.join(","); };
  expectEqual(list.myBind(null, 1, 2)(3, 4), "1,2,3,4");
  expectEqual(list.myBind(null)(3, 4), "3,4", "no preset args: ");
  expectEqual(list.myBind(null, 1, 2)(), "1,2", "no call-time args: ");
});

test("the bound `this` sticks", () => {
  const hi = greet.myBind(user, "Hi");
  const obj2 = { name: "X", f: hi };
  expectEqual(obj2.f("!"), "Hi, Sukhi!", "as a method of another object: ");
  expectEqual(hi.call({ name: "X" }, "!"), "Hi, Sukhi!", "with .call: ");
  expectEqual(hi.apply({ name: "X" }, ["!"]), "Hi, Sukhi!", "with .apply: ");
});

test("binding again does nothing", () => {
  const hi = greet.myBind(user, "Hi");
  expectEqual(hi.myBind({ name: "Other" })("!"), "Hi, Sukhi!");
});

test("the original function is untouched", () => {
  greet.myBind(user, "Hi");
  expectEqual(greet.call({ name: "Z" }, "Yo", "!"), "Yo, Z!");
});

test("doesn't use the built-in bind", () => {
  const realBind = Function.prototype.bind;
  Function.prototype.bind = function () { throw new Error("built-in bind used"); };
  try {
    expectEqual(greet.myBind(user, "Hi")("!"), "Hi, Sukhi!");
  } finally {
    Function.prototype.bind = realBind;
  }
});

test("BONUS: works with `new`", () => {
  function Point(x, y) { this.x = x; this.y = y;}
  const P = Point.myBind(null, 1);
  const p = new P(2);
  expectEqual(p.x, 1, "p.x: ");
  expectEqual(p.y, 2, "p.y: ");
  expectEqual(p instanceof Point, true, "p instanceof Point: ");
});

console.log(`\n${passed} passed, ${failed} failed\n`);
process.exitCode = failed ? 1 : 0;
