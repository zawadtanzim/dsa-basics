
// Linearly:	    Grows in direct proportion to input	O(n)
// Quadratically:	Grows like input squared	O(n²)
// Cubically:	    Grows like input cubed	O(n³)
// Exponentially:	Doubles/triples/etc with input increase	O(2ⁿ)

// Quadratically means Something that grows or behaves in proportion to the square of the input size.

// o(n^2) indicates the algo execution time grows quadratically with the size of the input data

// In the list: const items = ["A", "B", "C"]
// A does 3 comparisons, B does 3, C does 3 → 3 × 3 = 9 → n² steps

const numbers = [1, 2, 3, 4, 5];

function findPairs(arr) {

    // 0(n^2)
    for (let i = 0; i < arr.length; i++){
        for (let j = i + 1; j < arr.length; j++){
            console.log(`pair: ${arr[i]}, ${arr[j]}`);
        }
    }

    // o(n)
    for ( let q = 0; q < arr.length; q++){
        console.log(q);
    }
}

findPairs(numbers)

// If we combine all the "O" operations it becomes O(n^2 + n)
// O(n^2) is a Dominant term
// "n" is a Non-Dominant term
// So we remove the "non-dominant" term and we're only left with O(n^2)
// This way, we simplify our bigO