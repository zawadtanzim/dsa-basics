class Node {
    constructor(value) {
        this.value = value;
        this.next = null;
    }
}

class SinglyLinkedList {
    constructor() {
        this.head = null;
        this.tail = null;
        this.length = 0;
    }
    
    push(value) {

        const newNode = new Node(value);

        if(!this.head) {
            this.head = newNode;
            this.tail = newNode;
        } else {
            this.tail.next = newNode;
            this.tail = newNode;
        }
        this.length++;
        return newNode;
    }

    reverse() {

        let current = this.head;
        let prev = null;

        this.tail = this.head;       // Old head becomes the new tail
        
        while (current) {
            let Next = current.next; // Save the next node
            current.next = prev;     // Reverse the pointer
            prev = current;          // Move prev forward
            current = Next;          // Move current forward
        }

        this.head = prev;            // New head is the last non-null node
        return this; 
    }

}

const list = new SinglyLinkedList();
list.push("A");
list.push("B");
list.push("C");
list.push("D");

console.log(list);

console.log(list.reverse());

/*

youtubw: https://www.youtube.com/watch?v=hhUpMimY0Dw

if I doublyLinkedList;t include these lines:
this.tail = this.head; 
this.head = prev; 

this.head still points to the old head (now the tail).
this.tail is unchanged.
So if you call this method and then inspect list.head, it will still be pointing to the old first node — which is now at the end.
*/