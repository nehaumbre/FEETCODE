const wordCounter = (string) => {

    let modified = string.toLowerCase().trim().split(/\s+/);

    let uniqueword = []
    let result = []

    modified.forEach( (word) => {
            if (!uniqueword.includes(word)) {
                uniqueword.push(word)
            }
        }
    )

    uniqueword.forEach( (word) => {
            let count = modified.filter( (item) => item === word).length
            result.push([word, count])
        }
    )

    return result
}

console.table(wordCounter('Hell on hell on   earth bro'))



//using map

const wordCounterr = (string) => {

    let modified = string.toLowerCase().trim().split(/\s+/);

    const result = new Map()

    for (const word of modified) {
        result.set(word, (result.get(word) || 0) + 1)
    }

    return result
}

console.table(wordCounterr('Hell on hell on   earth bro'))


//two sum refcatored using map


const twoSum = (nums, target) => {
    const map = new Map()

    for (const [i,num] of nums.entries()) {
        const complement = target - num

        if (map.has(complement)) {
            return [map.get(complement), i]
        }

        map.set(num, i)
    }

    return []
}

console.log(twoSum([2, 7, 11, 15], 9));

