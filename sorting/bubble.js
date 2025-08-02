// Bubble Sort compares adjacent pairs and swaps them if they’re in the wrong order. 
// Like bubbles rising to the top, the largest value “bubbles” to the end in each pass.
//  How it works:
//  [5, 3, 8, 4, 2]
//  → Compare 5 and 3 → swap → [3, 5, 8, 4, 2]
//  → Compare 5 and 8 → OK
//  → Compare 8 and 4 → swap → [3, 5, 4, 8, 2]
//  → Compare 8 and 2 → swap → [3, 5, 4, 2, 8] ← largest is at end
//  Repeat the process for the remaining unsorted part.


function bubbleSort(arr) {

    let swapped = true

    while(swapped) {

        swapped = false;

        for (let i = 0; i <= arr.length - 1; i++){
            if(arr[i] > arr[i + 1]) {
                const temp = arr[i];
                arr[i] = arr[i + 1];
                arr[i + 1] = temp;

                swapped = true;
            }
        }

    }

    return arr;

}


console.log(bubbleSort([5, 3, 8, 4, 2])); // [2, 3, 4, 5, 8]

/*

for n elements we need (n - 1) pass to sort because: 
    After each pass, one number is guaranteed to be sorted
    After n - 1 passes, the last number is naturally sorted
    It’s not about zero-based indexing ...(in my mind i was thinking about indexing  or something)


function bubbleSort(arr) {

    for (let i = 1; i <= arr.length - 1; i++) {
        for (let j = 0; j <= arr.length - 1; j++) {
            if(arr[j] > arr[j + 1]){
                const temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }

    return arr;

}

*/


// Time Complexity:

// | Case                  | Time                   |
// | --------------------- | ---------------------- |
// | Best (already sorted) | O(n) with optimization |
// | Average               | O(n²)                  |
// | Worst                 | O(n²)                  |
// | Space                 | O(1) in-place          |
// | Stable                | ✅ Yes                 |


/*
Bubble Sort: O(1) space
What it means: How much extra memory does the algorithm use to do its job?

Bubble Sort: O(1) space
    You’re just swapping values in the same array
    You don’t create a new array or use extra memory that scales with input size
    You only use a few variables: i, j, maybe temp

✅ So: it’s in-place, which means it sorts the array without making a copy

🔴 Example of bad space: O(n) (not in-place)
If you made a new array to store sorted elements, like this:
let sorted = [];
Now your memory grows with the size of the input → O(n)

✅ Rule of Thumb:
| Space  | Meaning                                 |
| ------ | --------------------------------------- |
| `O(1)` | Uses constant memory (in-place)         |
| `O(n)` | Uses extra memory proportional to input |

*/

/*

🧠 Stability in Sorting
A stable sort keeps equal elements in the same original order.
🔍 Why it matters:
    Imagine you’re sorting people by age, but two people have the same age.
    If your sort is stable, their relative order stays the same — which might be important for showing other info like name or ID.

🔁 Is Bubble Sort Stable?
Yes ✅ — because when it compares and swaps, it only swaps if the first element is greater than the second, not equal.
So if two elements are equal, they stay in the same order.

*/

/*
TLDR:
| Term         | Meaning                                                 |
| ------------ | ------------------------------------------------------- |
| `O(1)` space | Algorithm uses **no extra memory**; sorts in-place      |
| Stable sort  | **Equal values** keep their **original relative order** |
*/

/*

Imagine this array: [4a, 2a, 2b, 3]

Here:
    Both 2a and 2b have the value 2, but they are distinct elements.
    2a came before 2b in the original array.

Our goal: Sort this array by value.

✅ Fina Result: [2a, 2b, 3, 4a]
💡 Note: 2a and 2b were never swapped, even though they're equal.


Real-Life Example (Plain Array View)
If you just had: [4, 2, 2, 3]
You wouldn’t “see” which 2 is which — but stability means: The 2 that was first will still come before the second 2 after sorting.

If you used objects or index tracking, that order would remain.

*/