const countChars = (str) => {
    const map = {}

    if (str.length === 0) return map

    for (let i = 0; i < str.length; i++) map[str[i]] = (map[str[i]] ?? 0) + 1

    return map
}

console.log(`"hello" -> ${JSON.stringify(countChars("hello"))}`)
console.log(`"" -> ${JSON.stringify(countChars(""))}`)
