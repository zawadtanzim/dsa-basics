// o(log n) time complexity refers to an algo run time that grows logarithmically with the size of the input(n)
// in simple term as the size of the input increases, the time it takes for the algo to run increases slowly

/*

lets try to find 1 in an array. but we'll use devide and conque method
[1, 2, 3, 4, 5, 6, 7, 8]

[1,2,3,4]   [5,6,7,8]
[1,2]   [3,4]
[1]   [2]

we divide 3 times to find 1

log2 8 = ? (2 to the what power equals 8?)
log2 8 = 3

Log n = Number of times you can cut n in half before it becomes 1.
Log n means: “How many times do I need to divide something in half before I'm left with 1 item?”



When we say “this algorithm takes log n time, we mean:
As the size of the input (n) grows, the number of steps the algorithm takes grows very slowly—specifically, by the number of times you can cut n in half before reaching 1.


If you hear: “This algorithm runs in log n time”
you're being told: “The steps grow very slowly—even if the input is huge—because we shrink the problem by half each time.

*/