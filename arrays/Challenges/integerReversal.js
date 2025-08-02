// 1. Convert number to string (toString method)
// 2. Convert String to array (split method)
// 3. Reverse the string (reverse method)
// 4. Convert array back to string (join method)
// 5. Convert string to number (parseInt method)
// 6. Return the number

const reverseInt = (n) => {
    const reversed = n.toString().split("").reverse().join("");
    return parseInt(reversed) * Math.sign(n);
};

console.log(reverseInt(-123));



// without using any methods :
const ReverseInt = (n) => {
    let reversed = 0;
    let number = Math.abs(n);                   // Make it positive for now


    while (number > 0) {
        let lastDigit = number % 10;           // Get the last digit
        reversed = reversed * 10 + lastDigit;  // reversed * 10 + digit shifts the existing digits to the left and adds the new one
        number =  Math.floor(number / 10);     // Remove last digit
    }
    return reversed * Math.sign(n);            // Restore original sign
}

console.log(ReverseInt(-123));


