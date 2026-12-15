/*
 * memoize(fn)  —  Daily warm-up, 15 Dec 2026
 * Rules: 25 minutes, no AI, no Google.
 *
 * PROBLEM
 * Write memoize(fn) that returns a new function. The new function takes the
 * same arguments as fn and returns the same result, but if it is called again
 * with the SAME arguments it returns the stored result instead of calling fn.
 *
 * EXAMPLES
 *   let calls = 0;
 *   const slowSquare = (n) => { calls++; return n * n; };
 *   const fastSquare = memoize(slowSquare);
 *   fastSquare(4);  // 16, calls = 1
 *   fastSquare(4);  // 16, calls = 1  (cached)
 *   fastSquare(5);  // 25, calls = 2
 *
 *   const fastAdd = memoize((a, b) => a + b);
 *   fastAdd(1, 2);  // 3, add called
 *   fastAdd(1, 2);  // 3, cached
 *   fastAdd(2, 1);  // 3, add called again (different args)
 *
 * EDGE CASES
 *   1. Multiple arguments: (1, 2) and (2, 1) are different calls.
 *   2. Falsy results: if fn returns 0, false, "" or undefined, still use the cache.
 *   3. No arguments: memoize(() => Math.random()) returns the same number every time.
 *   4. Separate caches: two memoized functions must not share a cache.
 *   5. Key collisions: f(1) and f("1") should not return each other's result.
 *      If your approach can't tell them apart, write it down as a known limitation.
 *
 * BONUS (only if time is left)
 *   const fib = memoize((n) => n < 2 ? n : fib(n - 1) + fib(n - 2));
 *   fib(50) should return 12586269025 instantly.
 *
 * WRITTEN QUESTION (answer in the README, 3-5 sentences)
 *   "Where does the cache live, and why does it persist between calls?"
 *
 * Run: node memoize/memoize.js
 */

// ============================ YOUR CODE ============================

const RESULT_KEY = Symbol("result")
function memoize(fn) {
  const memory = new Map();

  return function (...args) {
    let root = memory
    const path = [this, ...args]

    for (let i = 0; i <= path.length - 1; i++) {
      if(root.has(path[i])) {
        root = root.get(path[i])
        if(root.has(RESULT_KEY) && i === path.length - 1) return root.get(RESULT_KEY)
        continue
      }
      const node = new Map()
      root.set(path[i], node)
      root = node
    }

    const output = fn.apply(this, args)
    root.set(RESULT_KEY, output)
    return output
  }
}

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

console.log("\nmemoize(fn)\n");

test("returns the same result as fn", () => {
  const sq = memoize((n) => n * n);
  expectEqual(sq(4), 16);
  expectEqual(sq(5), 25);
});

test("calls fn only once for repeated args", () => {
  let calls = 0;
  const sq = memoize((n) => { calls++; return n * n; });
  sq(4); sq(4); sq(4);
  expectEqual(calls, 1, "calls: ");
  sq(5);
  expectEqual(calls, 2, "calls: ");
});

test("multiple arguments: (1, 2) and (2, 1) are different", () => {
  let calls = 0;
  const add = memoize((a, b) => { calls++; return a + b; });
  expectEqual(add(1, 2), 3);
  expectEqual(add(1, 2), 3);
  expectEqual(calls, 1, "calls after (1,2) twice: ");
  expectEqual(add(2, 1), 3);
  expectEqual(calls, 2, "calls after (2,1): ");
});

test("falsy results are cached (0, false, '', undefined)", () => {
  for (const value of [0, false, "", undefined]) {
    let calls = 0;
    const f = memoize(() => { calls++; return value; });
    expectEqual(f("x"), value);
    expectEqual(f("x"), value);
    expectEqual(calls, 1, `calls for ${JSON.stringify(value)}: `);
  }
});

test("no arguments: same value every time", () => {
  const r = memoize(() => Math.random());
  expectEqual(r(), r());
});

test("separate memoized functions have separate caches", () => {
  const double = memoize((n) => n * 2);
  const triple = memoize((n) => n * 3);
  expectEqual(double(3), 6);
  expectEqual(triple(3), 9);
});

test("f(1) and f('1') are different calls", () => {
  const typeOf = memoize((x) => typeof x);
  expectEqual(typeOf(1), "number");
  expectEqual(typeOf("1"), "string");
});

test("a shorter call doesn't answer for a longer one", () => {
  const count = memoize((...args) => args.length);
  expectEqual(count(), 0);
  expectEqual(count(1), 1);
  expectEqual(count(1, 2), 2);
});

test("BONUS: memoized fib(50) is fast", () => {
  const fib = memoize((n) => (n < 2 ? n : fib(n - 1) + fib(n - 2)));
  const start = Date.now();
  expectEqual(fib(50), 12586269025);
  const ms = Date.now() - start;
  if (ms > 100) throw new Error(`took ${ms}ms, expected under 100ms`);
});

console.log(`\n${passed} passed, ${failed} failed\n`);
process.exitCode = failed ? 1 : 0;
