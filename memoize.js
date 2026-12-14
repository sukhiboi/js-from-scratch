const findMatch = (memory, thisArg, argList) => {
    if(!memory.has(thisArg)) return {found: false}

    let memoryMatch = memory.get(thisArg);

    for (let i = 0; i < argList.length; i++) {
        if(!memoryMatch.has(argList[i])) return {found: false}
        memoryMatch = memoryMatch.get(argList[i])
    }

    return {found: true, matchedOutput: memoryMatch.get(argList[argList.length - 1])}
}

const setMemory = (memory, thisArg, argList, output) => {
    const data = [...argList, output]

    let memoryForArgs = null
    for (let i = data.length - 1; i >= 0; i--) {
        if (memoryForArgs === null) {
            memoryForArgs = new Map([[data[i - 1], data[i]]])
        }
        if((i - 1) < 0) break
        memoryForArgs = new Map([[data[i - 1], memoryForArgs]])
    }

    memory.set(thisArg, memoryForArgs)
}

function memoize(fn) {

    const memory = new Map()


    return function (...args) {
        const match = findMatch(memory, this, args)

        if (match.found) return match.matchedOutput

        const output = fn.apply(this, args)
        setMemory(memory, this, args, output)
        return output
    }
}

const square = memoize((n) => {
    console.log("computing", n);
    return n * n;
});
// const a = {x: 10}
// square.apply(a, [4])
// square.apply(a, [4])
console.log(square(4)); // logs "computing 4", returns 16
console.log(square(4)); // logs nothing, returns 16
console.log(square(5)); // logs "computing 5", returns 25

const add = memoize((a, b) => { console.log("adding"); return a + b; });
console.log(add(1, 2)); // logs "adding", returns 3
console.log(add(1, 2)); // logs nothing, returns 3
console.log(add(2, 1)); // logs "adding" (different arguments), returns 3
console.log(add(2, 1)); // logs nothing, returns 3

const findMin = memoize(function(...args) {console.log("finding"); return Math.min(this.neededMinimum, ...args)})
const thisArg1 = {neededMinimum: 2};
console.log(findMin.apply(thisArg1, [8, 7, 4]))
console.log(findMin.apply({neededMinimum: 10}, [8, 7, 6]))
console.log(findMin.apply(thisArg1, [8, 7, 4]))
