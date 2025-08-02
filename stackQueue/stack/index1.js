
class Node {
    constructor(value) {
        this.value = value;
        this.next = null;
    }
}

class Stack {
    constructor() {
        this.top = null; // Top of the stack
        this.length = 0; // Number of elements
    }

    push(value) { // Add a value to the top of the stack.
        const newNode = new Node(value);
        
        newNode.next = this.top; // Point to old top or tell the newNode's pointer to point to the next node. it basically sets the connection or path
        this.top = newNode;      // Update top to new node
        this.length++;
        return newNode;
    }

    pop() {  // Remove and return the top value.
        if (!this.top) return null; // Stack is empty

        let removed = this.top;
        this.top = removed.next;    // Move top pointer down

        this.length--;
        return removed.value;
    }

    peek() {  // Return the value at the top without removing it.
        if(!this.top) return null;
        return this.top.value;
    }
}

const stack = new Stack();

stack.push("apple");
stack.push("pear");
stack.push("banana")

console.log(stack);

console.log(stack.pop());

console.log(stack.peek())
