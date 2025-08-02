

class Minqueue {
    constructor() {

        // Main queue to store values in FIFO order
        this.queue = [];

        // Secondary queue to keep track of current and future minimums
        this.minQueue = [];
    }

    enqueue (value) {
        // Add value to the main queue
        this.queue.push(value);

        // Maintain minQueue in increasing order:
        // Remove all values from the back that are larger than the new value,
        // because they can never be the minimum in the future
        
        while (this.minQueue.length && this.minQueue[this.minQueue.length -1] > value) {
            this.minQueue.pop();
        }

        // Push the new value into minQueue as a candidate for future min
        this.minQueue.push(value);
    }

    dequeue () {

        // If main queue is empty, return null
        if (this.queue.length === 0) return null;

        // Remove the value from the front of the queue
        const removed = this.queue.shift();

        // If the removed value is the current min, also remove it from minQueue
        if (removed === this.minQueue[0]) {
            this.minQueue.shift();
        }

        return removed;
    }

    getMin () {

        // Return the current minimum (front of minQueue), or null if empty
        if (!this.minQueue.length) return null;
        return this.minQueue[0]; 
    }
}

const q = new Minqueue();
q.enqueue(1);
q.enqueue(3);
q.enqueue(7);
q.enqueue(1);
q.enqueue(3);

console.log(q);

// minQueue is showing [1, 1, 3] instead of [1, 3] — because this is not a bug, it’s the intended and correct behavior.
//q.enqueue(7);
// queue:     [1, 3, 7]
// 7 > 3 → keep both
// minQueue: [1, 3, 7]

//q.enqueue(1);
// queue:     [1, 3, 7, 1]
// Now 1 < 7 → pop 7
// 1 < 3 → pop 3
// 1 == 1 → no pop (since it's not greater)
// push 1
// minQueue: [1, 1]

// 🤔 Why are there two 1s?
// Because:
// The first 1 came early and stayed as the min
// The second 1 came after popping larger values
// It is still a valid min — in the future it may be needed after the first 1 is dequeued

// so it’s a compressed tracker of future mins, in order, with duplicates when needed


/*

📝 MinQueue Master Note (with O(1) getMin)
🚀 What is MinQueue?
A MinQueue is a special kind of queue that supports:

Operation	Purpose	                                  Time Complexity
enqueue(x)	Add element to the back of queue	      O(1) amortized
dequeue()	Remove element from the front of queue	  O(1)
getMin()	Return the current minimum in queue	✅    O(1)

To build this, we use two queues (arrays):
1. queue: Regular FIFO queue (e.g. [5, 3, 7, 2])
2. minQueue: Special tracker that always keeps the current and future minimums

💡 Why We Need minQueue
You asked:
“If 2 is dequeued and it's the current min, how do I know what the next min is?”
That’s why we use minQueue — it remembers the next best minimum even after we remove the current one.
But to do that efficiently, we must manage it in a smart way.

⚠️ The Core Confusion (You Nailed It)
You were stuck on this line:

while (
  minQueue.length &&
  minQueue[minQueue.length - 1] > value
) {
  minQueue.pop();
}

And the reason we do this is critical:
🔥 We remove all values from the back of minQueue that are greater than the new value.
Why?
Because if the new value is smaller and newer,
all those older, bigger values are now useless — they will never become the minimum.


🧠 Real-World Example:
Let’s enqueue in this order: 5 → 3 → 7 → 2

Step-by-step:
Action	    queue	      minQueue	       Why
enqueue(5)	[5]	          [5]	          First value
enqueue(3)	[5, 3]	      [3]	          3 < 5, remove 5
enqueue(7)	[5, 3, 7]	  [3, 7]	      7 > 3, keep both
enqueue(2)	[5, 3, 7, 2]  [2]	          2 < 7 & 3, remove both

📉 Final minQueue: [2]
Because 2 is the smallest and last to arrive
Everything before it is now irrelevant as a future min



🔁 Now What Happens on Dequeue?
Let's say we dequeue() → removes 5

Is 5 === minQueue[0]? ❌ No
So minQueue stays the same

Then we dequeue() → removes 3
Still not equal to minQueue[0] → still okay

Then dequeue() → removes 7
Still not equal

Then dequeue() → removes 2
✅ 2 === minQueue[0] → now remove 2 from both queues

Now:
queue:     []
minQueue: []
This is fine — because the queue is empty too

✨ Summary Mental Model
When Enqueuing x:
Push to queue
In minQueue, remove all values larger than x from the back
Then push x to minQueue

When Dequeuing:
Remove from front of queue
If value is equal to minQueue[0], also remove from minQueue

Why It Works:
minQueue stores only values that might become the min in the future
Maintained in increasing order
minQueue[0] is always the current minimum in O(1)

*/