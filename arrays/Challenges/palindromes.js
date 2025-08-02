// when you reverse a given string, it should be the same as the original string
// level -> level

// 1. Convert string to array
// 2. Reverse the array 
// 3. Convert array back to string
// 4. Compare strings


const palindrome = (str) => str.split("").reverse().join("") === str;

console.log(palindrome("level"));