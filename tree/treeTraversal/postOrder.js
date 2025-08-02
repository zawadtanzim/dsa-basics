//        10
//       /  \
//      5    15
//     / \
//    2   7

// Left → Right → Root
// 1. Traverse left
// 2. Traverse right
// 3. Visit (print) the node itself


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


function postOrder (node) {
    if (!node) {    // Base case: if the node is null, stop recursion
        return;
    }
    
    postOrder (node.left);
    postOrder (node.right);
    console.log(node.value);
}
postOrder(root);



/*

Let’s say we start at node 10. In post-order, the order is:

So from 10, we first go to node.left, which is 5.
From 5, we again go left to 2.
    From 2, we go left → null, return.
    Then go right → null, return.
    Now that both left and right are done, we print 2.

Back at 5, now we go right to 7:
    Go left → null, return.
    Go right → null, return.
    Now we print 7.

Now that both children of 5 are processed, we print 5.

Back at 10, now we move to node.right, which is 15:
    Go left → null, return.
    Go right → null, return.
    Then print 15.

Finally, after both left and right sides of 10 are done, we print 10.

*/
