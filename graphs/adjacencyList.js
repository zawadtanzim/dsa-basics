// Build Adjacency List for directed graph

function buildAdjList1(edges) {
    const adjList = {};

    for (const [src, dest] of edges) {
        if(!adjList[src]) {             // If src node not in adjList, initialize it with an empty array
            adjList[src] = [];
        }
        adjList[src].push(dest);        // Add dest as a neighbor of src (one-way connection)

        if(!adjList[dest]) {            // Make sure destination node exists in adjList (even if it has no outgoing edges)
            adjList[dest] = [];
        }
    }

    return adjList;
}

const edges1 = [  // cycle A → B → C → A
  ['A', 'B'],
  ['B', 'C'],
  ['C', 'A']
];

const graph1 = buildAdjList1(edges1);
console.log(graph1);
// output:
// {
//   A: ['B'],
//   B: ['C'],
//   C: ['A']
// }

const edges2 = [  // graph with No cycle, A → B and A → C
  ['A', 'B'],
  ['A', 'C']
];

const graph2 = buildAdjList1(edges2);
console.log(graph2);
// output:
// {
//   A: ['B', 'C'],
//   B: [],
//   C: []
// }




// Build Adjacency List for undirected graph

function buildAdjList2 (edges) {
    const adjList = {};

    for (const [src, dest] of edges) {
        if(!adjList[src]) {
            adjList[src] = [];
        }
        adjList[src].push(dest);

        if(!adjList[dest]) {       // Initialize dest node if not present
            adjList[dest] = [];
        }
        adjList[dest].push(src);   // Add src as neighbor of dest (undirected = both directions)
    }

    return adjList;

}

const edges3 = [
  ['A', 'B'],
  ['A', 'C'],
  ['B', 'D'],
  ['D', 'E']
];

// Output:
// {
//   A: ['B', 'C'],
//   B: ['A', 'D'],
//   C: ['A'],
//   D: ['B', 'E'],
//   E: ['D']
// }


const graph3 = buildAdjList2(edges3);
console.log(graph3);

/*
📝 Note: Handling Nodes with No Outgoing Edges (Directed Graphs):

In a directed graph, some nodes might not have any outgoing edges — meaning they never appear as a src, only as a dest.
If we don’t manually add them to the adjacency list, they'll be missing entirely — which can cause issues later when you try to loop over all nodes.
the destination node might not have outgoing edges, but we still want it in the graph with an empty list.
Prevents undefined errors later in traversal (like DFS).
That’s why this line is necessary:
if (!adjList[dest]) {
    adjList[dest] = [];
}
✅ This ensures that even if a node only receives edges and doesn’t send any, it still shows up in the adjacency list with an empty array.

example:
edges = [['A', 'B'], ['A', 'C']]
// Without adding B and C manually, adjList would miss them!



📝 Note: Undirected Graph = Two-Way Connection
In an undirected graph, edges go both ways. If there's an edge between A and B, that means:
    A is connected to B
    and B is connected to A

So we must add both directions in the adjacency list:
adjList[src].push(dest);
adjList[dest].push(src);

*/