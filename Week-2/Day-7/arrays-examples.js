// Arrays

/* Definition:
What is an array?

    An array is a data structure that can hold a fixed number of values of
    a single type. It is a collection of elements, each identified by an
    index or key. Arrays are used to store multiple values in a single variable,
    making it easier to manage and manipulate data. In most programming
    languages, arrays are zero-indexed, meaning the first element is accessed with
    an index of 0.
*/
let colors = ["red", "blue", "green", 12, true, {}];
//              0,      1,      2,     3,   4,   5,
{

  // Without arrays
  let color1 = "red";
  let color2 = "blue";
  let color3 = "green";
  // This is very inefficient and would create unnecessary clutter in code

  // Arrays use index numbers for each item contained within it
  // Indexes start at 0 
  console.log(colors[0])
  console.log(colors[1])
  console.log(colors[2])

}

// Loop
{
  // Reapeats code automatically
  // Instead of using:
  console.log(colors[0]);
  console.log(colors[1]);
  console.log(colors[2]);
  // We use a loop to itereate over the array
  for (let i = 0; i < 3; i++) { //(initialization; condition; increment)
    console.log(i) // Demonstration of simple counting
    console.log(colors[i]) // Demonstration of simple iterating through the array
  }
}

// Increment and Decrement Operators
//  ++        1      --
// Loops
// while
// do...while
// for (general use)
// for...of (looping the iterables [arrays, strings, objects])
// for...in (loops through object keys)