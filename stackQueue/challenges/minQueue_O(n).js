
class Queue {
    constructor() {
    this.queue = [];
    }

    enqueue(value) {
        this.queue.push(value);
    }

    dequeue() {
        if (this.queue.length === 0) return null;

        const frontItem = this.queue[0];

        for (let i = 0; i < this.queue.length - 1; i++){
            this.queue[i] = this.queue[i + 1];
        }

        this.queue.length--;
        return frontItem;
    }

    getMin() {

        let  min = this.queue[0];

        for (let i = 1; i < this.queue.length; i++) { // Start from 1 (0 is already in min)
            if (this.queue[i] < min) {
                min = this.queue[i];
            }
        }

        return min;
    }

}

const q = new Queue();
q.enqueue(10);
q.enqueue(5);
q.enqueue(8);
q.enqueue(2);
q.enqueue(7);


console.log(q.getMin());