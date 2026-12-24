// main.js – Exercise 8: Working with forms
// Write your code below, one step at a time.
//
//   Step 1  Handling the submit event
//   Step 2  Reading the values
//   Step 3  Checking the form yourself
//   Step 4  A message under each field

//================================================
const form = document.querySelector("#join");
const message = document.querySelector("#message");
const summary = document.querySelector("#summary");

//   Step 3  Checking the form yourself (turn off the browser's own pop-ups)
form.noValidate = true;

//   Step 4  A message under each field
function showErrors() {
  for (const field of form.querySelectorAll("input:not([type=checkbox]), select")) {
    field.nextElementSibling.textContent = field.validationMessage;
  }
}

//   Step 1  Handling the submit event
function handleSubmit(event) {
  event.preventDefault();
  showErrors();

  //   Step 3  Stop here if any field is invalid
  if (!form.checkValidity()) {
    form.classList.add("checked");
    message.textContent = "Please correct the fields in red.";
    return;
  }

  //   Step 2  Reading the values
  const data = new FormData(form);
  summary.textContent = `${data.get("name")} (${data.get("email")}), year ${data.get("year")}`;
  summary.hidden = false;
  message.textContent = "Thanks! We got your form.";
  form.reset();
  form.classList.remove("checked");
}

form.addEventListener("submit", handleSubmit);
