
// the two pointer method

function binarySearch(arr, target) {

    let leftIndex = 0;
    let rightIndex = arr.length - 1;

    while (leftIndex <= rightIndex) {
        const middleIndex = Math.floor((leftIndex + rightIndex) / 2);

        if(arr[middleIndex] === target) {
            return middleIndex;
        }

        if(arr[middleIndex] < target) { // search the rigth half
            leftIndex = middleIndex + 1;
        }
        if (arr[middleIndex] > target) { // search teh left half
            rightIndex = middleIndex - 1;
        } 
    }

    return false; // not found

}

const target = 2;
const arr = [-5, 2, 4, 6, 10];

console.log(binarySearch(arr, target));



/*

Time Complexity: O(log n)
    In each iteration, the search range is halved.
    So for an array of size n, it takes at most log₂(n) steps to find the target (or conclude it’s not there).


Space Complexity: O(1)
    You're only using a few variables (leftIndex, rightIndex, middleIndex).
    No extra memory is used that scales with the input size.
    So it's constant space, which is optimal.

*/