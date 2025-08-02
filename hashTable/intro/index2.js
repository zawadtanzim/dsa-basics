// Hash Table implementation using "Object-in-Array" style for buckets

/*
| Style            | Looks like                        | Access like              |
| ---------------- | --------------------------------- | ------------------------ |
| Array of arrays  | `["name", "Zawad"]`               | `pair[0]`, `pair[1]`     |
| Array of objects | `{ key: "name", value: "Zawad" }` | `pair.key`, `pair.value` |
*/

class HashTable {
    constructor (size = 10) {
        this.table = new Array(size);
        this.size = size;
    }

    _hash(key) {
        let hash = 0;
        for (let i = 0; i < key.length; i++) {
            hash += key.charCodeAt(i);
        }
        return hash % this.size;
    }
    
    set(key, value) {
        const index = this._hash(key);

        if(!this.table[index]) {
            this.table[index] = [];
        }

        for (let pair of this.table[index]) {
            if(pair.key === key){
                pair.value = value; // Update value
                return; // Exit function immediately (return undefined). If you want, you could write: return true; to explicitly say "update was successful," but it’s not necessary here.
                // to explicitly say "update was successful," but it’s not necessary here
                // We don’t need to return true or anything here because the main goal is to stop further execution after updating.
                // This avoids adding a duplicate key again at the end.
            }
        }

        // Short syntax: key and value match variable names
        this.table[index].push({ key, value });  // Each object looks like: { key: "name", value: "Zawad" }
    }

    get(key) {

        const index = this._hash(key);
        const bucket = this.table[index];

        if(bucket) {
            for (let pair of bucket) {
                if (pair.key === key) {
                    return pair.value;
                }
            }
        }

        return undefined;
    }

    remove(key) {

        const index = this._hash(key);
        const bucket = this.table[index];

        if(bucket) {
            for (let i = 0; i < bucket.length; i++) {
                if (bucket[i].key === key) {
                    bucket.splice(i, 1); // remove the pair
                    return true;
                }
            }
        }
        
        return false;
    }


    has(key) {
        return this.get(key) !== undefined;
    }

}


const ht = new HashTable();

ht.set("name", "Zawad");
ht.set("role", "Backend");
ht.set("age", 25);

console.log(ht.get("name")); 
console.log(ht.get("age")); 

ht.remove("role");

console.log(ht.get("role"));  
console.log(ht.has("name")); 
console.log(ht.has("role"));  


/*

Summary for Notes:

Each this.table[index] holds a bucket, which is now an array of objects

Each object looks like: { key: "name", value: "Zawad" }

Accessing is now more readable:
    pair.key (instead of pair[0])
    pair.value (instead of pair[1])

*/