

const chunked = (array, size) => {
    const chunked = [];
    index = 0;

    while (index < array.length) {
        const chunk = array.slice(index, index + size);
        chunked.push(chunk);
        index = index + size;
    }

    return chunked;
};

const array = [1, 2, 3, 4, 5, 6, 7, 8];
const size = 3;

console.log(chunked(array,size));

/*

array.slice(1, 3) means:
Start at index 1 (inclusive)
Go up to but NOT including index 3

*/