function once(fn) {
    let executedOnce = false;
    let output = null

    return function (...args) {
        if (executedOnce) return output
        output = fn.apply(this, args)
        executedOnce = true
        return output
    }
}

const init = once(() => {
    console.log("init");
    return 42;
});

console.log(init()); // logs "init", returns 42
console.log(init()); // logs nothing, returns 42

const add = once((a, b) => a + b);
console.log(add(2, 3)); // 5
console.log(add(10, 10)); // still 5


const withThis = once(function() {return this.x})
console.log(withThis.apply({x: 3}))
console.log(withThis.apply({x: 10}))
