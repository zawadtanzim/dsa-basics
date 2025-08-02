
class treeNode {
    constructor(value) {
        this.value = value;
        this.left = null;
        this.right = null;
    }
}

class binarySearchTree {
    constructor() {
        this.root = null;                      // start with an empty tree
    }

    insert(value) {
        const newNode = new treeNode(value);   // Step 1: create a new node

        if(!this.root) {
            // Step 2: if tree is empty, set root
            this.root = newNode;
            return;
        }


        let current = this.root;              // Step 3: start from the root
        
        while(true) {
            if (value < current.value) {      // Step 4a: if smaller, go left
                if(!current.left) {
                    current.left = newNode;   // place node if spot is empty
                    return;
                }
                current = current.left;       // otherwise, keep going left
            } else {                          // Step 4b: if greater or equal, go right
                if (!current.right) {
                    current.right = newNode;
                    return;
                }
                current = current.right;
            }
        }
    }

    includes(value) {
        let current = this.root;

        while(current) {
            if (value === current.value) {  // If value matches current node, return true
                return true;
            }
            if (value < current.value) {    // Go left if the value is smaller
                current = current.left;
            } else {                        // Go right if the value is greater
                current = current.right;
            }
        }

        return false;  // Reached a null node, value not found
    }


}

const tree = new binarySearchTree();

tree.insert(10); // root
tree.insert(6);  // goes left
tree.insert(15); // goes right
tree.insert(3);  // goes left of 6

console.log(tree);

console.log(tree.includes(6));

/*

     10
    /  \
   6    15
  /
 3


*/