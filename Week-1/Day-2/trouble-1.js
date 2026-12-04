// Developer: Ashton Scruggs
// Scenario: A dev is trying to print the value of num3, but the console displays an error.

//Troubleshoot this code:

let num1 = 10; // global variable set
let num2 = 20; // global variable set

{
    let num3 = 30; // block scope variable set
    console.log(num1); // calls on global variable in block space, which works
    console.log(num2); // calls on global variable in block space, which works
}

console.log(num3); // can't call on block scope variable outside of the block

/* Questions:

Why does console.log(num3) produce an error?
 It is (ReferenceError: num3 is not defined) undefined at global level

Why can num1 and num2 be accessed inside the curly-braces?
 They exist on the global scope.

How would you correct the code so that all three variables can be printed?
 Move **let num3 =30;** to the line underneath **let num2 = 20;**
 so that it is in the global scope and not in the block scope.

*/

// Corrected Code:

let num1 = 10;
let num2 = 20;
let num3 = 30;

{
console.log(num1);
console.log(num2);
console.log(num3);
}

// All three variables can be printed, even within the block, because they are all in the global scope.
