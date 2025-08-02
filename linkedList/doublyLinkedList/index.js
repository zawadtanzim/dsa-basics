class Node {
    constructor(value) {
        this.value = value;
        this.next = null;
        this.prev = null;
    }
}

class doublyLinkedList {
    constructor() {
        this.head = null;
        this.tail = null;
        this.length = 0;
    }

    push(value) {

        const newNode = new Node(value);

        if(!this.head) {              // List is empty: head and tail are the same
            this.head = newNode;
            this.tail = newNode;
        } else {
            this.tail.next = newNode; // current tail points forward to new node
            newNode.prev = this.tail; // new node points back to old tail
            this.tail = newNode;      // move tail to the new node
            
        }
        this.length++
        return this;
    }

    pop() {

        if (!this.tail) return undefined; // Empty list

        const removed = this.tail;

        if (this.length === 1) {
            // Only one node — clear both head and tail
            this.head = null;
            this.tail = null;
        } else {
            // More than one node
            this.tail = removed.prev;  // Move tail back
            this.tail.next = null;     // Break forward link
            removed.prev = null;       // Break backward link
        }

        this.length--;
        return removed;
    }

    unshift(value) { // Add a node to the beginning of the list
        const newNode = new Node(value);
        if(!this.head) {
            this.head = newNode;
            this.tail = newNode;
        } else {
            newNode.next = this.head; // New node points to current head
            this.head.prev = newNode  // Old head points back to new node
            this.head = newNode       // Update head to the new node
        }

        this.length++;
        return newNode;
    }

    shift() {
        if (!this.head) return undefined

        const removed = this.head;

        if (this.length === 1) {
            this.head = null;
            this.tail = null;
        } else {

            this.head = removed.next;    // Move head forward
            this.head.prev = null;       // Disconnect removed node
            removed.next = null          // Clean reference from removed node

            // removed.next.prev = null; // Disconnect the new head's .prev link to the removed node
            // this.head = removed.next; // Move the head forward to the next node
            // removed.next = null;      // Clean up the removed node’s reference
        }

        this.length--;
        return removed;
    }

}


const list = new doublyLinkedList();

list.push("apple");
list.push("banana");
list.push("cherry")
console.log(list)

console.log(list.pop());

console.log(list.unshift("berry"));

console.log(list.shift());
console.log(list)