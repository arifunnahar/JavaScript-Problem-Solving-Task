
// Problem 3: Check for Palindrome

function isPalindrome(str) {
    let reversed = str.split("").reverse().join("");
    return str === reversed;
}


// console.log(isPalindrome("madam")); // Output: true
// console.log(isPalindrome("hello")); // Output: false
