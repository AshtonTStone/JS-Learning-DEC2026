// Developer: Ashton Scruggs
// Functions of JavaScript - Day 3

/*
The normal way to define a function in JavaScript is by using the function keyword
followed by the function name and parentheses ().

The code block inside the curly braces {} contains the statements that define the function's behavior.
Parentheses () are used to enclose the arguments when calling a function.

If a function does not require any arguments, yo ustill need to cinlude the parentheses when calling it.

To call a function, you simply use the function name followed by parentheses.
If the function requires arguments, you pass them inside the parentheses.
*/

// Example of function (simple)

function greet(name) {              // argument (name = "String")
    console.log("Hello, " +name + "!")
}

greet("Chris"); // Output: Hello, Chris!

function currency(money) {
    console.log("$" + money + "USD"); // Library for symbol and USD abbrv. are location js-function.js line 65
}
currency(3.99); // Output: $3.99 USD

/* 
Functions can take parameters and return values.
Paramenters are inputs to the fucntion, and the return value is the output of the function.
*/

// Example of parameters and return values

function add(a,b) {
    return a + b;
}

function fullName(First, Last) {
    return First + " " + Last;
}

console.log(add(7,8));

console.log(fullName("Ashton", "Scruggs"));

// console.log has to be used when return is used in the function, as that value isn't set to print immediately from the function running

/*
Arguments are the actual values passed to the function when it is called
*/

// Example of functions with arguments

function section(name) {
    console.log("Good Morning, " + name + "!")
}

section("Ashton") // Output: Good Morning, Ashton!

/*
The difference between parameters and arguments are the location inwhich it's used.

Parameters are used in the creation of the function itself (i.e. function person(name)) {} // name being the parameter)

Arguments are used when the function is being called and required the user to input a value for the parameters.
(i.e.) console.log(person("John")); & person("John");
*/

function pemdas(a, b, c, d) {
    function exp(a, b) {
        return a ** b;
    }
    function add(c) {
        return exp(a, b) + c;
    }
    function sub(d) {
        return add(c) - d;
    }
    console.log(sub(d)) // established results of equations to be printed by calling on the function pemdas
}

pemdas(23, 2, 16, 2);

// Function Expression      Use of operators to perform equations
// A function expression creates a function and stores it in a variable
//Example:

const multiply = function(a, b) {
    return a * b;
}

console.log(multiply(2, 2))

// Arrow Function
// an arrow function is a shorter way to write a function expression

const divide = (b, d) => {
    return b / d;
}

console.log(divide(2, 2))