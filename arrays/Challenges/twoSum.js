// Given an array of numbers and a target number,
// return the indices of two numbers that add up to the target.

// Only one valid pair exists.
// You cannot use the same element twice.

// Input: nums = [2, 7, 11, 15], target = 9
// Output: [0, 1] 

const array = [2, 7, 11, 15];
const target = 18;

const twoSum = (array, target) => {

    // Loop through each number in the list
    for (let i = 0; i < array.length; i++) {

        // For each number, check the rest of the list
        for (let j = i + 1; j < array.length; j++) {

            // If the current number and the one we're checking add up to the target, return their indexes
            if (array[i] + array[j] === target) {
                return [i, j];
            }
        }
    }

    // If no matching pair is found, return an empty array
    return [];
}

console.log(twoSum(array, target));

//  Brute Force Solution (O(n²)). Check every possible pair but this is not a good solution