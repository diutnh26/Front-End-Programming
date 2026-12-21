// main.js – Exercise 2: Operators and conditions
// Write your code below, one step at a time.
//
//   Step 1  Arithmetic
//   Step 2  Strings and numbers
//   Step 3  Comparing values
//   Step 4  if, else if and else
//   Step 5  Combining conditions
//   Step 6  The ternary operator


//=======================================================
//   Step 1  Arithmetic
console.log("Step 1  Arithmetic");
const price = 45000; 
const quantity = 3; 
console.log(price * quantity); 
console.log(10 % 3); 
console.log(0.1 + 0.2); 

//   Step 2  Strings and numbers
// + được hiểu là nối chuỗi khi một trong 2 giá chị là dạng chuỗi
console.log(" ");
console.log("Step 2  Strings and numbers");
console.log("5" + 3, "5" - 3); 
console.log(Number("5") + 3);

//   Step 3  Comparing values 
console.log(" ");
console.log("Step 3  Comparing values");
console.log(5 == "5", 5 === "5"); //chỉ giá trị –> true, kiểu giá trị –> false
console.log(5 !== 6, 7 >= 7);

//   Step 4  if, else if and else
console.log(" ");
console.log("Step 4  if, else if and else");
const score = 7.5; 
if (score >= 8) { 
console.log("Grade: A"); 
} else if (score >= 6.5) { 
console.log("Grade: B"); 
} else { 
console.log("Grade: C"); 
}

//   Step 5  Combining conditions
console.log(" ");
console.log("Step 5  Combining conditions");
const hasStudentCard = true; 
const isMember = false; 
if (hasStudentCard && !isMember) { 
console.log("Student price: 10% off"); 
}
if (hasStudentCard || isMember) { 
console.log("Free tea refill"); 
}

//   Step 6  The ternary operator
console.log(" ");
console.log("Step 6  The ternary operator");
const result = score >= 5 ? "Pass" : "Fail"; 
console.log(result); 

