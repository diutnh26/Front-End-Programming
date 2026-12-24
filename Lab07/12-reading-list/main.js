// main.js – Exercise 12: Practice: my reading list
// Write your code below, one step at a time.
//
//   Step 1  The data, saving and loading
//   Step 2  Drawing the list
//   Step 3  Adding a book
//   Step 4  Changing the status and deleting
//   Step 5  The filter buttons
//   Step 6  Starting the page

//=====================================================
//   Step 1  The data, saving and loading
const form = document.querySelector("#book-form");
const list = document.querySelector("#books");
const count = document.querySelector("#count");
const filters = document.querySelector(".filters");

let books = [];
let filter = "all";

function save() {
  localStorage.setItem("books", JSON.stringify(books));
}

// Use the saved books. On the first visit, start with books.json.
async function load() {
  const saved = localStorage.getItem("books");
  if (saved !== null) {
    books = JSON.parse(saved);
    return;
  }
  const response = await fetch("books.json");
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const starters = await response.json();
  books = [...starters, ...books]; // keep a book added while loading
  save();
}

//   Step 2  Drawing the list
function render() {
  list.innerHTML = "";
  const visible = books.filter((b) => filter === "all" || b.status === filter);
  for (const book of visible) {
    const li = document.createElement("li");
    li.dataset.id = book.id;
    li.classList.toggle("done", book.status === "done");
    li.innerHTML = `<span><strong></strong> – <span class="author"></span></span>
<select aria-label="Status">
  <option value="want">Want to read</option>
  <option value="reading">Reading</option>
  <option value="done">Finished</option>
</select>
<button class="delete" aria-label="Delete">×</button>`;
    // textContent, so a title with < or > is shown as plain text
    li.querySelector("strong").textContent = book.title;
    li.querySelector(".author").textContent = book.author;
    li.querySelector("select").value = book.status;
    list.append(li);
  }
  count.classList.remove("error");
  count.textContent = `Showing ${visible.length} of ${books.length} book(s)`;
}

//   Step 3  Adding a book
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const title = data.get("title").trim();
  const author = data.get("author").trim();
  if (title === "" || author === "") return;
  books.push({ id: Date.now(), title, author, status: data.get("status") });
  form.reset();
  save();
  render();
});

//   Step 4  Changing the status and deleting
list.addEventListener("change", (event) => {
  if (!event.target.matches("select")) return;
  const id = Number(event.target.closest("li").dataset.id);
  const book = books.find((b) => b.id === id);
  book.status = event.target.value;
  save();
  render();
});

list.addEventListener("click", (event) => {
  if (!event.target.matches(".delete")) return;
  const id = Number(event.target.closest("li").dataset.id);
  books = books.filter((b) => b.id !== id);
  save();
  render();
});

//   Step 5  The filter buttons
filters.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  filter = button.dataset.status;
  filters.querySelector(".active").classList.remove("active");
  button.classList.add("active");
  render();
});

//   Step 6  Starting the page
async function start() {
  count.textContent = "Loading…";
  try {
    await load();
    render();
  } catch (error) {
    count.classList.add("error");
    count.textContent = `Could not load the books: ${error.message}`;
  }
}

start();
