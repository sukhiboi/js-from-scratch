const findMatch = (memory, thisArg, argList) => {
    if (!memory.has(thisArg)) return {found: false}

    let memoryMatch = memory.get(thisArg);

    for (let i = 0; i < argList.length; i++) {
        const result = memoryMatch.find(map => map.has(argList[i]))
        if (result === undefined) return {found: false}
        memoryMatch = result.get(argList[i])
    }

    return {found: true, matchedOutput: memoryMatch}
}

const setMemory = (memory, thisArg, argList, output) => {
    const data = [thisArg, ...argList]
    let ref = memory
    for (let i = 0; i < data.length - 1; i++) {

        const find = (ref.get(data[i]) ?? []).find(map => map.get(data[i]) === data[i + 1])
        if (find !== undefined) {
            ref = find
        } else {
            const tempMap = new Map([[data[i + 1], null]])
            ref.set(data[i], [...(ref.get(data[i]) ?? []), tempMap])
            ref = tempMap
        }
    }
    ref.set(data[data.length - 1], output)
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
console.log(square(4)); // logs "computing 4", returns 16
console.log(square(4)); // logs nothing, returns 16
console.log(square(5)); // logs "computing 5", returns 25
console.log(square(4)); // logs nothing, returns 16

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