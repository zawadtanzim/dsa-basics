class Node {
    constructor(value) {
        this.value = value;
        this.next = null;
    }
}

class Queue {
    constructor() {
        this.front = null;
        this.rear = null;
        this.length = 0;
    }

    enqueue(value) {
        const newNode = new Node(value);
        if (this.length === 0) {  // If queue is empty, both front and rear point to the new node
            this.front = newNode; 
            this.rear = newNode;
        } else {
            this.rear.next = newNode; // Otherwise, link the current rear to the new node and update rear
            this.rear = newNode;
        }
        // we could remove the else word but Let’s say the queue is empty: You set front and rear to newNode
        // Then you do: this.rear.next = newNode;  Which makes the node point to itself — not ideal, but it doesn't break
        // And then: this.rear = newNode; So rear still ends up correct.
        // To avoid confusion or accidentally creating a circular link (self-pointing node), for the cleanest and clearest code use else

        this.length++;
        return newNode;
    }

    dequeue() {
        if (this.length === 0) { // Queue is empty
            return null
        }

        const removed = this.front;  // Move front pointer to the next node
        this.front = this.front.next;

        if (this.front === null) { // If queue becomes empty after removal, also reset rear
            this.rear = null;
        }

        this.length--;
        return removed;
    }

    peek() {
        if (this.front === null) return null;
        return this.front.value;
    }
}

const q = new Queue();

q.enqueue("apple");
q.enqueue("banana");
q.enqueue("berry");
console.log(q);

console.log(q.dequeue());

console.log(q.peek());