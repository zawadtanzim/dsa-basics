

class Node {
    constructor(value) {
        this.value = value; // the data
        this.next = null;   // pointer to the next node
    }
}

class LinkedList {
    constructor() {
        this.head = null; // start of the list
        this.tail = null; // end of the list
        this.length = 0;
    }

    push(value) { // Add to the end

        const newNode = new Node(value); // This creates a node with value and next = null.

        if(!this.head) { // If it's the first node:
            this.head = newNode; // Both head and tail point to the same node because there's only one.
            this.tail = newNode;
        } else {
            this.tail.next = newNode; // connect last node to newNode (this.tail → gives you the last node then .next → gives you a property of that node )
            this.tail = newNode; // move tail to newNode
        }

        // this.tail.next = newNode means: Tell the last node to point to the new nod
        // It’s like: From the LinkedList, go to the last node (this.tail), then update its .next property to point to the new node.

        this.length++; // Increase the count of nodes in the list
        //return this;
        return newNode;
    }


    pop() { // Remove from the end

        // Case 1: Empty list
        if (!this.head) {
            return undefined;
        }
        // Case 2: Only one node in the list
        if(this.length === 1) {
            const poppedNode = this.head;
            this.head = null;
            this.tail = null;
            this.length--;
            return poppedNode;
        }

        // General case: multiple nodes
        let current = this.head;
        let prev = null;

        // Traverse the list to find the second-to-last node
        while (current.next !== null) {
            prev = current;
            current = current.next;
        }

        // Disconnect the last node
        prev.next = null;
        this.tail = prev;
        this.length--;
        return current; // The node we removed
    }

    shift() { // Remove from the beginning

        if (!this.head) { // if this was a empty list
            return undefined;
        }

        const removedNode = this.head;

        // Move head to the next node
        this.head = this.head.next;
        this.length--;

        // If the list is now empty, reset tail too
        if (this.length === 0) {
            this.tail = null;
        }

        return removedNode;
    }

    unshift(value) { // Add to the beginning

        const newNode = new Node(value);
        // If the list is empty, new node becomes both head and tail

        if (!this.head) {
            this.head = newNode;
            this.tail = newNode;
        } else {

            // Point the new node's next to the current head
            newNode.next = this.head

            // Update head to be the new node
            this.head = newNode;            
        }

        this.length++;
        //return this;
        return newNode;
    }

    getFirst() {
        if(this.head) {
            return this.head;
        } else {
            return null;
        }
    }

    getLast() {
        if(this.tail) {  // return this.tail ? this.tail : null;
            return this.tail;
        } else {
            return null;
        }
    }

    get(index) {

        if (index < 0 || index >= this.length) { // index >= this.length because JavaScript arrays and linked lists are 0-indexed, which means: highest valid index = this.length - 1
            return null;
        }
        
        // Start from the head of the list
        let current = this.head;
        // Use a counter to track the current position
        let count = 0;
        while (count < index) {
            current = current.next; 
            // if we want index 3, the count will go up to index 2, but in the loop it’ll point to index 3.
            // That’s correct in behavior, but the wording might make it sound confusing.
            // If you want index 3,
            // The loop runs 3 times (count = 0 → 1 → 2)
            // Each time we move current = current.next
            // By the end, current is pointing at index 3
            // So your intuition is right — just be clear that the loop stops after landing on the correct node, not before.

            count++;
        }

        return current;
    }

    set(value, index) {

        // Step 1: Check if the index is out of bounds
        if (index < 0 || index >= this.length){
            //return false;
            //return null;
            //return [false, null];
            return { success: false, node: null }; // you can’t return two values directly from a function in JavaScript. But you can return both values wrapped in an object or an array.
        }

        // Step 2: Get the node at that index
        const foundNode = this.get(index);

        // Step 3: If the node exists, update its value
        if(foundNode){
            foundNode.value = value;
            //return true;
            //return foundNode;
            //return [true, foundNode];
            return { success: true, node: foundNode };
        }

        // Step 4: Fallback (not necessary if index check is good)
        //return false;
        //return null;
        //return [false, null];
        return { success: false, node: null };
    }

    insert(value, index) {
        if (index < 0 || index > this.length) { //  When inserting, the valid index range is: 0 <= index <= this.length.
            return null;                        // This is different from accessing a node (like get(index)), where the valid range is: 0 <= index < this.length
        }

        // Insert at beginning
        if (index === 0) { 
            return this.unshift(value);
        }

        // Insert at end
        if (index === this.length) { // this is okay because Insert at the very end — after the last element
            return this.push(value);
        }

        const newNode = new Node(value);
        temp = this.get(index - 1); // Get the node before target index

        newNode.next = temp.next; // Point newNode to what temp was pointing to
        temp.next = newNode; // Connect temp to newNode

        this.length++;
        return newNode;
    }

    remove(index) {
        if (index < 0 || index >= this.length)  return null;

        if (index === 0) return this.shift();
        if (index === this.length -1) return this.pop();

        const prev = this.get(index - 1);
        const removed = prev.next;

        prev.next = removed.next;
        this.length--;
        return removed;
    }

    size() { // Returns how many nodes are in the list
        return this.length;
        // let counter = 0;
        // let node = this.head;
        // while (node) {
        //     counter++;
        //     node = node.next;
        // }
        // return counter;
    }

    clear() { // Deletes all nodes from the list and resets it to empty.
        this.head = null;
        this.tail = null;
        this.length = 0;
    }

}




const list = new LinkedList();
list.push("apple");
list.push("banana");
list.push("stawberry");
list.push("mango");

console.log(list);
console.log(list.pop(), list.length);

console.log(list.shift(), list.length);

console.log(list.unshift("lemon"), list.length);

console.log(list.getFirst());
console.log(list.getLast());

console.log(list.get(1));

console.log(list.set("grape", 0));

console.log(list.insert("pear", 0))

console.log(list.size()); 

list.clear();
console.log(list);

/*

A class is like a blueprint or template for creating objects (like nodes, arrays, or linked lists).
It defines what the object should look like (its properties) and what it can do (its methods).
This Node class is the blueprint for each piece of the linked list.

The constructor() is a special function that runs when you create a new object from the class using new.
Think of it like the function that builds your object using the class blueprint.

Arrays:
Stored in a block of memory (like a row of boxes, side by side).
JavaScript internally tracks indexes (0, 1, 2…).
Adding/removing in the middle is expensive — you must shift elements.
const arr = [1, 2, 3, 4]; // one continuous block in memory
If you remove 2, the array shifts everything: [1, 3, 4] // 3 and 4 are moved left in memory

Linked Lists:
Each element (node) is stored separately in memory.
Each node knows only its value and the next node.
The computer doesn’t care where they are stored — it just follows the links.
[1] → [2] → [3] → [4] → null
If you remove [2], you just change a pointer: [1] → [3] → [4] → null No shifting, no moving!

*/

/*

push() 
What it does:
- Creates a new node
- If the list is empty, it becomes both head and tail
- Otherwise, it connects the current tail.next to the new node- 
- Updates tail to the new node
- Increases length

pop()
- What it does:
- If the list is empty, return undefined
- If the list has one node, reset head and tail to null
- Otherwise:
    Walk the list to find the second-to-last node
    Set its .next to null
    Update tail
- Decrease length
- Return the removed node

unshift()
What it does:
- Creates a new node
- Makes it the new head
- Points its .next to the old head
- If list was empty, also update tail
- Increases length


shift()
What it does:
- Removes the first node
- Moves head to the next node
- Decreases length
- Returns the removed node


*/