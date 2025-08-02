// Hash Table implementation using "Array of Arrays" style for buckets

class HashTable {
    constructor(size = 10) {

        // The base array to hold all "buckets"
        // Each bucket may later hold multiple [key, value] pairs (as arrays)
        this.table = new Array(size);

        // Size is the number of total buckets (slots) the table has
        this.size = size;
    }

    _hash(key) { // _hash function turns a string key into an array index
        let hash = 0;

        // Convert each character into a number using charCodeAt
        // Sum all char codes
        for (let i = 0; i < key.length; i++) {
            hash += key.charCodeAt(i);
        }

        // Keep index between 0 and this.size - 1
        return hash % this.size;
    }

    set(key, value) { // Set a new key-value pair into the table

        const index = this._hash(key); // // Get bucket index

        // If bucket at this index is empty, initialize it as an empty array
        if(!this.table[index]) {
            this.table[index] = [];
        }

        // Check if key already exists in the bucket — update value if found
        for( let pair of this.table[index]) {
            if (pair[0] === key) {
                pair[1] = value; // Update value
                return;
            }
        }

        // If key not found, add new [key, value] pair to the bucket
        this.table[index].push([key, value]);
    }

    get(key) { // Get the value for a given key

        const index = this._hash(key); // Get bucket index
        const bucket = this.table[index];

        // If bucket exists, search for the key inside it
        if(bucket) {
            for (let pair of bucket) {
                if (pair[0] === key) {
                    return pair[1]; // Return the value
                }
            }
        }

        // If not found, return undefined (standard JS behavior)
        return undefined;
    }

    remove(key) { // Remove a key-value pair from the table
        const index = this._hash(key);
        const bucket = this.table[index];
        if(bucket) {

            // If the bucket exists, loop through it with index (so we can delete)
            for (let i = 0; i < bucket.length; i++) {

                // bucket[i] gives the i-th array, [key, value]
                // bucket[i][0] gets the key from that array
                if (bucket[i][0] === key) {
                    bucket.splice(i, 1); // Remove 1 item at index i
                    return true; // Success
                }
            }
        }

        return false; // If key not found 
    }

    has(key) { // Check if a key exists in the table
        return this.get(key) !== undefined;
    }

    keys () {
        const results = [];

        for (let i = 0; i < this.table.length; i++) {  
            let bucket = this.table[i];
            if(bucket) {    // Check if the bucket is not undefined
                for (let pair of bucket) {
                results.push(pair[0]);  // key is at index 0
                }

            }

        }

        return results;
    }

}


const ht = new HashTable();

ht.set("name", "Zawad");
ht.set("age", 25);
ht.set("role", "Backend");

console.log(ht.get("name"));
console.log(ht.get("age"));

ht.remove("name");
console.log(ht.get("name"));

console.log(ht.has("age"));
console.log(ht.has("name"));

console.log(ht.keys());


/*

What Is a Hash Table?
- A Hash Table is a special data structure that stores data in key-value pairs and allows you to:
- Add values by key (set)
- Find values by key (get)
- Remove values by key (remove)
- Check if a key exists (has)
It's known for being super fast — ideally O(1) time for each operation.


📦 How It Works
🔑 You provide a key, like "name"
⚙️ The hash table runs a hash function to convert that key into a number (called a hash)
📬 That number tells it where in the main array to store or look for the data
🧵 If two keys hash to the same location, we use chaining — a list of items at that slot (bucket)


🧮 Visualization (Array of Arrays Style)
Let's say we have a hash table with 5 buckets (slots):

this.table = new Array(5);

We insert:
set("name", "Zawad");
set("role", "Dev");

Maybe both keys hash to index 2.
So our table becomes:
[
  empty,
  empty,
  [ ["name", "Zawad"], ["role", "Dev"] ], // ← bucket at index 2
  empty,
  empty
]

Each bucket holds arrays of [key, value]



_hash(key)
Turns your string into a number
Uses charCodeAt() to turn each character into a number
Uses % this.size to make sure it fits inside the table

Example:
"abc" → 'a'.charCodeAt(0)=97 + 'b'=98 + 'c'=99 → total 294
If size = 10 → 294 % 10 = 4 → store in index 4


🧵 Collision Handling: Chaining
What if "name" and "role" both go to index 2?
We chain them into a list (array of pairs) at that index.
So index 2 looks like:
[ ["name", "Zawad"], ["role", "Dev"] ]

When getting "role", we:
- Go to index 2
- Loop through the bucket
- Find "role" and return its value

🐛 Common Beginner Confusions (You Faced Too)
Confusion	                              Explanation
What's stored in the table?	              An array. Each index (called a "bucket") can store multiple [key, value] arrays
Why charCodeAt()?	                      To turn letters into numbers — required for hashing
Why % this.size?	                      To make sure the result fits within array indexes
Why bucket[i][0] === key?	              We're accessing the key part of each [key, value] pair
Why use splice()?	                      To remove an element from a specific index in the array
Why not false in .get()?	              Because false could be a valid value — undefined means “not found”
What is { key, value } vs [key, value]	  Two different styles: object vs array. Both store the same data, just shaped differently. We'll use object version next.

*/