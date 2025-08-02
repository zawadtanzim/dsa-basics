// Hash Table Implementation with Linked List Chaining


// Node class to represent each key-value pair
class Node {
    constructor(key, value, next = null) { // next is a parameter with a default value of null 
        this.key = key;
        this.value = value; 
        this.next = next;
        // We often create a node without knowing what comes next, so we assume:
            // “Nothing is next for now” → null.
        // But we leave it flexible so later we can do:
            // new Node("new", "data", existingNode) → useful for chaining nodes
        // check notes at the end for more details
    } 
}

class HashTable {
    constructor(size = 10) {  // we are passing A default parameter (size = 10). its is a value that a function (or constructor) will use if no argument is provided.
        this.table = new Array(size);  // Our "buckets or arrays"
        this.size = size;
    }

    // Hash function: converts a key (string) into a number between 0 and size - 1
    _hash(key) {
        let hash = 0;
        for (let i = 0; i < key.length; i++) {
            hash += key.charCodeAt(i); // Convert each char to a number
        }

        return hash % this.size; // Ensures the index stays in bounds
    }

    set(key, value) { // Set key-value pair
        const index = this._hash(key);
        const head = this.table[index]; // Head of the chain (linked list) // 🔑 Golden Rule: Use "const" by default. Use "let" only if you need to reassign the variable.

        // If bucket is empty, just add the new node
        if(!head) {
            this.table[index] = new Node(key, value);
            return;
        }

        // Traverse the list to check for duplicate key or go to end
        let current = head; // const
        while(true) {
            if (current.key === key) {
                current.value = value; // Key exists → update value
                return;
            }
            if(!current.next) { // Reached end
                break;
            }
            current = current.next;
        }

        // If we didn’t find the key → add a new node at the end
        current.next = new Node(key, value);
    }

    get(key) {
        const index = this._hash(key);
        let current = this.table[index];

        while(current) {
            if (current.key === key) {
                return current.value; // Found it
            }
            current = current.next; // Move to next node
        }

        return undefined; // Key not found
    }

    remove(key) { // Remove a key-value pair
        const index = this._hash(key);
        let current = this.table[index];
        let prev = null;

        while(current) { 
            if (current.key === key) {
                // If it's not the head node
                if(prev) {
                    prev.next = current.next; // Bypass current node
                } else {
                    this.table[index] = current.next  // Remove head node by updating table directly
                    // IMPORTANT:
                    // Doing `current = current.next` only moves the local variable `current`
                    // to the next node — it does NOT update the original hash table's reference.
                    // So if we're removing the head of the list, we MUST update the table directly:
                    // this.table[index] = current.next;
                }

                return true;
            }

            // Move both pointers forward
            prev = current;
            current = current.next;
        }

        return false; // Key not found
    }

    has(key) {
        return this.get(key) !== undefined;
    }


    keys () { // grab all the keys
        const results = [];

        for (let i = 0; i < this.table.length; i++) {
            let current = this.table[i]; // Reference to the head node of the linked list at this index
            while(current) {    // Keep looping as long as current is not null, meaning it points to a valid node
                results.push(current.key); // to get values just use current.value or Pair as an array with push([current.key, current.value]);
                current = current.next;
            }
        }

        return results;
    }

}

const ht = new HashTable();

ht.set("name", "Zawad");
ht.set("role", "Backend");
ht.set("age", 25);
ht.set("name", "Updated"); // This should update the value

console.log(ht.get("name"));  
console.log(ht.get("age"));  
console.log(ht.has("role"));  
console.log(ht.has("unknown")) 

ht.remove("role");
console.log(ht.has("role"));

console.log(ht.keys());

/*

YOUR STRUGGLE-BASED NOTES:

📌 Node Class
this.next = next → lets us pass another node during construction
next = null default means: “If I don’t give you a next, assume this is the last one”
You realized it’s like chaining objects using references

📌 while (true) in set()
At first, it looked weird — why loop forever?
You now understand it allows us to manually stop when we hit the end:
if (!current.next) break;

📌 Traversing with current and prev
You struggled with how these moved:
    current = current.next
    prev = current
You now see it like “two fingers” walking through a chain:
    prev follows current one step behind
Especially needed for safe removal in the remove() method


📌 this.table[index] = current.next in remove()
This confused you when removing the head of the list
You now understand this replaces the head node with its next node (or null if none)
Similar to: “make the bucket point to the next item”

📌 .charCodeAt(i) in _hash
Originally unclear why characters became numbers
You now understand:
    Strings → Numbers using Unicode
    Allows consistent index calculation

📌 Head vs Middle vs End in remove()
You now confidently distinguish:
    Head: prev === null
    Middle: prev !== null and current.next !== null
    End: current.next === null
And you know exactly how to unlink any of them


🪣 Bucket Analogy – Array vs Linked List :
In Array of Arrays:
Each this.table[index] (bucket) is an array.
That array holds key-value pairs directly, like:
    this.table[2] = [
    ["name", "Zawad"],
    ["role", "Dev"]
    ];
So the bucket is literally a little sub-array.
You’re stacking key-value pairs side-by-side inside one array slot.

In Linked List Chaining:
Each this.table[index] is a reference to the head node of a linked list.
    this.table[2] = Node("name", "Zawad") 
                    ↘ Node("role", "Dev") 
                        ↘ null

So now the bucket is just a pointer — it tells you where the first node is.
Instead of putting all data in one array, you point to a chain of boxes (nodes).


Side-by-Side Visual:
| Concept            | Array Bucket                          | Linked List Bucket                   |
| ------------------ | ------------------------------------- | ------------------------------------ |
| Structure          | `this.table[index] = [ [k, v], ... ]` | `this.table[index] = head Node`      |
| Access             | Use `for...of` loop on array          | Use `while (node)` loop with `.next` |
| Collision Handling | Add more `[key, value]` arrays        | Chain another `Node` using `.next`   |
| Removing Head      | `splice(0, 1)` or filter              | `this.table[index] = current.next`   |
| Flexibility        | Easy to index                         | Great for dynamic insert/remove      |


✅ Your Realization (in your own voice):
“So when using arrays, each bucket just holds a bunch of little [key, value] arrays inside it.
But when using linked lists, each bucket holds one pointer to a box, and that box points to the next box.
It’s not a space filled with data directly — it’s a reference chain.”

*/

/*

When learning simple linked lists, you did this:
class Node {
  constructor(value) {
    this.value = value;
    this.next = null; // always set to null initially
  }
}
But in the hash table version, you saw:
class Node {
  constructor(key, value, next = null) {
    this.key = key;
    this.value = value;
    this.next = next;
  }
}

You wondered: “Why don’t we just set this.next = null like before? Why make it dynamic?”

✅ Clear Answer: Flexibility for Linking at Creation
When you're writing: this.next = next;
You're saying: "If you give me the next node, I’ll link to it right now. If you don’t, I’ll assume this is the last one and just use null."

It’s the same logic as before, but just more flexible and reusable.
🔁 Comparison Table:

| Simple Linked List Node           | Hash Table Linked Node                    |
| --------------------------------- | ----------------------------------------- |
| `this.next = null`                | Always assumes node has no next           |
| `this.next = next` (with default) | Lets you pass in a `.next` if you want to |
| Good for beginner demos           | Good for real-world chaining situations   |

✨ AHA NOTE: (Copy to Your Notes)
When I learned basic linked lists, I always wrote this.next = null.
That was fine because I was building one node at a time and linking them later.

But in hash tables, we use nodes to handle collisions dynamically — so sometimes we want to create a new node that 
immediately points to the existing head (e.g. new Node(key, value, head)).

So instead of hardcoding this.next = null, we use: this.next = next; with a default value: constructor(key, value, next = null)
This makes the node reusable and flexible, while still working just like before when no next is passed.
 


 
“Wait — if we’ve never actually passed a next when creating a Node, what’s the point of having that parameter at all?” 🔥

Let’s break this down clearly, both conceptually and visually, so it clicks fully.

✅ Recap: Your Node Constructor
class Node {
  constructor(key, value, next = null) {
    this.key = key;
    this.value = value;
    this.next = next;
  }
}
You're asking:
We always do new Node(key, value), so next is always null.
Why not just write this.next = null instead?


🔥 The Core Idea
You're 100% right that in your current code, you're not passing next manually, so:
new Node("name", "Zawad");

becomes:
this.key = "name";
this.value = "Zawad";
this.next = null;
So it works the same whether you write this.next = null or use next = null in the parameter.


🧠 BUT… 
Why It's Useful to Allow Passing next

Let’s imagine this:

✅ SCENARIO: Insert a new node at the front of a list (not end)
Instead of doing:
current.next = new Node("newKey", "newValue");
You might do:

this.table[index] = new Node("newKey", "newValue", this.table[index]);

💡 That means:
You create a new node with the value
And immediately point it to the existing chain (the old head)
This is extremely common when you want to insert at the beginning of a list rather than the end.

🔄 Code Example with next Used:
const oldHead = this.table[index];
this.table[index] = new Node("key", "value", oldHead);
This is saying:
“Let the new node become the new head — and point to the old head as its next node.”
This is like doing:
[ newNode ] → [ oldHead ] → [ nextNode ] → null
So it flips the order, useful in certain hash table optimizations.


✅ So Why Use next = null?
Because it allows both cases:
❌ If you don’t pass next, it defaults to null
✅ If you do pass next, it lets you link immediately
This gives you flexibility and power, without changing your current behavior.


*/