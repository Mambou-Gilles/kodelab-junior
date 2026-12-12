---
number: 3
title: Quiz App
tagline: Ask questions, check answers and keep score, all with JavaScript.
status: full
minutes: 90
---

Your first app with JavaScript! You'll build a quiz: it shows a question, gives you buttons to answer, turns them green or red, counts your score, and shows your result at the end.

## What you'll build

| Part | What it does |
| --- | --- |
| **Layout** | A card with the question, the answer buttons, the score and a Next button |
| **Questions** | Stored in an array of objects, so adding more is easy |
| **Check** | Clicking an answer turns it green (right) or red (wrong) |
| **Score** | Goes up for every right answer |
| **Next** | Moves to the next question |
| **Results** | "You scored 2 out of 3!" and a Play again button |

## How it works

Same as the other projects: open the **Build** tab, work through the milestones, and your code carries on from one to the next. The dot shows which file to work in. Press **Show my page** often, and check the **Console** under your page: errors from `app.js` show up there.

> **Names to avoid:** the checker uses the names `test`, `check`, `find`, `findAll`, `page` and `files`. Don't use them for your own variables or functions.

## Skills you'll use

| Skill | Where you learned it |
| --- | --- |
| Arrays and objects | [JavaScript Topics 9 and 10](#09-arrays) |
| Functions | [JavaScript Topic 8](#08-functions) |
| `if` / `else` | [JavaScript Topic 6](#06-if-else) |
| Loops | [JavaScript Topic 7](#07-loops) |
| `querySelector`, `textContent`, `createElement` | [JavaScript Topics 14 and 15](#14-dom-events) |
| `addEventListener("click", ...)` | [JavaScript Topic 14](#14-dom-events) |
| `classList.add` | [JavaScript Topic 15](#15-dom-magic) |

## The plan: data, then show, then react

Most apps work like this:

1. **Data**: keep the information in variables (here: an array of questions).
2. **Show**: a function draws the data on the page (`showQuestion`).
3. **React**: event listeners change the data when the user clicks, then show it again.

Keep that idea in your head and every milestone will make sense.

## Make it your own

- Write your own questions about your favourite topic. Add as many as you like.
- Show "Question 2 of 5" above each question.
- Add a timer that counts down from 10 seconds for each question (JavaScript Topic 16).

```files
--- html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Quiz App</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>


  <script src="app.js"></script>
</body>
</html>
--- css
/* Your styles go here */
--- js
// Your JavaScript goes here
```

```exercise
--- title
Quiz layout
--- file
html
--- steps
1. In **index.html**, inside `<body>`, add `<main class="quiz">`.
2. Inside it add: an `<h1>`, a `<p id="question">`, an empty `<div id="answers"></div>`, a `<p id="score">Score: 0</p>` and a `<button id="next">Next</button>`.
--- tests
test("There is a quiz card with an h1", () => check(find("main.quiz h1"), "Add <main class=\"quiz\"> with an <h1> inside"));
test("There is a place for the question", () => check(find(".quiz #question"), "Add <p id=\"question\">"));
test("There is an empty box for the answers", () => check(find(".quiz #answers"), "Add <div id=\"answers\"></div>"));
test("There is a score that says Score: 0", () => expect(textOf("#score")).toBe("Score: 0"));
test("There is a Next button", () => check(find("button#next"), "Add <button id=\"next\">Next</button>"));
--- hint
The ids matter: JavaScript will find these elements by their id.
--- solution_html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Quiz App</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <main class="quiz">
    <h1>Quiz App</h1>
    <p id="question">Question goes here</p>
    <div id="answers"></div>
    <p id="score">Score: 0</p>
    <button id="next">Next</button>
  </main>

  <script src="app.js"></script>
</body>
</html>
```

```exercise
--- title
Style it
--- file
css
--- steps
1. In **style.css**, make `.quiz` a card: `max-width: 500px`, `margin: 40px auto`, padding, a white background, round corners and a shadow.
2. Make the answer buttons big: style `#answers button` with `display: block`, `width: 100%`, a margin, padding and a border. (There are no answer buttons yet. JavaScript will make them soon.)
3. Give `#next` a colour.
--- tests
test("The quiz card is centred and at most 600px wide", () => { const c = cssRule(".quiz"); check(c && c.marginLeft === "auto" && parseFloat(getComputedStyle(find(".quiz")).maxWidth) <= 600, ".quiz { max-width: 500px; margin: 40px auto; }"); });
test("The card has padding and round corners", () => { const s = getComputedStyle(find(".quiz")); check(parseFloat(s.paddingTop) > 0 && parseFloat(s.borderTopLeftRadius) > 0, "Add padding and border-radius to .quiz"); });
test("Answer buttons will be full width", () => check(cssRule("#answers button")?.width === "100%", "#answers button { display: block; width: 100%; }"));
test("The Next button has a colour", () => check(cssRule("#next")?.backgroundColor, "#next { background-color: tomato; }"));
--- hint
`#answers button` means "every button inside the element with id answers".
--- solution_css
body {
  font-family: Arial, sans-serif;
  background-color: #e8f8f2;
}

.quiz {
  max-width: 500px;
  margin: 40px auto;
  padding: 24px;
  background-color: white;
  border-radius: 16px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
}

#question {
  font-size: 20px;
  font-weight: bold;
}

#answers button {
  display: block;
  width: 100%;
  margin: 8px 0;
  padding: 12px;
  font-size: 16px;
  border: 2px solid #1d2433;
  border-radius: 8px;
  background-color: white;
  cursor: pointer;
}

#next {
  background-color: tomato;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 8px;
  font-size: 16px;
}
```

```exercise
--- title
Show a question
--- file
js
--- prompt
Now **app.js**! First the **data**: the questions. Then a function that **shows** the current question.
--- steps
1. Make a `const questions` array with **at least 3** objects. Each has `text` (the question), `answers` (an array of strings) and `correct` (the index of the right answer, starting at 0).
2. Add `let current = 0;` (which question we're on).
3. Find `#question` and `#answers` with `document.querySelector`.
4. Write `function showQuestion()`: set the question's text, empty `#answers` (`innerHTML = ""`), then loop over the answers and add a `<button>` for each one.
5. Call `showQuestion();` at the end.
--- tests
test("questions is an array with at least 3 questions", () => check(Array.isArray(questions) && questions.length >= 3, "Make const questions = [ {...}, {...}, {...} ];"));
test("Every question has text, answers and a correct number", () => check(questions.every((q) => typeof q.text === "string" && Array.isArray(q.answers) && q.answers.length >= 2 && typeof q.correct === "number" && q.correct >= 0 && q.correct < q.answers.length), "Each question needs text, answers (an array) and correct (a number like 0)"));
test("The first question is shown on the page", () => { current = 0; showQuestion(); expect(textOf("#question")).toBe(questions[0].text); });
test("There is one button for each answer", () => { current = 0; showQuestion(); expect(findAll("#answers button").map((b) => b.textContent)).toEqual(questions[0].answers); });
--- hint
Inside the loop: `const button = document.createElement("button"); button.textContent = q.answers[i]; answersEl.appendChild(button);`
--- solution_js
const questions = [
  { text: "What does HTML build?", answers: ["The structure of a page", "The colours", "A robot dog"], correct: 0 },
  { text: "Which language makes pages colourful?", answers: ["JavaScript", "CSS", "Git"], correct: 1 },
  { text: "What does Git save?", answers: ["Passwords", "Photos", "Versions of your project"], correct: 2 },
];
let current = 0;

const questionEl = document.querySelector("#question");
const answersEl = document.querySelector("#answers");

function showQuestion() {
  const q = questions[current];
  questionEl.textContent = q.text;
  answersEl.innerHTML = "";
  for (let i = 0; i < q.answers.length; i++) {
    const button = document.createElement("button");
    button.textContent = q.answers[i];
    answersEl.appendChild(button);
  }
}

showQuestion();
```

```exercise
--- title
Check the answer
--- file
js
--- prompt
Make the answer buttons work: green for right, red for wrong.
--- steps
1. In `showQuestion`, give each answer button a click listener that calls `checkAnswer(i, button)`.
2. Write `function checkAnswer(i, button)`: if `i` is the question's `correct` number, add the class `right` to the button, otherwise add `wrong`.
3. Then disable **all** the answer buttons (`b.disabled = true`), so you can only answer once.
4. In **style.css**, colour `#answers .right` green and `#answers .wrong` red. (Use `#answers .right`, not just `.right`: the `#answers button` rule is stronger than a plain class.)
--- tests
test("Clicking the right answer gives it the class right", () => { current = 0; showQuestion(); const b = findAll("#answers button")[questions[0].correct]; b.click(); check(b.classList.contains("right"), "Add the class right when i === q.correct"); });
test("Clicking a wrong answer gives it the class wrong", () => { current = 0; showQuestion(); const i = questions[0].correct === 0 ? 1 : 0; const b = findAll("#answers button")[i]; b.click(); check(b.classList.contains("wrong"), "Add the class wrong in the else part"); });
test("After answering, every answer button is disabled", () => { current = 0; showQuestion(); findAll("#answers button")[0].click(); check(findAll("#answers button").every((b) => b.disabled), "Loop over the buttons and set disabled = true"); });
test("The right answer turns a colour", () => { current = 0; showQuestion(); const b = findAll("#answers button")[questions[0].correct]; b.click(); check(getComputedStyle(b).backgroundColor !== "rgb(255, 255, 255)", "In style.css: #answers .right { background-color: #8be9a8; }"); });
--- hint
`i === q.correct` compares the number of the clicked button with the number of the right answer.
--- solution_css
body {
  font-family: Arial, sans-serif;
  background-color: #e8f8f2;
}

.quiz {
  max-width: 500px;
  margin: 40px auto;
  padding: 24px;
  background-color: white;
  border-radius: 16px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
}

#question {
  font-size: 20px;
  font-weight: bold;
}

#answers button {
  display: block;
  width: 100%;
  margin: 8px 0;
  padding: 12px;
  font-size: 16px;
  border: 2px solid #1d2433;
  border-radius: 8px;
  background-color: white;
  cursor: pointer;
}

#next {
  background-color: tomato;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 8px;
  font-size: 16px;
}

#answers .right {
  background-color: #8be9a8;
}

#answers .wrong {
  background-color: #ff9b87;
}
--- solution_js
const questions = [
  { text: "What does HTML build?", answers: ["The structure of a page", "The colours", "A robot dog"], correct: 0 },
  { text: "Which language makes pages colourful?", answers: ["JavaScript", "CSS", "Git"], correct: 1 },
  { text: "What does Git save?", answers: ["Passwords", "Photos", "Versions of your project"], correct: 2 },
];
let current = 0;

const questionEl = document.querySelector("#question");
const answersEl = document.querySelector("#answers");

function showQuestion() {
  const q = questions[current];
  questionEl.textContent = q.text;
  answersEl.innerHTML = "";
  for (let i = 0; i < q.answers.length; i++) {
    const button = document.createElement("button");
    button.textContent = q.answers[i];
    button.addEventListener("click", () => checkAnswer(i, button));
    answersEl.appendChild(button);
  }
}

function checkAnswer(i, button) {
  const q = questions[current];
  if (i === q.correct) {
    button.classList.add("right");
  } else {
    button.classList.add("wrong");
  }
  for (const b of answersEl.querySelectorAll("button")) {
    b.disabled = true;
  }
}

showQuestion();
```

```exercise
--- title
Keep score
--- file
js
--- steps
1. Add `let score = 0;` and find the `#score` element.
2. In `checkAnswer`, when the answer is right: add 1 to `score` and update the text to `Score: 1`, `Score: 2`...
--- tests
test("A right answer adds 1 to score", () => { current = 0; score = 0; showQuestion(); findAll("#answers button")[questions[0].correct].click(); expect(score).toBe(1); });
test("The page shows the new score", () => { current = 0; score = 0; showQuestion(); findAll("#answers button")[questions[0].correct].click(); expect(textOf("#score")).toBe("Score: 1"); });
test("A wrong answer does not add to the score", () => { current = 0; score = 0; showQuestion(); findAll("#answers button")[questions[0].correct === 0 ? 1 : 0].click(); expect(score).toBe(0); });
--- hint
Use `let` for score, not `const`, because it changes.
--- solution_js
const questions = [
  { text: "What does HTML build?", answers: ["The structure of a page", "The colours", "A robot dog"], correct: 0 },
  { text: "Which language makes pages colourful?", answers: ["JavaScript", "CSS", "Git"], correct: 1 },
  { text: "What does Git save?", answers: ["Passwords", "Photos", "Versions of your project"], correct: 2 },
];
let current = 0;

const questionEl = document.querySelector("#question");
const answersEl = document.querySelector("#answers");
let score = 0;
const scoreEl = document.querySelector("#score");

function showQuestion() {
  const q = questions[current];
  questionEl.textContent = q.text;
  answersEl.innerHTML = "";
  for (let i = 0; i < q.answers.length; i++) {
    const button = document.createElement("button");
    button.textContent = q.answers[i];
    button.addEventListener("click", () => checkAnswer(i, button));
    answersEl.appendChild(button);
  }
}

function checkAnswer(i, button) {
  const q = questions[current];
  if (i === q.correct) {
    button.classList.add("right");
    score = score + 1;
    scoreEl.textContent = "Score: " + score;
  } else {
    button.classList.add("wrong");
  }
  for (const b of answersEl.querySelectorAll("button")) {
    b.disabled = true;
  }
}

showQuestion();
```

```exercise
--- title
Next question
--- file
js
--- steps
1. Find the `#next` button.
2. When it is clicked, add 1 to `current` and call `showQuestion()` again.
--- tests
test("Clicking Next shows the second question", () => { current = 0; showQuestion(); find("#next").click(); expect(textOf("#question")).toBe(questions[1].text); });
test("current goes up by 1", () => { current = 0; showQuestion(); find("#next").click(); expect(current).toBe(1); });
test("The new question has its own answer buttons", () => { current = 0; showQuestion(); find("#next").click(); expect(findAll("#answers button").length).toBe(questions[1].answers.length); });
--- hint
`showQuestion()` always shows `questions[current]`, so you only need to change `current`.
--- solution_js
const questions = [
  { text: "What does HTML build?", answers: ["The structure of a page", "The colours", "A robot dog"], correct: 0 },
  { text: "Which language makes pages colourful?", answers: ["JavaScript", "CSS", "Git"], correct: 1 },
  { text: "What does Git save?", answers: ["Passwords", "Photos", "Versions of your project"], correct: 2 },
];
let current = 0;

const questionEl = document.querySelector("#question");
const answersEl = document.querySelector("#answers");
let score = 0;
const scoreEl = document.querySelector("#score");

function showQuestion() {
  const q = questions[current];
  questionEl.textContent = q.text;
  answersEl.innerHTML = "";
  for (let i = 0; i < q.answers.length; i++) {
    const button = document.createElement("button");
    button.textContent = q.answers[i];
    button.addEventListener("click", () => checkAnswer(i, button));
    answersEl.appendChild(button);
  }
}

function checkAnswer(i, button) {
  const q = questions[current];
  if (i === q.correct) {
    button.classList.add("right");
    score = score + 1;
    scoreEl.textContent = "Score: " + score;
  } else {
    button.classList.add("wrong");
  }
  for (const b of answersEl.querySelectorAll("button")) {
    b.disabled = true;
  }
}

const nextButton = document.querySelector("#next");
nextButton.addEventListener("click", () => {
  current = current + 1;
  showQuestion();
});

showQuestion();
```

```exercise
--- title
Final score screen
--- file
js
--- prompt
Right now, clicking Next after the last question breaks the quiz (try it, and look at the Console). Show the result instead, and let the player start again.
--- steps
1. Write `function showResults()`: put `You scored 2 out of 3!` (using `score` and `questions.length`) in `#question`, empty `#answers`, and change the Next button's text to `Play again`.
2. Change the Next click listener: add 1 to `current`; if `current` is now equal to `questions.length`, call `showResults()`, otherwise `showQuestion()`.
3. At the start of the listener: if the quiz is already over (`current >= questions.length`), start again: `current = 0`, `score = 0`, reset the score text, set the button back to `Next`, and show the first question.
--- tests
test("After the last question, the result is shown", () => { current = questions.length - 1; score = 2; showQuestion(); find("#next").click(); check(textOf("#question").includes("You scored 2"), "Show: You scored ... out of ...!"); });
test("The result says out of how many", () => { current = questions.length - 1; score = 1; showQuestion(); find("#next").click(); check(textOf("#question").includes("out of " + questions.length), "Use questions.length"); });
test("No answer buttons are left on the results screen", () => { current = questions.length - 1; showQuestion(); find("#next").click(); expect(findAll("#answers button").length).toBe(0); });
test("The button says Play again", () => { current = questions.length - 1; showQuestion(); find("#next").click(); expect(find("#next").textContent.trim()).toBe("Play again"); });
test("Play again starts from question 1 with score 0", () => { current = questions.length - 1; score = 2; showQuestion(); find("#next").click(); find("#next").click(); check(textOf("#question") === questions[0].text && score === 0 && textOf("#score") === "Score: 0", "Reset current, score and the score text, then showQuestion()"); });
--- hint
Check for "the quiz is over" **first**, before adding 1 to `current`.
--- solution_js
const questions = [
  { text: "What does HTML build?", answers: ["The structure of a page", "The colours", "A robot dog"], correct: 0 },
  { text: "Which language makes pages colourful?", answers: ["JavaScript", "CSS", "Git"], correct: 1 },
  { text: "What does Git save?", answers: ["Passwords", "Photos", "Versions of your project"], correct: 2 },
];
let current = 0;

const questionEl = document.querySelector("#question");
const answersEl = document.querySelector("#answers");
let score = 0;
const scoreEl = document.querySelector("#score");

function showQuestion() {
  const q = questions[current];
  questionEl.textContent = q.text;
  answersEl.innerHTML = "";
  for (let i = 0; i < q.answers.length; i++) {
    const button = document.createElement("button");
    button.textContent = q.answers[i];
    button.addEventListener("click", () => checkAnswer(i, button));
    answersEl.appendChild(button);
  }
}

function checkAnswer(i, button) {
  const q = questions[current];
  if (i === q.correct) {
    button.classList.add("right");
    score = score + 1;
    scoreEl.textContent = "Score: " + score;
  } else {
    button.classList.add("wrong");
  }
  for (const b of answersEl.querySelectorAll("button")) {
    b.disabled = true;
  }
}

function showResults() {
  questionEl.textContent = "You scored " + score + " out of " + questions.length + "!";
  answersEl.innerHTML = "";
  nextButton.textContent = "Play again";
}

const nextButton = document.querySelector("#next");
nextButton.addEventListener("click", () => {
  if (current >= questions.length) {
    // The quiz is over: start again
    current = 0;
    score = 0;
    scoreEl.textContent = "Score: 0";
    nextButton.textContent = "Next";
    showQuestion();
    return;
  }
  current = current + 1;
  if (current >= questions.length) {
    showResults();
  } else {
    showQuestion();
  }
});

showQuestion();
```
