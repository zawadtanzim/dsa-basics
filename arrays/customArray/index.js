class myArr {
    constructor() {
        this.length = 0;
        this.data = {};
    }

    push(item) {
        this.data[this.length] = item;
        this.length++;
        return this.length;
    }

    get(index) {
        const item = this.data[index];
        return item;
    }

    pop() {
        const lastItem = this.data[this.length - 1];
        delete this.data[this.length - 1];
        this.length--;
        return lastItem;
    }

    shift() {
        // Store the first item to return later
        const firstItem =  this.data[0];

        // For each index, replace the current element with the next one
        for (let i = 0; i < this.length; i++){
            this.data[i] = this.data[i + 1];
        }

        // After shifting, the last element is undefined, so delete the last property
        delete this.data[this.length - 1];

        // Decrement the length since the array size is now one less
        this.length--;

        // Return the original first item that was removed
        return firstItem;
    }

    delete(index) {
        // Store the item to be removed
        const item = this.data[index];

        // Shift elements after the target element (excluding the last one beause we want to avoid copying out-of-bound value "undefined" into the last item)
        for (let i = index; i < this.length - 1; i++) {
            this.data[i] = this.data[i + 1];
        }
        // Delete the last element ( which now hold a duplicate value because we shifted eveything to the left)
        delete this.data[this.length -1];
        // Decrement length
        this.length--;
        // Return the removed item
        return item;

    }
}


const myNewArr = new myArr();
console.log(myNewArr);

myNewArr.push("apple");
myNewArr.push("stawberry");
myNewArr.push("orange");
myNewArr.push("banana");
console.log(myNewArr)

console.log(myNewArr.get(2));

myNewArr.pop();
console.log(myNewArr);

myNewArr.shift();
console.log(myNewArr)

console.log(myNewArr.delete(0));
console.log(myNewArr);
