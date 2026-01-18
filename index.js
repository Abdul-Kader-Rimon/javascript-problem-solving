// Problem 1: Reverse a String 
// Write a function that takes a string and returns it reversed.


function reverseString(string) {
    const reversed = string.split("").reverse().join("");
    return reversed;
}

 
console.log(reverseString("hello"));  


// Problem 2: Count Vowels in a String
// Write a function that counts how many vowels (a, e, i, o, u) are in a given string.

function countVowels(string) {
    const vowels = "aeiouAEIOU";
    let count = 0;
    for (let charecter of string) {
        if (vowels.includes(charecter)) {
            count ++
        }
    }
    return count;
}

console.log(countVowels("programming"));

 


// Problem 3: Check for Palindrome
// Write a function that checks if a string is a palindrome (reads the same forward and backward).

function isPalindrome(string) {

    const reversed = string.split("").reverse().join("");

    const result = string === reversed;
    return result;
}

 
console.log(isPalindrome("madam"));  
console.log(isPalindrome("hello")); 


// Problem 4: Find the Maximum Number
// Write a function that takes an array of numbers and returns the largest number.
 

function findMaxNumber(numbers) {
    
    let maxNumber = numbers[0]; 
    
    for (let number of numbers) {
        if (number > maxNumber) {
            maxNumber = number;  
        }
    }
    return maxNumber;
}

 
console.log(findMaxNumber([5, 1, 9, 3]));  



// Problem 5: Remove Duplicates from an Array
// Write a function that removes all duplicate numbers from an array.

function revmoveDuplicates(numbers) {
    let uniqueNumbers = [];
    for (let number of numbers) {
        if (!uniqueNumbers.includes(number)) {
            uniqueNumbers.push(number);
        }
    }
    return uniqueNumbers;
}

console.log(revmoveDuplicates([1, 2, 2, 3, 4, 4]));

//  Problem 6: Sum of All Numbers in an Array
// Write a function that returns the sum of all numbers in an array.

function sumNumbers(numbers) {
    let sum = 0;
    for (let number of numbers) {
        sum += number;

    }
    return sum;

}

console.log(sumNumbers([1, 2, 3, 4]));


// Problem 7: Find Even Numbers in an Array
// Write a function that returns all even numbers from a given array.


function findEvenNumbers(numbers) {

    let evenNumbers = [];


    for (let number of numbers) {
        if (number % 2 === 0) {
            evenNumbers.push(number);
        }
    }

    return evenNumbers;
}

console.log(findEvenNumbers([1, 2, 3, 4, 5, 6]));


// Problem 8: Capitalize First Letter of Each Word
// Write a function that capitalizes the first letter of each word in a string.

function capitaliz(sentence) {
    let words = sentence.split(" ");
    let result = [];


    for (let word of words) {
        let capitalized = word[0].toUpperCase() + word.slice(1);

        result.push(capitalized);
    }

    return result.join(" ");
}
 
console.log(capitaliz("hello world"));



// Problem 9: Find the Factorial of a Number
// Write a function that calculates the factorial of a number using a loop.

function findFactorial(number) {
    let result = 1;

    for (let i = 1; i <= number; i++){
        result = result * i;

    }

    return result;
}

console.log(findFactorial(5));

// Problem 10: PingPong Challenge
// Write a function that prints numbers from 1 to 20.


function PingPong() {
    for (let i = 1; i <= 20; i++){
        if (i % 3 === 0 && i % 5 === 0) {
            console.log("pingPong");
        } else if (i % 3 === 0) {
             console.log("ping");
        } else if (i % 5 === 0) {
             console.log("pong");
        } else {
            console.log(i);
        }
    }
}

PingPong();

 