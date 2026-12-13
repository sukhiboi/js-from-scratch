const countChars = (input) => {

    const str = input.replaceAll(" ", "")
        .toLowerCase()

    const map = {}

    if (str.length === 0) return map

    for (let i = 0; i < str.length; i++) map[str[i]] = (map[str[i]] ?? 0) + 1

    return map
}

console.log(`"hello" -> ${JSON.stringify(countChars("hello"))}`)
console.log(`"" -> ${JSON.stringify(countChars(""))}`)
console.log(`"hi hi" -> ${JSON.stringify(countChars("hi hi"))}`)
console.log(`"AaA" -> ${JSON.stringify(countChars("AaA"))}`)
console.log(`"Hi hi" -> ${JSON.stringify(countChars("Hi hi"))}`)
