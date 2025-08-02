//    A → B → C → D
//         ↑     ↓
//         └─────┘
// This has a cycle: B → C → D → B 

// If you start from B, you get: B → C → D → B — this forms a cycle.
// If you start from C, you get: C → D → B → C — same cycle, just rotated.
// If you start from D, you'd get: D → B → C → D
// They all describe the same cycle, just from different entry points.


function hasCycle(graph) {
    const visited = new Set();   // Keeps track of all nodes we've visited at least once
    const inPath = new Set();    // Tracks nodes in the current recursive DFS path

    function dfs(node) {
        visited.add(node);       // Mark this node as visited
        inPath.add(node);        // Add to the current DFS path to track cycles

        for(let neighbor of graph[node]) {

            if(!visited.has(neighbor)) {    // If neighbor hasn't been visited, recurse on it
                if(dfs(neighbor)) {
                    return true;
                }
            } else if (inPath.has(neighbor)) {  // If neighbor is already in our current path, we found a cycle!
                return true;   // cycle detected
            }
        }

        // We're done exploring this path, so remove from current path (clean up)
        // This happens one by one as the call stack pops back up
        inPath.delete(node);

        return false;  // No cycle found from this node 
    }

    // Check for cycles starting from every node (for disconnected graphs too)
    for (let node in graph) {
        if(!visited.has(node)) {
            if(dfs(node)) {
                return true;  // Found a cycle in one component or  Found a cycle in a disconnected section of the graph or Found a cycle in a separate part of the graph
            }
        }
    }

    return false; // No cycles in any component
}


const graph = {
  A: ['B'],
  B: ['C'],
  C: ['D'],
  D: ['B'],  // ← back to B: creates a cycle
};

console.log(hasCycle(graph));
// true


/*
✅ My Understanding of Cycle Detection in Directed Graphs (DFS Version)

Let’s say we’re doing DFS on a directed graph. Unlike undirected graphs where we can check if a neighbor is the parent (to ignore the edge back), 
that logic doesn’t work in directed graphs — because edges have direction, and the idea of a "parent" is not reliable.

Why just tracking visited is not enough?
If we only track visited, we might think there’s a cycle when there’s not.
For example:
A → B → C
D → B
Here’s what could go wrong if we only use visited:
    DFS from A visits A → B → C. No cycle found.
    Then we move on to D. DFS from D goes to B.
    B is already visited, so we might wrongly think there’s a cycle.
    But there’s no cycle! D just happens to point to something already visited in another DFS path. It's a false positive.

Why we need inPath?
To fix this, we use another set: inPath.
It keeps track of nodes currently on the recursion stack — or in simpler terms, nodes in the active DFS path.
So:
    If we visit a neighbor and it’s in the inPath, that’s a real cycle, because we’re revisiting a node that’s already in our current chain of function calls.
    But if it’s only in visited and not in inPath, then it’s fine — it was explored in a different DFS path, and there’s no cycle.


What does inPath.delete(node) do?
This part was a bit confusing, but I think I got it now.
    inPath.delete(node); // ✅ Done exploring this node
    return false;
Here’s how I understand it:
- When we start DFS from a node, we add it to both visited and inPath.
- As we recurse, each call goes deeper and adds more nodes to inPath.
- If we reach a dead-end or finish all neighbors without finding a cycle, we need to remove the node from inPath,
  because we’re done with this path — the function call is about to return.
- This way, when the recursive stack starts bubbling up, each layer deletes itself from inPath, like closing a door behind it.
- And every recursive call still returns false, meaning "no cycle found from here."

So yeah, we return false at every level, and that’s okay — because if no cycle is found anywhere down the current DFS path,
all those layers of recursion just pass the "no cycle" result back up.


Summary in My Own Words
    We use visited to track all visited nodes across the whole graph
    We use inPath to track the current chain of recursion
    A cycle is found only if a neighbor is already in inPath
    inPath.delete(node) happens when we finish exploring that node and leave the current call — so the path is kept clean for the next recursion
    Each call returns false as it exits, unless a cycle was detected below it
*/





/*

🔹 What is a "component" in a graph?
In graph theory, a component refers to a connected subgraph — a group of nodes that are all reachable
from each other, but not connected to nodes outside the group.

So if a graph has disconnected parts like:
A → B → C         X → Y

The left part (A → B → C) is one component
The right part (X → Y) is a different component
Each component is like its own little island in the graph — there's no bridge connecting the islands

🔸 In code:
When we loop through all nodes:
for (let node in graph) {
    if (!visited.has(node)) {
        if (dfs(node)) {
            return true; // 🚨 Found a cycle in one component
        }
    }
}
We’re saying:
“Start a DFS from any node we haven’t already visited. That means we’re starting from a new disconnected piece of the graph — a new component.”

*/