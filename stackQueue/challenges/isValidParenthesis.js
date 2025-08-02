
const isValidParenthesis = (str) => {

    const stack = []; // Use stack to keep track of opening brackets

    // Map closing brackets to their corresponding opening brackets
    const map = {
        "(" : ")",
        "{" : "}",
        "[" : "]"
    }

    // Map closing brackets to their corresponding opening brackets
    for (let char of str) {
        if (map[char]) {

            //opening bracket
            // If it's an opening bracket (because it's a key in the map), push it to the stack
            stack.push(char);

        } else {
            // If it's a closing bracket
            // Pop the last opened bracket from the stack
            const topOfStack = stack.pop();

            // Check if the last opened matches the current closing bracket
            // If not, it's invalid
            if (map[topOfStack] !== char) return false;
        }
    }

    // After processing all characters,
    // if the stack is empty, all brackets were matched correctly
    return stack.length === 0;
}

console.log(isValidParenthesis("()[]{}"));
console.log(isValidParenthesis("(]"));
console.log(isValidParenthesis("{[]}"));
isValidParenthesis("(((("); false


/*

🔍 Problem Summary:
Given a string of only brackets ()[]{}, check if the brackets are valid.
A valid string:
Every opening bracket has a matching closing bracket
Brackets close in the correct order

✅ What You Need to Know:
1. Use a Stack
Why? Because you need Last-In, First-Out (LIFO) behavior:
The last opened bracket must be closed first — just like undoing parentheses.

2. Use a Map (object)
To track which opening matches which closing:
const map = {
  "(": ")",
  "{": "}",
  "[": "]"
};

3. Loop Through the String
For every character:
    If it's an opening bracket → push to stack
    If it's a closing bracket →
        pop from the stack
        Check if it matches using the map
        If mismatch → return false

At the end:
If the stack is empty → ✅ valid
If the stack still has brackets → ❌ invalid


🧠 Common Struggles (You Faced)

❗ Why return stack.length === 0?
You asked: “Why not just return true at the end?”
Because if there are leftover opening brackets (e.g. "((("), the loop won’t catch it — only the final stack check will.

❗ Why const for stack?
You wondered: “Isn’t const supposed to mean constant?”
Yes — but:
const means the reference can’t change
You can mutate the array (push, pop, etc.)
So const stack = [] is totally fine ✅


*/