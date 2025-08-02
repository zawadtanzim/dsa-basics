// Detect if there's a cycle in an undirected graph.
//      A - B
//      |   |
//      D - C
// There's a cycle: A → B → C → D → A

// 🧠 Key Insight: When doing DFS, a cycle happens if you visit a neighbor that was already visited and it's not your parent.
// Why “not your parent”? Because in an undirected graph, if you go A → B, then B → A is valid — but that’s not a cycle.

/*
✅ Plan (Undirected Graph - Cycle Detection)

Loop through all nodes in the graph — because the graph could be disconnected, so we need to make sure we check every component.
For each unvisited node, start a DFS.
During DFS:
    Mark the current node as visited.
    Go through all of its neighbors:
        If a neighbor hasn't been visited yet → go deeper recursively with DFS, and pass the current node as the parent (so the next node knows where it came from).
        If a neighbor is already visited and it’s not the parent → boom! we’ve found a cycle (because we looped back to a visited node that wasn’t just the one we came from).
*/


function hasCycle(graph) {
    const visited = new Set();

    function dfs(node, parent) {
        visited.add(node);

        for (let neighbor of graph[node]) {
            if(!visited.has(neighbor)) {
                if(dfs(neighbor, node)) {  // This is recursively checking neighbors.   basically it's like ff neighbor hasn't been visited, go deeper
                    return true;           // “If one of my neighbors finds a cycle, I should return true too.”  * if main return returns true then we will return true
                }
            } else if (neighbor !== parent) {  
                return true;  // 💥 We found a visited neighbor that's NOT the parent → cycle! *this is teh main return, 
            }
        }

        return false; // No cycles
    }

    for (let node in graph) { 
        if (!visited.has(node)) {  // Start DFS from an unvisited node. This line prevents redoing dfs from a node we've already explored. It makes sure we only run DFS once per disconnected component, no matter how many nodes are in it. so it perfectly handles disconnected components
            if (dfs(node, null)) {
                // If dfs returns true (means found a cycle), then:
                return true;  // End early and say “Yes, graph has a cycle!”
            }
        }
    }

    return false;
}


const graph = {
  A: ['B', 'C'],
  B: ['A', 'D'],
  C: ['A', 'D'],
  D: ['B', 'C']
};

console.log(hasCycle(graph)); 
// true, there’s a cycle

/*
Cycle Detection in an Undirected Graph (My Understanding)
Okay, I think it finally clicked for me. Let me explain it in my own words so I can really lock it in.

We start with a node (say 'A') and mark it as visited. Then, we look at its neighbors — basically the nodes it’s directly connected to. 
For each neighbor, we go into it recursively, kind of like going deeper into the graph from one edge to another.So let’s say we go from 'A' to 'B', and then
maybe from 'B' to 'C', and so on. As we go deeper, we mark each visited node. And importantly, we also pass the current node as the parent when 
making the recursive call — this lets the next node know where it came from.

Now, if we reach a node that’s already marked as visited, we pause and check:
    - Is this visited node the same as the parent? If yes, then it's just the node we came from, so it's fine — no cycle.
    - But if it’s not the parent, that means we’ve looped back to a node we already visited but didn’t just come from — which is a real cycle, so we return true.

And here’s a cool part:
In the outer for loop that starts the DFS for each unvisited node, we check if any of the recursive calls return true. If they do, 
the whole function just returns true immediately — meaning a cycle was found.

Also, about this line:
if (dfs(neighbor, node)) return true;
That line triggers the DFS for the neighbor, and it returns true if a cycle is detected deeper in the call stack — which usually
happens from this line inside the DFS:  else if (neighbor !== parent) return true;



Anyway, I’m saying this all out loud so I can really hear and follow my own logic — that’s how I learn best. Hope this makes sense if I read it back later.

*/

/*
🧩 The Code Layout (what you saw):

function hasCycle(graph) {
    const visited = new Set();

    function dfs(node, parent) {
        // recursion logic
    }

    for (let node in graph) {
        if (!visited.has(node)) {
            if (dfs(node, null)) return true;
        }
    }

    return false;
}

This pattern is common because of how JavaScript hoists functions, and how people like to define helper functions like dfs() before using them.
*/


/*

hasCycle(graph)
│
├── define visited
├── define dfs()
├── for node in graph:
│    ├─ node = 'A'
│    ├─ dfs('A', null)
│        ├─ visits 'A'
│        ├─ for neighbor of A:
│        │    ├─ dfs('B', 'A')
│        │         ├─ visits 'B'
│        │         ├─ dfs('D', 'B')
│        │              ├─ visits 'D'
│        │              ├─ dfs('C', 'D')
│        │                   ├─ visits 'C'
│        │                   ├─ neighbor 'A' is visited, but not parent ⇒ cycle!


*/

