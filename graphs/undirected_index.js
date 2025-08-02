// https://www.youtube.com/watch?v=tWVWeAqZ0WU&t=301s

/*
A graph is:
A collection of nodes (also called vertices)
Connected by edges

How to Represent a Graph in Code?
🔹 Adjacency List (Most Common)
Each node maps to a list of its neighbors:

{
  A: ["B", "C"],
  B: ["A", "D"],
  C: ["A"],
  D: ["B"]
}
*/


// we’re building an undirected graph, if a is connected to b, we also connect b to a.
class Graph {
    constructor() {
        this.adjacentList = {};
    }

    addVertex(vertex) {
        if (!this.adjacentList[vertex]){
            this.adjacentList[vertex] = [];
            console.log(`Vertex ${vertex} added`)
        } else {
            console.log(`Vertex ${vertex} already exsit`)
        }

        return this.adjacentList;   
    }

    addEdge(vertex1, vertex2) {
        if (
             // Makes sure both vertices exist before adding an edge.
            this.adjacentList[vertex1] &&
            this.adjacentList[vertex2] &&

            // Prevents adding a duplicate edge from vertex1 to vertex2.
            // we dont have to do !this.adjacencyList[vertex2].includes(vertex1) because In a correctly maintained undirected graph:
            // if vertex1 is connected to vertex2, then vertex2 should already be connected to vertex1.
            !this.adjacentList[vertex1].includes(vertex2)

            // this.adjacencyList[vertex1] returns an array of neighbors
            // .includes(vertex2) checks if the connection already exists
        ) {
            this.adjacentList[vertex1].push(vertex2);
            this.adjacentList[vertex2].push(vertex1);
            console.log(`edge added between ${vertex1} and ${vertex2}`);
        } else {
            console.log("Invalid vertices or edge already exists");
        }
    }

    removeEdge(vertex1, vertex2) {
        if (this.adjacentList[vertex1] && this.adjacentList[vertex2]) {


            const edgeExist =
            this.adjacentList[vertex1].includes(vertex2) &&
            this.adjacentList[vertex2].includes(vertex1);

            if (!edgeExist) { // check if edge exists between the vertex
                console.log(`No edge exists between ${vertex1} and ${vertex2}`);
                return;
            }

            // Replace the original list with this filtered list.
            this.adjacentList[vertex1] = this.adjacentList[vertex1].filter((v) => v !== vertex2);
            this.adjacentList[vertex2] = this.adjacentList[vertex2].filter((v) => v !== vertex1);

            console.log(`Edge removed between ${vertex1} and ${vertex2}`);
        } else {
            console.log("One or both vertices not found.");
        }
    }

    removeVertex(vertex) {
        if (!this.adjacentList[vertex]) {
            console.log(`Vertex ${vertex} not found.`);
            return;
        }

        // ensuring that all edges connected to the vertex are cleaned up before deleting the vertex itself.
        while (this.adjacentList[vertex].length > 0) {
            const neighbor = this.adjacentList[vertex].pop();
            this.removeEdge(vertex, neighbor);
        }

        delete this.adjacentList[vertex];
        console.log(`vertex ${vertex} and all connected edges removed`);
    }


    printGraph(){
        console.log(this.adjacentList);
    }

}

const g = new Graph();
g.addVertex("a");
g.addVertex("b");
g.addVertex("a");
g.addVertex("c");
g.printGraph();

g.addEdge("a", "b");
g.printGraph();

g.removeEdge("a", "c");
g.printGraph();

g.removeVertex("a");
g.printGraph();