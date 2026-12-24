// main.js – Exercise 9: To-do list with localStorage
// Write your code below, one step at a time.
//
//   Step 1  The data, saving and loading
//   Step 2  Drawing the list
//   Step 3  Adding a task
//   Step 4  One listener for all tasks
//   Step 5  Clearing finished tasks

//=====================================================
//   Step 1  The data, saving and loading
const form = document.querySelector("#todo-form");
const input = document.querySelector("#todo-input");
const list = document.querySelector("#todos");
const left = document.querySelector("#left");

let todos = JSON.parse(localStorage.getItem("todos")) ?? [];

function save() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

//   Step 2  Drawing the list
function render() {
  list.innerHTML = "";
  for (const todo of todos) {
    const li = document.createElement("li");
    li.dataset.id = todo.id;
    li.classList.toggle("done", todo.done);
    li.innerHTML = `<input type="checkbox" aria-label="Done"> <span></span> 
<button class="delete" aria-label="Delete">×</button>`;
    li.querySelector("input").checked = todo.done;
    li.querySelector("span").textContent = todo.text;
    list.append(li);
  }
  const count = todos.filter((t) => !t.done).length;
  left.textContent = `${count} task(s) left`;
}

render();

//   Step 3  Adding a task
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (text === "") return;
  todos.push({ id: Date.now(), text: text, done: false });
  input.value = "";
  save();
  render();
});

//   Step 4  One listener for all tasks
list.addEventListener("click", (event) => {
  const li = event.target.closest("li");
  if (!li) return;
  const id = Number(li.dataset.id);
  if (event.target.matches(".delete")) {
    todos = todos.filter((t) => t.id !== id);
  } else if (event.target.matches("input")) {
    const todo = todos.find((t) => t.id === id);
    todo.done = !todo.done;
  } else {
    return;
  }
  save();
  render();
});

//   Step 5  Clearing finished tasks
document.querySelector("#clear").addEventListener("click", () => {
  todos = todos.filter((t) => !t.done);
  save();
  render();
});
