
function reverseString (str) {

    // Create an empty stack
    const stack = [];

    // Push each character of the string onto the stack
    for (let char of str) {
        stack.push(char);
    }

    let reversedStr = "";

    // Pop characters from the stack and build the reversed string
    while (stack.length > 0) {  // while (stack.length) is the same as while (stack.length > 0)
        reversedStr = reversedStr + stack.pop(); // += is a cleaner way to add to a string
    }

    return reversedStr;
}

console.log(reverseString("hello world"));