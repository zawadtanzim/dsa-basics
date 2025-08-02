//        10
//       /  \
//      5    15
//     / \
//    2   7

// This is the pre-order traversal:
// ➡️ Visit root → traverse left → traverse right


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


function preOrder (node) {
    if (!node) {    // Base case: if the node is null, stop recursion
        return;
    }
    
    // (print) the current node
    console.log(node.value);

    // Recursively traverse the left subtree
    preOrder (node.left);

    // Recursively traverse the right subtree
    preOrder (node.right);
}
preOrder(root);



// Each call to preOrder(node):
// Logs the value
// Pushes the left child call onto the call stack
// When the left side finishes, it then recurses into the right
// It’s kind of like diving deep down the left side until we hit null, then slowly climbing back up and checking the right sides.
// The function calls are stacked like LIFO (Last In First Out) — just like a call stack.


/*

Let’s say we start at node 10. We console.log(10), then we recursively call preOrder(node.left), which means we haven't gone to node.right yet — that’s still waiting on the stack.
Now we’re at node 5. Again, we print 5 and recursively call preOrder(node.left), moving to node 2. We print 2, then call preOrder(node.left) again — but now it’s null, so we return.
After hitting that null left, we go to preOrder(node.right) for node 2. That’s also null, so we return again. Now we’ve finished both left and right of node 2, so we go back up to node 5.
Since we already did preOrder(node.left) for node 5, we now run preOrder(node.right) — which is node 7. We print 7, then try left and right of 7, but both are null, so we return again.
Now both children of node 5 are done, so we return back to node 10. We had finished its left, so now we run preOrder(node.right) — which is node 15. We print 15, check its left and right (both null), return, and we're done!

*/