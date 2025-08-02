
// Insertion Sort works like how we sort cards in our hand:
//     Start with the second card.
//     Compare it to the ones before it.
//     Insert it in the correct position among the already sorted part.



/*
✅ Key Concepts:

| Concept               | Explanation                                            |
| --------------------- | ------------------------------------------------------ |
| **Starts at index 1** | Because the 0th element is "sorted" by itself          |
| **Shifts elements**   | Instead of swapping, we shift elements right to insert |
| **Stable sort**       | Doesn’t reorder equal elements                         |
| **Best case:** O(n)   | If the array is already sorted                         |
| **Worst case:** O(n²) | If the array is reversed                               |

*/


function insertionSort(arr) {

    for (let i = 1; i < arr.length; i++) {  // Start from index 1 because we assume the first item is already "sorted"
        const current = arr[i];             // This is the value we want to insert in the right spot
        let j = i - 1;                      // if we have n elemnts and we are comparing that elemnet with rest of teh elemnts we need to loop over n - 1 times

        while(j >= 0 && arr[j] > current) { // Shift larger elements to the right to make space for current
            arr[j + 1] = arr[j];            // move the bigger number to the right
            j--;                            // keep checking to the left
        }

        arr[j + 1] = current;               // At this point, j is at the last smaller item than currentl. So the right spot is j + 1
    }

    return arr
}


console.log(insertionSort([2, 5, 4, 3])); // [2, 3, 4, 5]

// creatge a for loop that starts from index 1
// then to do comaparisms create a while loop and if the conditions met shift everthing to right (assems we want to create accending order)
// after shifting the required elements we want to insert the proper element to create the desired sorting order

/*

NOTES:

⚠️ Why insert at j + 1?
I used to think we should insert at j, but that’s not right.
The while loop stops when we find a smaller value than current, and j is sitting at that smaller value.
So the real insert spot is right after it → j + 1.

💥 Think of j as the last guy smaller than current → and we insert after him


⚠️ The “shifting” part felt weird?
At first, I was confused how the elements move.
But it helped me to think: we’re making a spot/ hole for current by pushing all the bigger elements to the right.
Once the spot/ hole  is ready, we drop current into that hole.


⚠️ Comparing it to Bubble Sort logic messed me up at first?
In bubble sort, we do swaps in-place and move biggest to the end, every round.
Here, we’re shifting and then inserting.
So it’s not about “swapping” — it’s more like clearing a path for current.

*/




