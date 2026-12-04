/* 
Developer: Ashton Scruggs 
(Multi-line Comment)
*/

// (Single-line Commend) Day-2 Variables

/* 
In JavaScript, variables are used to store data values. You can declare variables
using var, let, or const.

** let ** is used to declare variavles that have a block scope. let can be reassigned within its block scope.
An example of this would be:
*/

let myVariable = 10;
myVariable = 20; // This is allowed

// Explain why? // This is a changeable variable, meaning I can insert a different value as I code.

/* 
const is used to declar variables that have a block scope and cannot be reassigned.
const is preferred when yo uwant to create a variable that should not be reassigned.
const can be reassigned only if it is an object or array, but the reference itself can not be changed.

An example of this would be:
*/

const myArray = [1, 2, 3]; //array have regular brackets
        // index: 0 1 2 ...
myArray.push(4); // This is allowed // .push allows you to insert a new value into the end of the array
myArray = [5, 6, 7] ; // This will throw an error...why?

// a const declares a variable the same way as let, but it doesn't allow you to reassign it to another value.

/*
var is used to declre variables that have a function scope or global scope if declared outside of a function.
var is deprecated in modern JavaScript in favor of let and const.
The reason is that var can lead to unexected behavior due to its function/global scope.

An example of this would be:
*/

var myVar = 30;
myvar = 22; // This is allowed, but why?
var currentYear = 2026;

// Variable declaration examples:

var name = "John"; // global scope being used
var name2 = ["John", "Chris", "Mike", "Riley", "Sarah"];
let age = 35; // block scope being used
const country = "USA"; // block scope, with constant value.

function ageAccess () {
    Access = myVar - currentYear ;
    console.log(Access);
}

function nameVeriify () {
    verification = name2(user.input) // upser.input is only (0-5) use index as ID#
    cosole.log(nameVerify);
}