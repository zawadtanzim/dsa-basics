// Concept:
// Selection Sort works by selecting the smallest (or largest) item from the unsorted part of the array and swapping it into the correct position.
// You do this again and again, moving forward through the array.

// in each loop find the min index
// then

function selectionSort(arr) {

    for (let i = 0; i < arr.length - 1; i++) {  // if we have n elemnts we need to loop over (n-1) times (worst case) to sort the array
        let min = i;    // Assume the current index is the minimum

        for (let j = i + 1; j < arr.length; j++) {  // Inner loop: find the actual minimum element from i+1 to end
            if(arr[min] > arr[j]) {
                min = j;
            }
        }

        if(min !== i) {     // Only swap if a new minimum was found (not already in place)
            const temp = arr[i];
            arr[i] = arr[min];
            arr[min] = temp;
        }
    }

    return arr;
}

console.log(selectionSort([5, 3, 8, 4, 2])); // [2, 3, 4, 5, 8]

/*
Struggle 1: Inner Loop Logic

You wrote:
for (let j = 1; j < arr.length; j++)
if (arr[i] > arr[j]) ...

✅ You now know:
    j must start at i + 1, not at 1.
    You should compare arr[j] < arr[min] — not arr[i] > arr[j].
    This mistake came from trying to reuse bubble sort logic where comparisons happen differently.



💡 You realized how selection sort is not quite like bubble sort:
    Bubble sort pushes the biggest to the end each round.
    Selection sort finds the minimum and places it at the beginning.


*/

/*
Time & Space Complexity:

| Case    | Time  |
| ------- | ----- |
| Best    | O(n²) |
| Average | O(n²) |
| Worst   | O(n²) |
| Space   | O(1)  |
| Stable  | ❌ No  |



Even if the array is already sorted:
    It must go through all remaining elements each time to verify that the current value is indeed the minimum.
    That means even if no swapping happens, it still checks all elements.

👉 So:
Best case: O(n²)
Worst case: O(n²)


❌ Why Selection Sort is Not Stable (by default)
In selection sort, you look for the minimum and then swap it with the current position — even if they have the same value

📉 Example: [4A, 4B, 2C]
First pass:
    Minimum is 2C at index 2
    Swap with index 0
    Result: [2C, 4B, 4A] → ❌ Stability broken! 4B came before 4A, now it's reversed


 Can You Make Selection Sort Stable?
 Yes! By avoiding direct swaps and instead inserting the minimum value into the right position ...
 ...

 */