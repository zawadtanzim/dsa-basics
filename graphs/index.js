/*

why DFS uses stack/recursion and BFS uses queue.

Let’s break it down clearly so it clicks forever:

🌱 The Real Reason: Traversal Order
It’s not just about printing.
It’s about the order in which nodes are explored.


🌊 Breadth-First Search (BFS) → Uses a Queue (FIFO)
Why?
Because BFS explores level by level — like a ripple:
Visit A → then B and C → then their children D, E, F...

A queue ensures:
    The first node discovered is the first processed.
    This gives a “top-down” or level-order feel.

✅ Good for:
    Finding shortest paths in unweighted graphs.
    Exploring things in waves or layers.


🌲 Depth-First Search (DFS) → Uses a Stack or Recursion (LIFO)
Why?
Because DFS goes as deep as possible before backtracking:
Visit A → go to B → then D → (no more children) → backtrack

A stack makes this happen:
    The last node added is the next one processed.
    That naturally causes “deep dives” into the graph/tree.

🧠 Recursion uses the call stack, so it's just an implicit stack.

✅ Good for:
    Exploring all paths
    Solving puzzles or backtracking
    Topological sorting


🎯 So Why Does It Matter?

Because it directly affects:
    How your algorithm works
    What problems it can solve
    Performance and correctness


For example:
    BFS guarantees shortest path in unweighted graphs — DFS does not
    DFS is easier to use for cycle detection in directed graphs


🧠 TL;DR Analogy:
| Search | Structure         | Behavior    | Analogy                                                      |
| ------ | ----------------- | ----------- | ------------------------------------------------------------ |
| BFS    | Queue             | Level-first | Like a crowd walking outward in rings                        |
| DFS    | Stack / Recursion | Depth-first | Like going down one hallway until the end, then backtracking |

    
*/
