/* Developer: Ashton Scruggs */

// Scopes within JavaScript

//Types of Scope

//1. Global Scope ***
//Global scope refers to variables that are accessible from anywhere in the code
//Example:

var globalVar = "I am global";
//beginning of a Block Function
function checkGlobalScope() {
    console.log(globalVar); // accessible here
}
//End of a Block function
console.log(globalVar); // accessible here also (outside of the block function)

//2. Block Scope ***
//Block scope referes to variables that are accessible only within the block where they are defined.
// This is typically used with **let** and **const**.
//Example:

{
    let blockVar = "I am block scoped";
    console.log(blockVar); // accessible here
}
console.log(blockVar); // not accessible here, will throw error in the output.


//3. Function/LocalScope
// Function scope refers to variables that are accessible only within the function or block where they are defined.
//Example:

function checkLocalScope() {
    var localVar ="I am local";
    console.log(localVar); // accessible here
}
console.log(localVar); // Not accesible here, will throw an error