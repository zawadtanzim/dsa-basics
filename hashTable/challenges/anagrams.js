

function groupAnagrams(strs) {
    const map = {};

    for (const word of strs) {
        const sorted = word.split("").sort().join(""); // Normalize word

        if(!map[sorted]) {
            map[sorted] = [];  // Initialize group if not exists
        }

        map[sorted].push(word);  // Add word to its group
    }

    return Object.values(map);  // Object.values() is a built-in JavaScript function that takes an object and returns an array of all its values (ignores the keys).
}




const strs = ["eat", "tea", "tan", "ate", "nat", "bat"];
// Output: [["eat", "tea", "ate"], ["bat"], ["nat", "tan"]]

console.log(groupAnagrams(strs));


/*

You built an object called map like this:
map = {
  "aet": ["eat", "tea", "ate"],
  "ant": ["tan", "nat"],
  "abt": ["bat"]
}
These are the grouped anagrams — the keys (like "aet") are the sorted words, and the values are arrays of anagrams.
*/
