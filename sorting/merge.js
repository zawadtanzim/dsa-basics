
// https://www.youtube.com/watch?v=qInXNtKaf4Q
// https://www.youtube.com/watch?v=wXZyuJqNk9U

function mergeSort(arr) {

    if(arr.length < 2) {
        return arr;
    }

    const mid = Math.floor(arr.length / 2);
    const leftArr = arr.slice(0, mid);  // don't use splice cause it mutates the original arrayt. 
    const rightArr = arr.slice(mid);    // so after leftArr the main array changes and the logic we used here dont work

    // console.log("arr:", arr);
    // console.log("left:", leftArr);
    // console.log("right:", rightArr);

    return merge(mergeSort(leftArr), mergeSort(rightArr));

}

function merge(leftArr, rightArr) {
    const sortedArr = [];

    while(leftArr.length && rightArr.length) {

        if(leftArr[0] <= rightArr[0]) {
            sortedArr.push(leftArr.shift());
        } else {
            sortedArr.push(rightArr.shift());
        }
    }

    return [...sortedArr, ...leftArr, ...rightArr];
}

console.log(mergeSort([4, 2, 7, 1])); // [1, 2, 4, 7]


/*
Struggled:

1. Understanding the Recursion Depth:
    You were confused why merge was working with just [1] and [4] or [4] and [2].
    It felt like merge sort was being passed 4 elements all at once — but it never is.
    Key idea: merge sort always splits until base case (length 1), then builds back up by merging 2 small sorted arrays at a time.

2. How the Recursion Calls Flow?
    You asked if the recursive calls mergeSort(left) and mergeSort(right) run side-by-side or wait.
    The answer: They go one after the other (left first), and each call waits for its own recursion to return.

return merge(mergeSort(left), mergeSort(right));
    First mergeSort(left) finishes
    Then mergeSort(right) starts
    Then their return values are passed into merge(...)


    You were unsure what gets merged with what, and when.

3. Merging Phase
    You were unsure what gets merged with what, and when.
    You understood better after seeing:

[4, 2, 7, 1] → [4, 2] and [7, 1]
[4, 2] → [4] and [2] → merge → [2, 4]
[7, 1] → [7] and [1] → merge → [1, 7]
final merge → merge([2, 4], [1, 7]) = [1, 2, 4, 7]

*/

/*


⏱️ Time Complexity

| Case       | Time       | Why?                                                       |
| ---------- | ---------- | ---------------------------------------------------------- |
| Best Case  | O(n log n) | Every level splits the array (log n) and merges n elements |
| Average    | O(n log n) | Same logic — consistent split + merge behavior             |
| Worst Case | O(n log n) | Even in worst case, no extra comparisons like Quick Sort   |

Explanation:
1. Divide step: Each time you split the array in half → that’s a division by 2 → happens about log₂ n times → this is the "depth" of recursion → O(log n)
2. Merge step: At each level of recursion, you merge all n elements once → O(n) work per level
so Total time: Since you do O(n) work at each of the O(log n) levels, the total time is:  O(nlogn)

tldr: 	Dividing array log n times; merging n elements per level


🧩 Space Complexity: O(n)

Merge sort requires extra space to hold the merged arrays (like your sortedArr).At each recursion level, you create new arrays
Key Insight: At each level, the total number of elements being merged is still n
Space: O(n) — because the extra arrays created across all levels total to about n elements worth of storage


💡 “If at each of the log n levels we create new arrays... shouldn’t that be O(n log n) space?”
in time complexity You’re doing O(n) work per level, and there are log n levels, so Time = O(n log n)

but in space complexity:
You’re not accumulating new arrays for each level on top of each other.
    Each recursive call stack goes down to the base (that’s the log n depth)
    But once you merge, those temporary arrays are discarded
    You're reusing space after each merge

Imagine you're working on one layer at a time. Even though you do this for multiple layers, you're not storing all those layers in memory at once.


🧾 Final Summary:

| Concept          | Value        | Why                                                                     |
| ---------------- | ------------ | ----------------------------------------------------------------------- |
| Time Complexity  | `O(n log n)` | `log n` levels × `O(n)` work per level                                  |
| Space Complexity | `O(n)`       | Temp arrays hold up to `n` items per level, but reused — not multiplied |


*/

/*

is Merge Sort stable?
✅ YES — merge sort can be stable if implemented carefully.

example: const arr = [2, 4, 1a, 1b, 7, 6];
Let’s imagine 1a and 1b are two different 1s — maybe 1a came first in the original array and 1b later

Goal: If we sort this, a stable sort should keep 1a before 1b in the final result.

When you merge two sorted arrays, you compare like this:
if (left[i] <= right[j]) {
    result.push(left[i]);
    i++;
} else {
    result.push(right[j]);
    j++;
}

👀 Notice the <= instead of just <?
    That = is what ensures stability
    It says: If the elements are equal, take the one from the left array first

That means: 1a (from the left) will be picked before 1b (from the right), preserving order.

But if you wrote: if (left[i] < right[j])
That breaks stability, because it lets 1b (from right) jump ahead of 1a.

🧾 Summary:

| Sort Type      | Stable?        | Depends on…                            |
| -------------- | -------------- | -------------------------------------- |
| Merge Sort     | ✅ Yes          | Using `<=` in comparisons during merge |
| Quick Sort     | ❌ No (usually) | Partitions don't preserve order        |
| Bubble Sort    | ✅ Yes          | Swaps only when needed                 |
| Insertion Sort | ✅ Yes          | Maintains original order for equals    |

*/