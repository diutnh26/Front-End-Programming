// main.js – Exercise 7: Creating elements from data
// Write your code below, one step at a time.
//
//   Step 1  Creating one element
//   Step 2  Drawing a list from an array
//   Step 3  An element inside an element
//   Step 4  Filtering with data attributes
//   Step 5  Adding items from a form
//   Step 6  Removing an item

//===================================================
//   Step 1  Creating one element
const list = document.querySelector("#skill-list");

const test = document.createElement("li");
test.textContent = "Test item";
list.append(test);

//   Step 2  Drawing a list from an array
const skills = [
  { name: "HTML", level: "good" },
  { name: "CSS", level: "good" },
  { name: "JavaScript", level: "learning" },
  { name: "Git", level: "learning" },
];
function render(items) {
  list.innerHTML = "";
  for (const skill of items) {
    const li = document.createElement("li");
    li.className = `skill ${skill.level}`;

    //   Step 3  An element inside an element
    li.textContent = skill.name + " ";
    const small = document.createElement("small");
    small.textContent = skill.level;
    li.append(small);

    //   Step 6  Removing an item
    li.addEventListener("dblclick", () => {
      skills.splice(skills.indexOf(skill), 1);
      render(skills);
    });

    list.append(li);
  }
}
render(skills);

//   Step 4  Filtering with data attributes
const buttons = document.querySelectorAll(".filters .btn");
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const level = button.dataset.level;
    const shown =
      level === "all" ? skills : skills.filter((s) => s.level === level);
    render(shown);
    buttons.forEach((b) => b.classList.toggle("active", b === button));
  });
});

//   Step 5  Adding items from a form
const form = document.querySelector("#add-form");
const input = document.querySelector("#new-skill");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = input.value.trim();
  if (name === "") return;
  skills.push({ name: name, level: "learning" });
  input.value = "";
  render(skills);
});
