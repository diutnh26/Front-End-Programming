// main.js – Exercise 6: Events
// Write your code below, one step at a time.
//
//   Step 1  Reacting to a click
//   Step 2  Reacting to typing
//   Step 3  A warning near the limit
//   Step 4  Switching the theme
//   Step 5  Showing and hiding
//   Step 6  The keyboard and the event object


//==============================================
//   Step 1  Reacting to a click
let likes = 0; 
const likeBtn = document.querySelector("#like"); 
const likesEl = document.querySelector("#likes"); 
likeBtn.addEventListener("click", () => { 
likes++; 
likesEl.textContent = likes; 
});

//   Step 2  Reacting to typing
const bio = document.querySelector("#bio"); 
const count = document.querySelector("#count"); 
bio.addEventListener("input", () => { 
count.textContent = `${bio.value.length} / 120`; 
});

//   Step 3  A warning near the limit
bio.addEventListener("input", () => { 
count.classList.toggle("warn", bio.value.length > 100); 
}); 

//   Step 4  Switching the theme
const themeBtn = document.querySelector("#theme"); 
themeBtn.addEventListener("click", () => { 
document.body.classList.toggle("dark"); 
const isDark = document.body.classList.contains("dark"); 
themeBtn.textContent = isDark ? "Light mode" : "Dark mode"; 
});

//   Step 5  Showing and hiding
const helpBtn = document.querySelector("#help-btn"); 
const help = document.querySelector("#help"); 
helpBtn.addEventListener("click", () => { 
help.hidden = !help.hidden; 
});

//   Step 6  The keyboard and the event object
document.addEventListener("keydown", (event) => { 
  if (event.key === "Escape") { 
    help.hidden = true; 
  } 
});

