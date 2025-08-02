
//         10
//        /  \
//       5    15
//      / \     \
//     2   7     20

// breadthFirstSearch visits nodes level by level, from left to right, top to bottom.
// You need a queue (FIFO) to track nodes level by level.
// This is not recursive, because recursion follows one path deep — BFS needs to explore all nodes at the current level before going deeper.


class TreeNode {
    constructor(value) {
        this.value = value;
        this.left = null;
        this.right = null;
    }
}


const root = new TreeNode(10);
root.left = new TreeNode(5);
root.right = new TreeNode(15);
root.left.left = new TreeNode(2);
root.left.right = new TreeNode(7);
root.right.right = new TreeNode(20);


function breadthFirst(root) {

    if (!root) return;

    const queue = [root];                   // initialize the array with root node
    const output = [];                      // This array will store the node's value in order

    while (queue.length > 0) {              // Keep looping as long as there are nodes to process
        const current = queue.shift();      // Remove the first node in the queue
        output.push(current.value);         // Add its value to the output array

        if(current.left) {                  // If the current node has a left child, enqueue it
            queue.push(current.left);
        }
        if(current.right) {                 // If the current node has a right child, enqueue it
            queue.push(current.right);
        }
    }
    
    return output;    
}

console.log(breadthFirst(root))
// Output: [10, 5, 15, 2, 7, 20]


/*

In breadth-first traversal, we start with the root in the queue. Each time we pop a node from the queue:
1. We add its value to the output array.
2. We enqueue its .left and .right children only if they are not null. we do this check by:  if(current.left) and if(current.right)
This process continues until the queue is empty. We never enqueue null — we only enqueue real nodes. 
So when a leaf node has no children, we just move on without adding anything. This prevents unnecessary null processing and keeps the traversal clean.

*/

/*

🧠 Breadth-First Traversal – My Explanation
So first, we initialize an array called queue with the root node inside it, and we also make an empty array called output to store the values.

In the beginning, queue = [10] and output = [].
We enter the while loop, which runs as long as the queue is not empty.

Step 1
We pop out the first node, which is 10.
We push its value to output, so now output = [10].
Then we push its left and right children: 5 and 15 into the queue.
Now, queue = [5, 15].

Step 2
We pop 5, add its value to output → output = [10, 5].
Then we push 5’s left and right children: 2 and 7.
Now, queue = [15, 2, 7].

Step 3
We pop 15, push value → output = [10, 5, 15].
Then we push its right child 20. (Left is null, so we skip it — we never push nulls!)
Now, queue = [2, 7, 20].

Step 4
We pop 2, push value → output = [10, 5, 15, 2].
It has no children, so nothing is added.
Queue becomes [7, 20].

Step 5
Pop 7, push value → output = [10, 5, 15, 2, 7].
Also no children → queue becomes [20].

Step 6
Pop 20, push value → output = [10, 5, 15, 2, 7, 20].
No children → queue becomes [].

Now the queue is empty, so we’re done!


Important Fix:
Earlier I thought we push null into the queue when a node has no child — but that’s not true.

We only push the child if it exists, like this:
if (current.left) queue.push(current.left);
if (current.right) queue.push(current.right);
That’s why the queue never contains null. So when we visit a leaf node like 2, 7, or 20, we don’t add anything — we just keep going.

*/