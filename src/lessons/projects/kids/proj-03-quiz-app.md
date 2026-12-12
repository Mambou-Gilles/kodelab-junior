---
number: 3
title: Quiz App
tagline: Ask, answer, score!
status: full
minutes: 40
---

Build a quiz app with JavaScript! ❓✅

## What you'll build

| Part | Does |
| --- | --- |
| Card | Question, answers, score, Next button |
| Check | Green = right, red = wrong |
| Score | +1 for every right answer |
| Results | "You scored 2 out of 3!" |

## How it works

Like before: open **Build**, one milestone at a time. Press **Show my page** a lot! Red messages in the **Console** tell you what went wrong.

## Need a reminder?

| Skill | Lesson |
| --- | --- |
| Arrays | [JavaScript Topic 9](#09-arrays) |
| Functions | [JavaScript Topic 8](#08-functions) |
| Clicks | [JavaScript Topic 14](#14-dom-events) |

## Make it your own

Write questions about your favourite game, animal or sport!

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
1. In **index.html**, inside `<body>`, type `<main class="quiz">`
2. Then `<h1>Quiz App</h1>`
3. Then `<p id="question">Question goes here</p>`
4. Then `<div id="answers"></div>`
5. Then `<p id="score">Score: 0</p>`
6. Then `<button id="next">Next</button>` and `</main>`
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
1. In **style.css**: `.quiz { max-width: 500px; margin: 40px auto; padding: 24px; background-color: white; border-radius: 16px; }`
2. Then: `#answers button { display: block; width: 100%; margin: 8px 0; padding: 12px; border-radius: 8px; }`
3. Then: `#next { background-color: tomato; color: white; }`
4. Bonus: give `body` a `background-color`.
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
Type this in **app.js** (you can change the questions!):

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
--- steps
1. Click **app.js**.
2. Type the code above.
3. Press **Show my page**: you should see the first question and 3 answer buttons!
--- tests
test("questions is an array with at least 3 questions", () => check(Array.isArray(questions) && questions.length >= 3, "Make const questions = [ {...}, {...}, {...} ];"));
test("Every question has text, answers and a correct number", () => check(questions.every((q) => typeof q.text === "string" && Array.isArray(q.answers) && q.answers.length >= 2 && typeof q.correct === "number" && q.correct >= 0 && q.correct < q.answers.length), "Each question needs text, answers (an array) and correct (a number like 0)"));
test("The first question is shown on the page", () => { current = 0; showQuestion(); expect(textOf("#question")).toBe(questions[0].text); });
test("There is one button for each answer", () => { current = 0; showQuestion(); expect(findAll("#answers button").map((b) => b.textContent)).toEqual(questions[0].answers); });
--- hint
Check the spelling of `showQuestion` (capital Q) and the commas between the questions.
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
1) In `showQuestion`, under `button.textContent = ...`, add this line:

    button.addEventListener("click", () => checkAnswer(i, button));

2) Under the `showQuestion` function, add:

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

3) In **style.css**, add:

    #answers .right { background-color: #8be9a8; }
    #answers .wrong { background-color: #ff9b87; }
--- steps
1. Do the 3 parts above.
2. Press **Show my page** and click an answer!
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
--- prompt
1) At the top of **app.js** (under the questions), add:

    let score = 0;
    const scoreEl = document.querySelector("#score");

2) In `checkAnswer`, inside the `if` part (after `button.classList.add("right");`), add:

    score = score + 1;
    scoreEl.textContent = "Score: " + score;
--- steps
1. Do the 2 parts above.
2. Answer a question right: the score goes up!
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
--- prompt
At the end of **app.js** (above `showQuestion();`), add:

    const nextButton = document.querySelector("#next");
    nextButton.addEventListener("click", () => {
      current = current + 1;
      showQuestion();
    });
--- steps
1. Type the code above.
2. Press **Show my page**, answer, then click **Next**.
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
Replace your Next code (from `const nextButton` to the end of the click listener) with this:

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
--- steps
1. Replace the code as shown.
2. Play the whole quiz, then click **Play again**!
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
