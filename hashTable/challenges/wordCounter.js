

function wordCounter (text) {
    const wordMap = {}
    const words = text.toLowerCase().split(" ");
    console.log(words)
    for (let i = 0; i < words.length; i++) {
        const word = words[i]
        if(wordMap[word]) {
            wordMap[word] += 1;
        } else {
            wordMap[word] = 1;
        }
    }
    return wordMap;
}

const text = "Zawad Tanzim zawad tanzim"
console.log(wordCounter(text));