// https://www.youtube.com/watch?v=XE4VP_8Y0BU
// https://www.youtube.com/watch?v=ceqwscS_muA

// We’ll do this in 3 steps:
//     Write the base case for recursion.
//     Partition the array based on the pivot (last element).
//     Recursively sort the left and right subarrays.


function quickSort(arr) {
    if(arr.length < 2) {
        return arr;
    }

    const pivot = arr[arr.length - 1];
    const left = [];
    const right = [];

    for (let i = 0; i < arr.length - 1; i++) {
        if(arr[i] < pivot) {
            left.push(arr[i]);
        } else {
            right.push(arr[i]);
        }
    }

    return [...quickSort(left), pivot, ...quickSort(right)];
}

const arr = [8, 20, -2, 4, -6]
console.log(quickSort(arr)); // [-6, -2, 4, 8, 20]

/*

1️⃣ First Call:
    Pivot: -6
    Left: [] (no elements < -6)
    Right: [8, 20, -2, 4]
    Recursive calls on left ([]) and right.

2️⃣ Right Side: [8, 20, -2, 4]
    Pivot: 4
    Left: [-2]
    Right: [8, 20]

3️⃣ Right Side of Right: [8, 20]
    Pivot: 20
    Left: [8]
    Right: []

All arrays now reach base case (length <= 1), so we bubble up:

quickSort([8]) → [8]
quickSort([20]) → [20]
→ combine: [8, 20]


quickSort([8]) → [8]
quickSort([20]) → [20]
→ combine: [8, 20]


Left = [], Pivot = -6, Right = [-2, 4, 8, 20]
→ Final: [-6, -2, 4, 8, 20]


🔁 Recursive Return Combines Like:
return [...quickSort(left), pivot, ...quickSort(right)];



Key Takeaway
The sorting idea is simple: "put smaller values on one side, larger on the other."
But what makes Quick Sort elegant is how we combine recursion + partitioning + merging — it's not just what we do,
but how we build on small ideas with structure.

*/

/*

| Case    | Time       | Space |
| ------- | ---------- | ----- |
| Best    | O(n log n) | O(n)  |
| Average | O(n log n) | O(n)  |
| Worst   | O(n²)      | O(n)  |  // Let’s say we always pick the last element as the pivot (very common). [1, 2, 3, 4, 5]
                                  // If you always pick the last element (e.g., 5), then:
                                  // Everything else is smaller, so it all goes to the left
                                  // Right side is empty



✨ Great insight you had:
“I thought every recursion is log n… then I saw a for loop inside the recursion — so it's n × log n.


💥 Worst Case = Terrible Pivot Choices
Quicksort relies on splitting the array into two roughly equal halves using a pivot. But in the worst case, the pivot doesn't split things evenly.

Let's say you're always choosing the last element as the pivot, and the array is already sorted:
[1, 2, 3, 4, 5] // sorted array
pivot = 5 (last element)

Now what happens when we partition?
    Everything is less than 5, so we put everything on the left.
    The pivot is at the end, and nothing is on the right.
    So we get this:

Left side: [1, 2, 3, 4] (size n-1)
Right side: [] (size 0)

And we keep doing the same thing recursively:

[1, 2, 3, 4] → pivot 4 → left: [1, 2, 3]
[1, 2, 3] → pivot 3 → left: [1, 2]
[1, 2] → pivot 2 → left: [1]
➡️ Instead of dividing the array in half, we're shrinking it by just 1 element each time.

This creates a recursion tree with:
    n levels deep (because we shrink size by 1 each time),
    and each level does O(n) work (partitioning).
So total time becomes: 
O(n) work × O(n) levels = O(n²)




✅ At each level of recursion (space complexity):
    Creating new arrays of up to n elements (combined left + right)
    Then recursively calling quicksort on each of those
    And at the end, concatenating the sorted left, pivot, and right into a new array

So even though you’re breaking the array into parts, at every level, you still allocate new arrays with combined total size = n.
In JavaScript, when recursion finishes, the memory from those arrays is freed.

*/

/*

Quick Sort with left and right arrays ( <= ):
This method does not swap elements inside the same array, so it preserves order (stable)

    for (let i = 0; i < arr.length - 1; i++) {
        if(arr[i] <= pivot) {
            left.push(arr[i]);
        } else {
            right.push(arr[i]);
        }
    }

The classic Quick Sort algorithm is usually taught with in-place swapping because it:
    Saves memory (no extra arrays),
    Is faster in practice,
    But is not stable because swapping changes the order of equal elements.

*/
