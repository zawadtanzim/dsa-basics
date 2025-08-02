
class Stack {
    constructor() {
        this.items = []; 
        // We are initializing an empty array — we're not passing it in, we're creating it from scratch, right there inside the constructor.
        // You're saying: Whenever I create a new Stack, give it an empty box ([]) to store stuff.
    }

    push(value) {   // Add item to the top. here in terms of array the right side.
        this.items.push(value);
    }

    pop() { // Remove and return the top item
        if (this.items.length === 0) return null;
        const removed = this.items[this.items.length - 1];
        this.items.length--; // Actually removes the item. This reduces the length of the array by 1, which has the effect of removing the last item.
        return removed;
    }
    
    peek() { // View the top item without removing it
        if (this.items.length === 0) return null;
        return this.items[this.items.length - 1];
    }
    
}