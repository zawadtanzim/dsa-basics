
// A function that calls itself to solve smaller parts of a problem.

// How Recursion Works (Call Stack)
// JavaScript uses a call stack: last-in, first-out (LIFO).
// Every recursive call is added to the stack.
// Once it hits the base case, it returns back through the stack — popping one by one.

function countDown (n) {
    if (n <= 0) {  // Base case
        console.log("done"); 
        return;
    }
    
    console.log(n);
    countDown (n -1);  // Recursive call
}
countDown(5);

/*

context: how return works after the base case return
"we are already at the bottom of that function, kind of equals to return" ! 
Yes! After a recursive call finishes, we’re basically sitting at the end of the function body,
and there's nothing else left — so JavaScript just finishes that call and pops it off the call stack.

*/



function CountDown (n) {
    if (n <= 0) {
        console.log("done");
        return;
    }
    
    console.log("before:", n); // Before the recursive call → this is like going down (descending).
    CountDown (n -1);
    console.log("after:", n);  // After the recursive call → this is like coming back up (ascending).
}
CountDown(5);





function factorial (n) {
    if (n === 1) {
        return 1;
    }

    return n * factorial(n - 1);
}
console.log(factorial(5));
// 5! = 5 * 4 * 3 * 2 * 1 = 120


/*

return n * factorial(n - 1);

This means:
Wait for the result of factorial(n - 1)
Then multiply that with n
Then return that full result to the caller above

*/





function fibonacci (n) {
    if (n === 1) { // base case 1
        return 1;
    }
    if (n === 0) {
        return 0; // base case 2
    }

    return fibonacci(n -1) + fibonacci(n - 2); // recursive case
}
console.log(fibonacci(3));
// Fibonacci sequence
// Position:     0   1   2   3   4   5   6   7
// Value:        0   1   1   2   3   5   8  13

// if we want to print the whole sequence
for (let i = 0; i <= 3; i++) {
    console.log(fibonacci(i))
}

/*

fib(3)
├── fib(2)
│   ├── fib(1) → 1
│   └── fib(0) → 0
└── fib(1) → 1


Step-by-step breakdown:

fib(3) calls fib(2) and fib(1)
fib(2) calls fib(1) and fib(0)
fib(1) returns 1 (base case)
fib(0) returns 0 (base case)
So fib(2) = fib(1) + fib(0) = 1 + 0 = 1

Meanwhile, fib(1) returns 1 (base case)
So fib(3) = fib(2) + fib(1) = 1 + 1 = 2

Summary:
fib(3) breaks down into fib(2) + fib(1)
fib(2) breaks down into fib(1) + fib(0)
Base cases fib(1) and fib(0) return 1 and 0
Results bubble back up to calculate the final answer: 2


*/