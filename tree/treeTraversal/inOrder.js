//        10
//       /  \
//      5    15
//     / \
//    2   7

// Left → Root → Right
// Traverse the left subtree
// Visit (print) the node value
// Traverse the right subtree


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


function inOrder (node) {
    if (!node) {    // Base case: if the node is null, stop recursion
        return;
    }
    
    inOrder (node.left);
    console.log(node.value);
    inOrder (node.right);
}
inOrder(root);


/*

Let’s say we start at node 10. We first call inOrder(node.left), which means we haven’t printed anything yet or gone to the right side.
We keep going left recursively:
From 10 → 5 → 2 → null.
When we reach null, we return.
Now we go back up one level and print 2, since that’s the node just before the null.
Then we try node.right, but it’s null, so we return again.
Now we’re back at node 5. Since we already did node.left, we print 5, then move to node.right, which is 7.
From node 7, we go left (which is null), return, print 7, then go right (also null), and return.
We’re done with everything under node 5, so we go back to node 10.
At this point, we’ve finished the left side of 10, so we print 10, and then go to node.right, which is 15.
From 15, we go left (null), return, print 15, then go right (null), return again, and we’re done.
Everything is visited, and the recursion fully unwinds.

*/