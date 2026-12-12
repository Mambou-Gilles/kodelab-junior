---
number: 7
title: Catch the Star
tagline: Build your own game!
status: full
minutes: 45
---

Make your own game! Catch the falling stars with your basket. ⭐🧺

## What you'll build

| Part | Does |
| --- | --- |
| Game area | Night sky, basket, star |
| Move | ← → move the basket |
| Falling star | The star drops down |
| Catch | +1 point |
| Lives | Miss = lose a ❤️ |
| Play again | Start again, keep your best score |

## How it works

Like before: open **Build**, one milestone at a time. Press **Show my page** a lot! Red messages in the **Console** tell you what went wrong.

To play in the preview: **click on your page first**, then use the arrow keys.

## Need a reminder?

| Skill | Lesson |
| --- | --- |
| Keys | [JavaScript Topic 14](#14-dom-events) |
| Timers | [JavaScript Topic 16](#16-timers) |
| Saving | [JavaScript Topic 17](#17-local-storage-json) |

## Make it your own

Make the star fall faster when your score gets higher!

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
1. In **index.html**: `<h1>Catch the Star</h1>`
2. `<p id="hud">Score: <span id="score">0</span> · Lives: <span id="lives">❤️❤️❤️</span></p>`
3. `<div id="game">`, `<div id="basket">🧺</div>`, `<div id="star">⭐</div>`, `</div>`
4. `<button id="start">Start</button>`
5. In **style.css**: `#game { position: relative; width: 400px; height: 400px; margin: 0 auto; background-color: #0b1a3a; overflow: hidden; }`
6. `#basket, #star { position: absolute; font-size: 40px; }`
7. `#basket { bottom: 10px; left: 180px; }` and `#star { top: 0; left: 180px; }`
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
--- prompt
Type this in **app.js**:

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
--- steps
1. Click **app.js** and type the code above.
2. Press **Show my page**, click the page, then press ← and →!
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
--- prompt
At the end of **app.js**, add:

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
--- steps
1. Type the code above.
2. Press **Show my page**, then **Start**: the star falls!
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
--- prompt
1) Above `function tick`, add:

    let score = 0;
    const scoreEl = document.querySelector("#score");

2) Replace the `tick` function with:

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
--- steps
1. Do the 2 parts above.
2. Play! Each star you catch scores a point.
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
--- prompt
1) In **index.html**, under the Start button, add `<p id="message"></p>`

2) Above `function tick`, add:

    let lives = 3;
    const livesEl = document.querySelector("#lives");
    const message = document.querySelector("#message");

3) Replace `tick` with this, and add `gameOver` under it:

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
--- steps
1. Do the 3 parts above.
2. Play and miss three stars on purpose!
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
--- prompt
1) In **index.html**, in the score line, add ` · Best: <span id="best">0</span>` before `</p>`

2) Under the lives code, add:

    let best = Number(localStorage.getItem("best")) || 0;
    const bestEl = document.querySelector("#best");
    bestEl.textContent = best;

3) Replace `gameOver` with:

    function gameOver() {
      clearInterval(timer);
      message.textContent = "Game over! Your score: " + score;
      if (score > best) {
        best = score;
        localStorage.setItem("best", best);
        bestEl.textContent = best;
      }
    }

4) Replace the Start button code with:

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
--- steps
1. Do the 4 parts above.
2. Play twice: your best score stays!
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
