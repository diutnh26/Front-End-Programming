// main.js – Exercise 11: A quiz with modules and a class
// Write your code below, one step at a time.
//
//   Step 1  Splitting the code into modules
//   Step 2  A class for the quiz
//   Step 3  Showing a question
//   Step 4  Next question and the result

//=======================================================
//   Step 1  Splitting the code into modules
import { questions } from "./data.js";
import { Quiz } from "./quiz.js";

//   Step 2  A class for the quiz (the class is in quiz.js)
const quiz = new Quiz(questions);

//   Step 3  Showing a question
const progressEl = document.querySelector("#progress");
const questionEl = document.querySelector("#question");
const choicesEl = document.querySelector("#choices");
const feedbackEl = document.querySelector("#feedback");
const nextBtn = document.querySelector("#next");

function showQuestion() {
  const q = quiz.current;
  progressEl.textContent = `Question ${quiz.index + 1} of ${quiz.questions.length}`;
  questionEl.textContent = q.text;
  feedbackEl.textContent = "";
  nextBtn.hidden = true;
  choicesEl.innerHTML = "";
  q.choices.forEach((choice, i) => {
    const btn = document.createElement("button");
    btn.className = "btn";
    btn.textContent = choice;
    btn.addEventListener("click", () => choose(i, btn));
    choicesEl.append(btn);
  });
}

function choose(i, btn) {
  const right = quiz.answer(i);
  for (const b of choicesEl.children) b.disabled = true;
  btn.classList.add(right ? "right" : "wrong");
  choicesEl.children[quiz.current.answer].classList.add("right");
  feedbackEl.textContent = right ? "Correct!" : "Not this one.";
  nextBtn.hidden = false;
}

showQuestion();

//   Step 4  Next question and the result
nextBtn.addEventListener("click", () => {
  quiz.next();
  if (!quiz.isOver) {
    showQuestion();
    return;
  }
  progressEl.textContent = "Finished";
  questionEl.textContent = `Your score: ${quiz.score} / ${quiz.questions.length}`;
  choicesEl.innerHTML = "";
  feedbackEl.textContent = "";
  nextBtn.hidden = true;
});
