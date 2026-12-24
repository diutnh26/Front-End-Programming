// main.js – Exercise 1: First steps in JavaScript
// Write your code below, one step at a time.
//
//   Step 1  Printing to the Console
//   Step 2  Variables with const and let
//   Step 3  Types and typeof
//   Step 4  Template literals
//   Step 5  String properties and methods
//   Step 6  Reading an error
//   Step 7  Fixing the error

//   Step 1  Printing to the Console
const fullName = "Minh Anh"; 
let age = 20; 
console.log(fullName, age); 

//   Step 2  Variables with const and let
age = 21;
console.log("Next year:", age);

//   Step 3  Types and typeof
console.log(typeof fullName, typeof age, typeof true); 
console.log(typeof undefined, typeof null); 

//Step 4: Template literals
console.log(`Hi, I am ${fullName} and I am ${age} years old.`);

//Step 5: String properties and methods
console.log(fullName.length); 
console.log(fullName.toUpperCase()); 
console.log(fullName.includes("Anh"), fullName.slice(0, 4)); 

//Step 6: Reading an error + Step 7: Fixing the error
let city = "Saigon"; 
city = "Hanoi"; 
console.log(city); 






