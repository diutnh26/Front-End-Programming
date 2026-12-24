export class Quiz {
  constructor(questions) {
    this.questions = questions;
    this.index = 0;
    this.score = 0;
  }

  get current() {
    return this.questions[this.index];
  }

  get isOver() {
    return this.index >= this.questions.length;
  }

  answer(choice) {
    const right = choice === this.current.answer;
    if (right) this.score++;
    return right;
  }

  next() {
    this.index++;
  }
}
