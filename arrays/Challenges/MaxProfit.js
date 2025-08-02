// You are given an array prices where prices[i] is the price of a stock on the i-th day.
// You want to maximize your profit by choosing one day to buy and a different day in the future to sell.
// Return the maximum profit you can achieve.
// If you cannot make a profit, return 0.



const prices = [7, 1, 5, 3, 6, 4];

const maxProfit = (prices) => {
    
    // Assume the first day is the cheapest to buy
    let minPrice = prices[0];
    // we havnot sold anythings yet so maxProfit is 0
    let maxProfit = 0;

    for (let i = 1; i < prices.length; i++) {

        let currentPrice = prices[i];

        // Update minimum price if a lower price is found
        minPrice = Math.min(minPrice, currentPrice);
        
        // Calculate potential profit for selling today
        const potentialProfit = currentPrice - minPrice;
        
        // Update maxProfit if a higher profit is found
        maxProfit = Math.max(maxProfit, potentialProfit); 
    }

    return maxProfit;
};

const profit = maxProfit(prices);
console.log(`maximum profit: ${profit}`);





/*

Brute Force Solution (O(n²)) — easy to grasp

const maxProfit = (prices) => {
  let maxProfit = 0;

  for (let i = 0; i < prices.length; i++) {
    for (let j = i + 1; j < prices.length; j++) {
      let profit = prices[j] - prices[i]; // buy at i, sell at j
      if (profit > maxProfit) {
        maxProfit = profit;
      }
    }
  }

  return maxProfit;
};

*/