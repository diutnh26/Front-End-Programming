// main.js – Exercise 4: Arrays and objects
// Write your code below, one step at a time.
//
//   Step 1  An array
//   Step 2  Looping over an array
//   Step 3  An object
//   Step 4  An array of objects
//   Step 5  map and filter
//   Step 6  reduce and find
//   Step 7  Destructuring and spread
//   Step 8  Sorting a copy

//=====================================================
//   Step 1  An array
console.log("Step 1  An array");
const skills = ["HTML", "CSS"];
skills.push("JavaScript");
console.log(skills);
console.log(skills.length, skills[0]);

//   Step 2  Looping over an array
console.log(" ");
console.log("Step 2  Looping over an array");
for (const skill of skills) {
  console.log(`- ${skill}`);
}

//   Step 3  An object
console.log(" ");
console.log("Step 3  An object");
const student = { name: "Minh Anh", year: 3, skills: skills };
console.log(student.name, student.year);
student.city = "Saigon";
console.log(student);

//   Step 4  An array of objects
console.log(" ");
console.log("Step 4  An array of objects");
const projects = 
[
  { title: "Portfolio", hours: 20, done: true },
  { title: "Weather app", hours: 35, done: false },
  { title: "To-do list", hours: 12, done: true },
];
console.log(projects[1].title);

//   Step 5  map and filter
console.log(" ");
console.log("Step 5  map and filter");
const titles = projects.map((p) => p.title); 
const finished = projects.filter((p) => p.done); 
console.log(titles); 
console.log(`${finished.length} projects finished`);

//   Step 6  reduce and find
console.log(" ");
console.log("Step 6  reduce and find");
const totalHours = projects.reduce((sum, p) => sum + p.hours, 0); 
const big = projects.find((p) => p.hours > 30); 
console.log(totalHours, big.title); 

//   Step 7  Destructuring and spread
console.log(" ");
console.log("Step 7  Destructuring and spread");
const { year, city } = student; 
const moreSkills = [...skills, "Git"]; 
console.log(year, city); 
console.log(moreSkills);

//   Step 8  Sorting a copy
console.log(" ");
console.log("Step 8  Sorting a copy");
const byHours = [...projects].sort((a, b) => a.hours - b.hours); 
console.log(byHours.map((p) => p.title)); 