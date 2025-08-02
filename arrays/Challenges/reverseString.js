// convert string to array
// reverse the array
// convert array back to string


const reverseString = (str) => str.split("").reverse().join("");
console.log(reverseString("hello"));




const myString = "apple,banana,orange";
const myArray = myString.split(","); // Splits by comma
console.log(myArray); // Output: ["apple", "banana", "orange"]

const anotherString = "Hello World";
const wordsArray = anotherString.split(" "); // Splits by space
console.log(wordsArray); // Output: ["Hello", "World"]

const charArray = anotherString.split(""); // Splits into individual characters
console.log(charArray); // Output: ["H", "e", "l", "l", "o", " ", "W", "o", "r", "l", "d"]