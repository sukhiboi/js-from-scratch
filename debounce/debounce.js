/*
 * debounce(fn, wait)  —  Daily warm-up, 17 Dec 2026
 * Rules: 25 minutes, no AI, no Google.
 *
 * PROBLEM
 * Write debounce(fn, wait) that returns a new function. Calling the new
 * function does NOT call fn straight away. Instead it waits `wait` ms. If the
 * new function is called again before that time is up, the pending call is
 * cancelled and the timer starts again. fn only runs once `wait` ms have
 * passed since the LAST call.
 *
 * EXAMPLES
 *   const log = debounce((msg) => console.log(msg), 300);
 *
 *   log("a"); log("b"); log("c");
 *   // ~300ms later prints only "c"
 *
 *   log("x");
 *   setTimeout(() => log("y"), 500);
 *   // prints "x" at ~300ms, then "y" at ~800ms
 *
 * EDGE CASES
 *   1. Last call wins: fn gets the arguments of the LAST call in a burst.
 *   2. `this` is kept:
 *        const obj = { name: "obj", greet: debounce(function () { console.log(this.name); }, 100) };
 *        obj.greet();  // ~100ms later prints "obj"
 *   3. Separate timers: two debounced functions must not cancel each other.
 *   4. Calls spaced more than `wait` apart each run fn.
 *   5. Never synchronous: nothing happens until `wait` ms have passed.
 *
 * BONUS (only if time is left)
 *   Add a .cancel() method to the returned function:
 *     log("a"); log.cancel();  // prints nothing
 *
 * WRITTEN QUESTION (answer in the README, 3-5 sentences)
 *   "Where does the timer ID live, and why can the next call cancel the
 *    previous call's timer?"
 *
 * Run: node debounce/debounce.js   (takes about 1-2 seconds)
 */

// ============================ YOUR CODE ============================

function debounce(fn, wait) {
    let timerId = null

    const returnFn = function (...args) {
        clearTimeout(timerId)
        timerId = setTimeout(() => fn.apply(this, args), wait)
    };

    Object.defineProperty(returnFn, "cancel", {
        value: () => clearTimeout(timerId),
        writable: false
    })

    return returnFn
}

// ========================= TESTS (don't edit) ======================

const WAIT = 80; // ms used by every test
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const tests = [];

function test(name, body) {
    tests.push({name, body});
}

function expectEqual(actual, expected, label = "") {
    const a = JSON.stringify(actual);
    const e = JSON.stringify(expected);
    if (a !== e) throw new Error(`${label}expected ${e}, got ${a}`);
}

test("does not call fn synchronously or before wait", async () => {
    const calls = [];
    const d = debounce((x) => calls.push(x), WAIT);
    d("a");
    expectEqual(calls, [], "right after the call: ");
    await sleep(WAIT / 2);
    expectEqual(calls, [], `after ${WAIT / 2}ms: `);
    await sleep(WAIT);
    expectEqual(calls, ["a"], `after ${WAIT * 1.5}ms: `);
});

test("a burst of calls runs fn once, with the last call's args", async () => {
    const calls = [];
    const d = debounce((...args) => calls.push(args), WAIT);
    d("a", 1);
    d("b", 2);
    d("c", 3);
    await sleep(WAIT + 50);
    expectEqual(calls, [["c", 3]]);
});

test("each new call restarts the timer", async () => {
    const calls = [];
    const d = debounce((x) => calls.push(x), WAIT);
    d("a");
    await sleep(WAIT / 2);
    d("b");
    await sleep(WAIT * 0.75); // "a" would have fired by now if the timer wasn't restarted
    expectEqual(calls, [], "before the restarted timer is up: ");
    await sleep(WAIT);
    expectEqual(calls, ["b"], "after the restarted timer: ");
});

test("calls spaced more than wait apart each run fn", async () => {
    const calls = [];
    const d = debounce((x) => calls.push(x), WAIT);
    d("x");
    await sleep(WAIT + 50);
    d("y");
    await sleep(WAIT + 50);
    expectEqual(calls, ["x", "y"]);
});

test("keeps `this`", async () => {
    let seen;
    const obj = {
        name: "obj",
        greet: debounce(function () {
            seen = this && this.name;
        }, WAIT),
    };
    obj.greet();
    await sleep(WAIT + 50);
    expectEqual(seen, "obj", "this.name: ");
});

test("two debounced functions have separate timers", async () => {
    const calls = [];
    const first = debounce((x) => calls.push(x), WAIT);
    const second = debounce((x) => calls.push(x), WAIT);
    first("first");
    second("second");
    await sleep(WAIT + 50);
    expectEqual(calls.slice().sort(), ["first", "second"]);
});

test("BONUS: .cancel() stops the pending call", async () => {
    const calls = [];
    const d = debounce((x) => calls.push(x), WAIT);
    if (typeof d.cancel !== "function") throw new Error("cancel not implemented (bonus)");
    d("a");
    d.cancel();
    await sleep(WAIT + 50);
    expectEqual(calls, [], "after cancel: ");
    d("b");
    await sleep(WAIT + 50);
    expectEqual(calls, ["b"], "still works after cancel: ");
});

(async () => {
    let passed = 0;
    let failed = 0;
    console.log("\ndebounce(fn, wait)\n");
    for (const {name, body} of tests) {
        try {
            await body();
            passed++;
            console.log(`  ✓ ${name}`);
        } catch (err) {
            failed++;
            console.log(`  ✗ ${name}\n      ${err.message}`);
        }
    }
    console.log(`\n${passed} passed, ${failed} failed\n`);
    process.exitCode = failed ? 1 : 0;
})();
