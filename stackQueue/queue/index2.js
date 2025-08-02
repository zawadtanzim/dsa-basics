
class Queue {
    constructor() {
        this.items = [];
    }

    enqueue(value) {  // Add value to the end of the queue
        this.items.push(value);
    }

    dequeue() {  // Remove and return the value at the front
        if (this.items.length === 0) return null;

        const frontItem = this.items[0];

        // Shift all elements left manually
        for (let i = 0; i < this.items.length - 1; i++){
            this.items[i] = this.items[i + 1];
        }

        this.items.length--; // Shrink the array
        return frontItem;
    }

    peek() { // View the front value without removing
        if (this.items.length === 0) return null;
        return this.items[0];
    }

}

const q = new Queue();
q.enqueue("apple");
q.enqueue("banana");
q.enqueue("berry");

console.log(q);

console.log(q.dequeue());

console.log(q.peek());