// main.js – Exercise 3: Functions and loops
// Write your code below, one step at a time.
//
//   Step 1  A function that returns a value
//   Step 2  Several parameters and a default value
//   Step 3  Arrow functions
//   Step 4  A for loop
//   Step 5  A while loop
//   Step 6  A loop inside a function

//====================================================
//   Step 1  A function that returns a value
console.log("Step 1  A function that returns a value");
function greet(person) {
  return `Hello, ${person}!`;
}
console.log(greet("Lan"));
console.log(greet("Bao"));

//   Step 2  Several parameters and a default value
console.log(" ");
console.log("Step 2  Several parameters and a default value");
function total(price, quantity = 1) {
  return price * quantity;
}
console.log(total(45000, 2));
console.log(total(45000));

//   Step 3  Arrow functions
console.log(" ");
console.log("Step 3  Arrow functions");
const withVat = (amount) => amount * 1.1;
console.log(withVat(100000));

//   Step 4  A for loop
console.log(" ");
console.log("Step 4  A for loop");
for (let i = 1; i <= 5; i++) {
  console.log(`7 x ${i} = ${7 * i}`);
}

//   Step 5  A while loop
console.log(" ");
console.log("Step 5  A while loop");
let money = 100000;
let weeks = 0;
while (money > 0) {
  money = money - 30000;
  weeks++;
}
console.log(`The money lasts ${weeks} weeks.`);

//   Step 6  A loop inside a function
console.log(" ");
console.log("Step 6  A loop inside a function");
function sumTo(n) {
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  return sum;
}
console.log(sumTo(10), sumTo(100));


