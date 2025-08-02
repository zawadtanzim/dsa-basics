// The BFS or DFS code you wrote for undirected graphs will still work for directed graphs without any changes
//  as long as your graph input is structured correctly.

// ⚠️ 
// If you're building the directed graph manually you need to revisit how we created theh blueprint for undirected graph and restructure it
// referring to the OOP way — like when you use a class to define undirected graph and methods to:
// addVertex, addEdge, removeEdge, removeVertex

/*
🧠 Why It Works:

Your traversal code looks like this:
for (let neighbor of graph[vertex]) {
    if (!visited[neighbor]) {
        visited[neighbor] = true;
        queue.push(neighbor); // or stack.push in DFS
    }
}

This loop doesn't care how the edges were created — it just follows the edges listed for that vertex.

🟩 The Real Difference Is in the Graph Structure:
Undirected:
graph = {
    A: ['B'],
    B: ['A']
}

Directed:
graph = {
    A: ['B'],
    B: [] // no edge back to A
}

So if your graph object only stores the directed edges (A → B but not B → A), your traversal will naturally follow only the correct directions.

⚠️ The only time you might need to modify code is:
    If you're building the graph manually (you need to decide whether to add both A→B and B→A).
    If you're doing cycle detection or topological sort.

*/