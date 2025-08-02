
const array = [2, 7, 11, 15];
const target = 18;

function twoSum (array, target) {
    const map = {};  // here we are storing number and its index

    for (let i = 0; i < array.length; i++) {
        const num = array[i];
        const complement = target - num; // The number we need to find in order to reach the target sum
        
        if (map[complement] !== undefined) { // If the complement exists in the map, we found the pair
            return [map[complement], i] 
        } else {
            map[num] = i; // If no match found yet, store the current number and its index
        }
    }

    return []; // If no pair found
}

console.log(twoSum(array, target));
