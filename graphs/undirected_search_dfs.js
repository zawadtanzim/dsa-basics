// Class-based graph traversal (OOP style) — where the graph is already part of this, like this.adjacencyList.
// Function-based traversal (more like LeetCode) — where the graph is passed as an argument



// Depth First Search (DFS) — Iterative version using a stack
// This function takes a graph represented as an adjacency list object
// and a starting vertex, then returns an array of nodes visited in DFS order.

function dfs(graph, start) {
    const stack = [start];          // Stack to keep track of nodes to visit (LIFO)
    const visited = {};             // Object to track visited nodes (to avoid cycles/infinite loops)
    const result = [];              // Array to store traversal order

    while(stack.length > 0) {
        const vertex = stack.pop();

        if(!visited[vertex]) {      // If the node has not been visited, process it 
            visited[vertex] = true;
            result.push(vertex);

            // Add all neighbors of the current node to the stack for future visits
            // Note: We push neighbors even if they are already visited,
            // but will skip them when popped because of the visited check above
            for(let neighbor of graph[vertex]) {
                stack.push(neighbor);
            }
        }
    }

    return result; // Return the full list of nodes visited in DFS order
};

// graph represented as an adjacency list
// Graph Representation: graph is an adjacency list — an object where keys are nodes and values are arrays of neighbors.
const graph = {
    A: ["B", "C"],
    B: ["A", "D"],
    C: ["A"],
    D: ["B"]
};

console.log(dfs(graph, "A"));




// Recursive Depth First Search (DFS)
// graph: adjacency list object
// vertex: current node we're visiting
// visited: object to track visited nodes (default empty object)
// result: array to store traversal order (default empty array)

function dfsRecursive (graph, vertex, visited = {}, result = []) {
    if(!vertex) return;     //not base case. it stops if vertex is undefined/null. “Hey, don’t crash if someone calls this with a bad value.”

    visited[vertex] = true;
    result.push(vertex);

    for (let neighbor of graph[vertex]) {
        // THIS is the actual base case check
        // This runs every time inside the loop, making sure we only recurse on unvisited neighbors.
        // That’s how we avoid cycles and infinite recursion.
        if(!visited[neighbor]) {        
            dfsRecursive(graph, neighbor, visited, result);
        }
    };

    return result;
}

console.log(dfsRecursive(graph, "A"));

/*

🪄 Final Insight:
Base case doesn’t always mean “put an if at the top and return.”
It means: “what stops the recursion from going forever?”

In graphs, it’s if (!visited[neighbor]).
In trees, it might be if (node === null).
In math, it’s if (n === 1) or similar.

-------------------

🔍 Why You’re Confused — And It’s Totally Normal
You were probably thinking:
“Wait, where’s the base case like in factorial? That clear if (n === 1) return 1; thing?”

That's totally valid — because in:
function factorial(n) {
  if (n === 1) return 1; // base case
  return n * factorial(n - 1); // recursive case
}
It’s easy to see what stops the function.


✅ In DFS (and many traversal recursions), the real base case isn't just one if at the top.
Instead, it’s guarding the recursion like this:
for (let neighbor of graph[vertex]) {
  if (!visited[neighbor]) {           // <-- THIS is the real base case
    dfsRecursive(graph, neighbor, visited, result);
  }
}
So this is still a base case, just written in a different location — inside the loop.
It prevents you from infinitely recursing into already visited nodes.

-----------------------

| Style                                 | Base Case Location          | Purpose                    |
| ------------------------------------- | --------------------------- | -------------------------- |
| **Math-style (factorial, countdown)** | At the **top**              | Clear stopping point       |
| **Graph/Tree Traversal**              | Usually in the **loop**     | Prevent cycles & re-visits |
| **Extra Guard**                       | Top: `if (!vertex) return;` | Safety against bad input   |


*/