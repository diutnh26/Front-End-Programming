// main.js – Exercise 10: Loading data with fetch
// Write your code below, one step at a time.
//
//   Step 1  A first request
//   Step 2  The same with async and await
//   Step 3  Loading and error states
//   Step 4  Testing the error

//=====================================================
//   Step 1  A first request
fetch("projects.json")
  .then((response) => response.json())
  .then((data) => console.log(data.length, "projects loaded"));

//   Step 2  The same with async and await
const loadBtn = document.querySelector("#load");
const statusEl = document.querySelector("#status");
const box = document.querySelector("#projects");

function renderProjects(projects) {
  box.innerHTML = "";
  for (const p of projects) {
    const card = document.createElement("article");
    card.className = "card project";
    card.innerHTML = `<h3></h3><p class="status"></p><div class="tags"></div>`;
    card.querySelector("h3").textContent = p.title;
    card.querySelector("p").textContent = p.year;
    for (const tag of p.tags) {
      const span = document.createElement("span");
      span.className = "tag";
      span.textContent = tag;
      card.querySelector(".tags").append(span);
    }
    box.append(card);
  }
}

async function loadProjects() {
  const response = await fetch("projects.json");
  const projects = await response.json();
  renderProjects(projects);
}

loadBtn.addEventListener("click", loadProjects);

//   Step 3  Loading and error states
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function loadProjects() {
  statusEl.textContent = "Loading…";
  statusEl.classList.remove("error");
  loadBtn.disabled = true;
  try {
    await wait(800);
    const response = await fetch("projects.json");
    if (!response.ok) {
      throw new Error(`Server answered ${response.status}`);
    }
    const projects = await response.json();
    renderProjects(projects);
    statusEl.textContent = `${projects.length} projects`;
  } catch (error) {
    statusEl.textContent = `Could not load the projects: ${error.message}`;
    statusEl.classList.add("error");
  } finally {
    loadBtn.disabled = false;
  }
}

//   Step 4  Testing the error
// const response = await fetch("project.json"); // wrong name, only to test
