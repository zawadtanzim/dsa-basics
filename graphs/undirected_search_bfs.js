
/*

Queue = Level Order
The queue helps you move level by level, which is why BFS is great for:
    Finding the shortest path (unweighted)
    Level-order traversal
    Building a layered view of connected components

*/

function bfs(graph, start) {
    if(!start) return;   // if no starting node is provided, return undefined

    const queue = [start];   // Initialize a queue with the starting node.

    const visited = {};
    const result = [];

    visited[start] = true;    // Mark the starting node as visited to prevent re-visiting.

    while(queue.length > 0) {
        const vertex = queue.shift();
        result.push(vertex);

        for (let neighbor of graph[vertex]) {   // Explore all neighbors (connected nodes) of the current node
            if(!visited[neighbor]) {            // If the neighbor hasn’t been visited yet:
                visited[neighbor] = true;       // Mark it as visited immediately when enqueuing (to avoid duplicates later)
                
                queue.push(neighbor);           // Enqueue the neighbor so we can visit it later
            } 
        }
    }

    return result;  // Return the order in which we visited the nodes
}

const graph = {
    A: ["B", "C"],
    B: ["A", "D"],
    C: ["A"],
    D: ["B"]
};

console.log(bfs(graph, "A"));
// Output: ['A', 'B', 'C', 'D']


/*

How to think about BFS (verbally):

We visit a node by dequeuing it.
We explore its neighbors at that time.
If a neighbor hasn’t been visited yet, we:
    Mark it as visited immediately
    Enqueue it, so we’ll visit it in the future



Think of visited as your "seen it already!" sticker.
It makes sure no node is processed twice — crucial for graphs with cycles.


Queue = Who’s next? Visited = Who’s done?

*/