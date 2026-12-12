---
number: 20
title: Mini Project: Clicker Game
tagline: Build a real interactive game using everything you've learned.
status: starter
---

## The big idea

This project puts it all together: HTML for the button and score, a variable to count clicks, an event listener to react, and `localStorage` to remember the score.

Press **Run example**, click the button a few times, then run it again. Your score is still there.

## The card's example

```page
--- html
<button id="btn">Click Me!</button>
<p>Score: <strong id="score">0</strong></p>
--- js
let score = Number(localStorage.getItem("score")) || 0;
const btn = document.querySelector("#btn");
const display = document.querySelector("#score");
display.innerText = score;

btn.addEventListener("click", () => {
  score++;
  display.innerText = score;
  localStorage.setItem("score", score);
});
```

Press **Run example** to see what it prints. Now it's your turn: type it yourself below.

```try
--- title
Type it yourself
--- steps
1. Read the example above line by line.
2. Type the same code into the editor below. Try not to copy and paste: typing it yourself is what makes it stick.
3. Press **Run** to load your page and try it, then **Check**.
--- starter
// Type the example here

--- tests
test("Clicking the button adds 1 to the score on the page", () => { const before = Number(document.querySelector("#score").innerText); document.querySelector("#btn").click(); expect(Number(document.querySelector("#score").innerText)).toBe(before + 1); });
test("The score is saved in localStorage", () => expect(localStorage.getItem("score")).toBe(document.querySelector("#score").innerText));
--- hint
Compare your code with the example one line at a time. Check the spelling, capital letters, quotes, brackets and semicolons.
--- solution
let score = Number(localStorage.getItem("score")) || 0;
const btn = document.querySelector("#btn");
const display = document.querySelector("#score");
display.innerText = score;

btn.addEventListener("click", () => {
  score++;
  display.innerText = score;
  localStorage.setItem("score", score);
});
--- html
<button id="btn">Click Me!</button>
<p>Score: <strong id="score">0</strong></p>
```

## Coming in the full lesson

- Building the game step by step, one feature at a time
- Upgrades: spend points to earn more per click
- An auto-clicker with setInterval
- A reset button and a high score
- Sharing your finished game

[Open the playground](#playground)
