// main.js – Exercise 5: Changing the page
// Write your code below, one step at a time.
//
//   Step 1  Selecting an element and changing its text
//   Step 2  Changing another element
//   Step 3  Adding a class
//   Step 4  Changing one style
//   Step 5  Changing attributes
//   Step 6  Changing many elements
//   Step 7  Adding HTML with innerHTML

//==========================================================
//   Step 1  Selecting an element and changing its text
console.log("Step 1  Selecting an element and changing its text")
const nameEl = document.querySelector(".name"); 
nameEl.textContent = "Minh Anh Tran"; 

//   Step 2  Changing another element
console.log(" ")
console.log("Step 2  Changing another element")
document.querySelector(".role").textContent = "Front-end student at UEF"; 
console.log(document.querySelector("#github")); 

//   Step 3  Adding a class
console.log(" ")
console.log("Step 3  Adding a class")
document.querySelector("#profile").classList.add("highlight");

//   Step 4  Changing one style
console.log(" ")
console.log("Step 4  Changing one style")
nameEl.style.color = "#a35d00"; 
nameEl.style.letterSpacing = "1px"; 

//   Step 5  Changing attributes
console.log(" ")
console.log("Step 5  Changing attributes")
const link = document.querySelector("#github"); 
link.href = "https://github.com/minhanh"; 
link.textContent = "github.com/minhanh"; 
document.querySelector("#avatar").setAttribute("alt", "Portrait of Minh Anh");

//   Step 6  Changing many elements
console.log(" ")
console.log("Step 6  Changing many elements")
const items = document.querySelectorAll(".skills li"); 
items.forEach((li) => li.classList.add("pill"));

//   Step 7  Adding HTML with innerHTML
console.log(" ")
console.log("Step 7  Adding HTML with innerHTML")
document.querySelector(".skills").innerHTML += `<li class="pill">Git</li>`;