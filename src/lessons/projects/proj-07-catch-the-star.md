---
number: 7
title: Catch the Star
tagline: Your own arcade game: move the basket, catch falling stars, beat your best score.
status: full
minutes: 100
---

Time to make a game! Stars fall from the sky. You move a basket with the arrow keys to catch them. Each catch scores a point; each miss costs a life. Lose all three and it's game over, but your best score is remembered.

## What you'll build

| Part | What it does |
| --- | --- |
| **Game area** | A night-sky box with a basket and a star |
| **Move** | ← and → move the basket, without leaving the box |
| **Falling star** | A timer moves the star down, again and again |
| **Catch** | Catch the star: +1 point |
| **Lives** | Miss it: lose a ❤️. No hearts left: game over |
| **Play again** | Start again, and keep your best score with `localStorage` |

## How it works

Same as the other projects: open the **Build** tab, work through the milestones, and your code carries on from one to the next. The dot shows which file to work in. Press **Show my page** often, and check the **Console** under your page: errors from `app.js` show up there.

> **Names to avoid:** the checker uses the names `test`, `check`, `find`, `findAll`, `page` and `files`. Don't use them for your own variables or functions.

> **Playing in the preview:** click on your page first, so it "hears" the keyboard, then press the arrow keys.

## Skills you'll use

| Skill | Where you learned it |
| --- | --- |
| `position: absolute` inside `relative` | [CSS Topic 13](#css-13-position) |
| Variables and `if` | [JavaScript Topics 2 and 6](#06-if-else) |
| `keydown` events | [JavaScript Topic 14](#14-dom-events) |
| `style.left`, `style.top` | [JavaScript Topic 15](#15-dom-magic) |
| `setInterval` and `clearInterval` | [JavaScript Topic 16](#16-timers) |
| `localStorage` | [JavaScript Topic 17](#17-local-storage-json) |
| Game loops | [JavaScript Topic 20](#20-clicker-game) |

## How a game works

Almost every game has the same three parts:

1. **State**: variables that describe the game right now (`basketX`, `starY`, `score`, `lives`).
2. **A game loop**: a function (`tick`) that runs many times a second and updates the state.
3. **Drawing**: putting the state on screen (`style.left`, `style.top`, `textContent`).

The game area is 400 × 400 pixels. Positions are counted from the top-left corner: `left` goes right, `top` goes down.

## Make it your own

- Make the star fall faster as the score grows.
- Add a second falling thing to avoid, like a 💣.
- Use your own emoji: a 🐱 catching 🐟?

```files
--- html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Catch the Star</title>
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
Game area
--- file
html
--- steps
1. In **index.html**, add an `<h1>`, then a score line: `<p id="hud">Score: <span id="score">0</span> · Lives: <span id="lives">❤️❤️❤️</span></p>`.
2. Add `<div id="game">` with `<div id="basket">🧺</div>` and `<div id="star">⭐</div>` inside, then `<button id="start">Start</button>`.
3. In **style.css**, make `#game` 400px wide and 400px high, `position: relative`, `overflow: hidden`, with a dark background.
4. Make `#basket` and `#star` `position: absolute`. Put the basket at `bottom: 10px; left: 180px;` and the star at `top: 0; left: 180px;`.
--- tests
test("The page has a score and lives", () => check(find("#hud #score") && find("#hud #lives"), "Add <span id=\"score\"> and <span id=\"lives\"> inside <p id=\"hud\">"));
test("The game area has a basket and a star", () => check(find("#game #basket") && find("#game #star"), "Put #basket and #star inside <div id=\"game\">"));
test("The game area is 400px by 400px", () => { const s = getComputedStyle(find("#game")); check(s.width === "400px" && s.height === "400px", "#game { width: 400px; height: 400px; }"); });
test("The game area is relative and hides what falls outside", () => { const s = getComputedStyle(find("#game")); check(s.position === "relative" && s.overflow === "hidden", "#game { position: relative; overflow: hidden; }"); });
test("The basket and the star are absolute", () => check(getComputedStyle(find("#basket")).position === "absolute" && getComputedStyle(find("#star")).position === "absolute", "#basket, #star { position: absolute; }"));
test("There is a Start button", () => check(find("button#start"), "Add <button id=\"start\">Start</button>"));
--- hint
`absolute` things are placed inside the nearest `relative` parent: that's why `#game` is `relative`.
--- solution_html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Catch the Star</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Catch the Star</h1>
  <p id="hud">Score: <span id="score">0</span> · Lives: <span id="lives">❤️❤️❤️</span></p>
  <div id="game">
    <div id="basket">🧺</div>
    <div id="star">⭐</div>
  </div>
  <button id="start">Start</button>

  <script src="app.js"></script>
</body>
</html>
--- solution_css
body {
  font-family: Arial, sans-serif;
  text-align: center;
  background-color: #1d2433;
  color: white;
}

#game {
  position: relative;
  width: 400px;
  height: 400px;
  margin: 0 auto 16px;
  background-color: #0b1a3a;
  border-radius: 12px;
  overflow: hidden;
}

#basket, #star {
  position: absolute;
  font-size: 40px;
}

#basket {
  bottom: 10px;
  left: 180px;
}

#star {
  top: 0;
  left: 180px;
}

#start {
  font-size: 18px;
  padding: 8px 24px;
  border-radius: 8px;
}
```

```exercise
--- title
Move the basket
--- file
js
--- steps
1. In **app.js**, find the basket and make `let basketX = 180;`.
2. Write `function moveBasket(dx)`: add `dx` to `basketX`, keep it between `0` and `360` (so the basket stays in the box), then set `basket.style.left` to `basketX + "px"`.
3. Listen for `keydown` on `document`: `ArrowLeft` moves by `-20`, `ArrowRight` by `20`.
4. Click on your page, then try the arrow keys.
--- tests
test("The right arrow moves the basket 20px right", () => { basketX = 180; moveBasket(0); document.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight" })); check(basketX === 200 && find("#basket").style.left === "200px", "ArrowRight: moveBasket(20), and set style.left"); });
test("The left arrow moves the basket 20px left", () => { basketX = 180; moveBasket(0); document.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowLeft" })); document.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowLeft" })); expect(basketX).toBe(140); });
test("The basket can't leave the box on the left", () => { basketX = 10; moveBasket(-1000); expect(basketX).toBe(0); });
test("The basket can't leave the box on the right", () => { basketX = 10; moveBasket(1000); expect(basketX).toBe(360); });
--- hint
Two `if`s keep it inside: `if (basketX < 0) basketX = 0;` and `if (basketX > 360) basketX = 360;`
--- solution_js
const basket = document.querySelector("#basket");
let basketX = 180;

function moveBasket(dx) {
  basketX = basketX + dx;
  if (basketX < 0) basketX = 0;
  if (basketX > 360) basketX = 360;
  basket.style.left = basketX + "px";
}

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") moveBasket(-20);
  if (event.key === "ArrowRight") moveBasket(20);
});
```

```exercise
--- title
The falling star
--- file
js
--- steps
1. Find the star. Make `let starX = 180;`, `let starY = 0;` and `let timer = null;`.
2. Write `resetStar()`: put the star back at the top (`starY = 0`) at a random `starX` between 0 and 360 (`Math.floor(Math.random() * 360)`), and update `style.left` and `style.top`.
3. Write `tick()`: add 5 to `starY` and update `style.top`. If the star has fallen past `380`, call `resetStar()`.
4. When **Start** is clicked: `clearInterval(timer)`, `resetStar()`, then `timer = setInterval(tick, 30)`.
--- tests
test("resetStar puts the star at the top, somewhere random", () => { starY = 200; resetStar(); check(starY === 0 && starX >= 0 && starX <= 360 && find("#star").style.left === starX + "px", "resetStar: starY = 0, a random starX, then set style.left and style.top"); });
test("tick moves the star down 5px", () => { starY = 100; tick(); check(starY === 105 && find("#star").style.top === "105px", "tick: starY = starY + 5; then set style.top"); });
test("After falling past 380, the star starts again at the top", () => { starY = 390; tick(); expect(starY).toBe(0); });
test("Start makes a timer", () => { find("#start").click(); check(timer !== null, "timer = setInterval(tick, 30);"); clearInterval(timer); });
--- hint
`setInterval(tick, 30)` runs `tick` every 30 milliseconds: that's the game loop.
--- solution_js
const basket = document.querySelector("#basket");
let basketX = 180;

function moveBasket(dx) {
  basketX = basketX + dx;
  if (basketX < 0) basketX = 0;
  if (basketX > 360) basketX = 360;
  basket.style.left = basketX + "px";
}

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") moveBasket(-20);
  if (event.key === "ArrowRight") moveBasket(20);
});

const star = document.querySelector("#star");
let starX = 180;
let starY = 0;
let timer = null;

function resetStar() {
  starY = 0;
  starX = Math.floor(Math.random() * 360);
  star.style.left = starX + "px";
  star.style.top = starY + "px";
}

function tick() {
  starY = starY + 5;
  star.style.top = starY + "px";
  if (starY > 380) {
    resetStar();
  }
}

document.querySelector("#start").addEventListener("click", () => {
  clearInterval(timer);
  resetStar();
  timer = setInterval(tick, 30);
});
```

```exercise
--- title
Catch it!
--- file
js
--- steps
1. Add `let score = 0;` and find `#score`.
2. In `tick()`, after moving the star: if the star is low enough (`starY >= 340`) **and** close to the basket (`Math.abs(starX - basketX) < 40`), add 1 to `score`, update `#score` and call `resetStar()`.
3. Otherwise, if it fell past `380`, call `resetStar()` as before (use `else if`).
--- tests
test("Catching the star adds 1 point", () => { score = 0; basketX = 100; moveBasket(0); starX = 110; starY = 340; tick(); expect(score).toBe(1); });
test("The score is shown on the page", () => { score = 4; basketX = 100; moveBasket(0); starX = 90; starY = 340; tick(); expect(textOf("#score")).toBe("5"); });
test("After a catch, the star starts again at the top", () => { score = 0; basketX = 100; moveBasket(0); starX = 110; starY = 340; tick(); expect(starY).toBe(0); });
test("Missing the star scores nothing", () => { score = 0; basketX = 0; moveBasket(0); starX = 300; starY = 390; tick(); expect(score).toBe(0); });
--- hint
`Math.abs(starX - basketX)` is the distance between them, left or right.
--- solution_js
const basket = document.querySelector("#basket");
let basketX = 180;

function moveBasket(dx) {
  basketX = basketX + dx;
  if (basketX < 0) basketX = 0;
  if (basketX > 360) basketX = 360;
  basket.style.left = basketX + "px";
}

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") moveBasket(-20);
  if (event.key === "ArrowRight") moveBasket(20);
});

const star = document.querySelector("#star");
let starX = 180;
let starY = 0;
let timer = null;

function resetStar() {
  starY = 0;
  starX = Math.floor(Math.random() * 360);
  star.style.left = starX + "px";
  star.style.top = starY + "px";
}

let score = 0;
const scoreEl = document.querySelector("#score");

function tick() {
  starY = starY + 5;
  star.style.top = starY + "px";
  if (starY >= 340 && Math.abs(starX - basketX) < 40) {
    score = score + 1;
    scoreEl.textContent = score;
    resetStar();
  } else if (starY > 380) {
    resetStar();
  }
}

document.querySelector("#start").addEventListener("click", () => {
  clearInterval(timer);
  resetStar();
  timer = setInterval(tick, 30);
});
```

```exercise
--- title
Lives and game over
--- file
js
--- steps
1. In **index.html**, add `<p id="message"></p>` under the Start button.
2. Add `let lives = 3;` and find `#lives` and `#message`.
3. In `tick()`, when the star is missed: take 1 from `lives`, show the hearts with `"❤️".repeat(lives)`, and reset the star.
4. If `lives` reaches `0`, call `gameOver()`: stop the timer with `clearInterval(timer)` and show `Game over! Your score: ...` in `#message`.
--- tests
test("Missing a star takes away a life", () => { lives = 3; basketX = 0; moveBasket(0); starX = 300; starY = 390; tick(); expect(lives).toBe(2); });
test("The hearts show the lives left", () => { lives = 3; basketX = 0; moveBasket(0); starX = 300; starY = 390; tick(); expect(textOf("#lives")).toBe("❤️❤️"); });
test("Losing the last life shows Game over", () => { lives = 1; score = 3; basketX = 0; moveBasket(0); starX = 300; starY = 390; tick(); check(lives === 0 && /game over/i.test(textOf("#message")), "When lives === 0, call gameOver() and show a message"); });
test("Game over shows the score", () => { lives = 1; score = 3; basketX = 0; moveBasket(0); starX = 300; starY = 390; tick(); check(textOf("#message").includes("3"), "Add the score to the message"); });
--- hint
`"❤️".repeat(2)` gives `❤️❤️`.
--- solution_html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Catch the Star</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Catch the Star</h1>
  <p id="hud">Score: <span id="score">0</span> · Lives: <span id="lives">❤️❤️❤️</span></p>
  <div id="game">
    <div id="basket">🧺</div>
    <div id="star">⭐</div>
  </div>
  <button id="start">Start</button>
  <p id="message"></p>

  <script src="app.js"></script>
</body>
</html>
--- solution_js
const basket = document.querySelector("#basket");
let basketX = 180;

function moveBasket(dx) {
  basketX = basketX + dx;
  if (basketX < 0) basketX = 0;
  if (basketX > 360) basketX = 360;
  basket.style.left = basketX + "px";
}

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") moveBasket(-20);
  if (event.key === "ArrowRight") moveBasket(20);
});

const star = document.querySelector("#star");
let starX = 180;
let starY = 0;
let timer = null;

function resetStar() {
  starY = 0;
  starX = Math.floor(Math.random() * 360);
  star.style.left = starX + "px";
  star.style.top = starY + "px";
}

let score = 0;
const scoreEl = document.querySelector("#score");
let lives = 3;
const livesEl = document.querySelector("#lives");
const message = document.querySelector("#message");

function tick() {
  starY = starY + 5;
  star.style.top = starY + "px";
  if (starY >= 340 && Math.abs(starX - basketX) < 40) {
    score = score + 1;
    scoreEl.textContent = score;
    resetStar();
  } else if (starY > 380) {
    lives = lives - 1;
    livesEl.textContent = "❤️".repeat(lives);
    resetStar();
    if (lives === 0) {
      gameOver();
    }
  }
}

function gameOver() {
  clearInterval(timer);
  message.textContent = "Game over! Your score: " + score;
}

document.querySelector("#start").addEventListener("click", () => {
  clearInterval(timer);
  resetStar();
  timer = setInterval(tick, 30);
});
```

```exercise
--- title
Play again and best score
--- file
js
--- steps
1. In **index.html**, add ` · Best: <span id="best">0</span>` to the score line.
2. Load the best score when the game starts: `let best = Number(localStorage.getItem("best")) || 0;` and show it in `#best`.
3. In `gameOver()`: if `score` is bigger than `best`, save it (`localStorage.setItem("best", best)`) and show it.
4. Make **Start** a real "play again": set `score` back to 0 and `lives` to 3, update the score and hearts, clear the message, then start the timer as before.
--- tests
test("A new best score is saved at game over", () => { best = 0; score = 7; lives = 1; basketX = 0; moveBasket(0); starX = 300; starY = 390; tick(); check(best === 7 && localStorage.getItem("best") === "7", "In gameOver: if (score > best) save it with localStorage.setItem"); });
test("The best score is shown", () => { best = 0; score = 5; lives = 1; basketX = 0; moveBasket(0); starX = 300; starY = 390; tick(); expect(textOf("#best")).toBe("5"); });
test("A lower score doesn't replace the best", () => { best = 9; score = 2; lives = 1; basketX = 0; moveBasket(0); starX = 300; starY = 390; tick(); expect(best).toBe(9); });
test("Start resets the score, the lives and the message", () => { score = 6; lives = 0; find("#message").textContent = "Game over!"; find("#start").click(); clearInterval(timer); check(score === 0 && lives === 3 && textOf("#score") === "0" && textOf("#lives") === "❤️❤️❤️" && textOf("#message") === "", "In the Start listener: score = 0, lives = 3, update the page, clear the message"); });
--- hint
`localStorage` gives back text, so `Number(...)` turns it into a number. `|| 0` covers the first game, when nothing is saved.
--- solution_html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Catch the Star</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Catch the Star</h1>
  <p id="hud">Score: <span id="score">0</span> · Lives: <span id="lives">❤️❤️❤️</span> · Best: <span id="best">0</span></p>
  <div id="game">
    <div id="basket">🧺</div>
    <div id="star">⭐</div>
  </div>
  <button id="start">Start</button>
  <p id="message"></p>

  <script src="app.js"></script>
</body>
</html>
--- solution_js
const basket = document.querySelector("#basket");
let basketX = 180;

function moveBasket(dx) {
  basketX = basketX + dx;
  if (basketX < 0) basketX = 0;
  if (basketX > 360) basketX = 360;
  basket.style.left = basketX + "px";
}

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") moveBasket(-20);
  if (event.key === "ArrowRight") moveBasket(20);
});

const star = document.querySelector("#star");
let starX = 180;
let starY = 0;
let timer = null;

function resetStar() {
  starY = 0;
  starX = Math.floor(Math.random() * 360);
  star.style.left = starX + "px";
  star.style.top = starY + "px";
}

let score = 0;
const scoreEl = document.querySelector("#score");
let lives = 3;
const livesEl = document.querySelector("#lives");
const message = document.querySelector("#message");
let best = Number(localStorage.getItem("best")) || 0;
const bestEl = document.querySelector("#best");
bestEl.textContent = best;

function tick() {
  starY = starY + 5;
  star.style.top = starY + "px";
  if (starY >= 340 && Math.abs(starX - basketX) < 40) {
    score = score + 1;
    scoreEl.textContent = score;
    resetStar();
  } else if (starY > 380) {
    lives = lives - 1;
    livesEl.textContent = "❤️".repeat(lives);
    resetStar();
    if (lives === 0) {
      gameOver();
    }
  }
}

function gameOver() {
  clearInterval(timer);
  message.textContent = "Game over! Your score: " + score;
  if (score > best) {
    best = score;
    localStorage.setItem("best", best);
    bestEl.textContent = best;
  }
}

document.querySelector("#start").addEventListener("click", () => {
  clearInterval(timer);
  score = 0;
  lives = 3;
  scoreEl.textContent = score;
  livesEl.textContent = "❤️❤️❤️";
  message.textContent = "";
  resetStar();
  timer = setInterval(tick, 30);
});
```
