// 1. Make the string lowercase
// 2. Convert string to array
// 3. Capitalize each word
// 3. Convert array back to string


const capitalizated = (str) => {

    let words = str.toLowerCase().split(" ");
    let capiWords = words.map(word => word[0].toUpperCase() + word.slice(1));
    return capiWords.join(" ");
}

console.log(capitalizated("HELLO woRld"));

// word.slice(1) means: Take everything in the string starting from index 1 to the end
// If word = "banana":
// word[0] = "b"
// word[0].toUpperCase() = "B"
// word.slice(1) = "anana" (removes the first character)