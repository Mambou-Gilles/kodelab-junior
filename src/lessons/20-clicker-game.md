---
number: 20
title: "Mini Project: Clicker Game"
tagline: Build a real game that remembers your score.
status: full
minutes: 60
---

The card shows a big shiny button, a score, and a save chest. Time to build a **real game**! A clicker game is simple to start (click, score goes up) but easy to grow: upgrades, auto-clickers, high scores. It uses almost everything you've learned: variables, functions, if / else, the DOM, events, timers and localStorage.

We'll build it **one feature at a time**, testing as we go. That's how real developers work: get something small working, then add to it.

## The plan

Before writing code, plan. Here's what the finished game will do:

| Feature | Uses |
| --- | --- |
| Click the button: score goes up | events, variables (Topics 2, 14) |
| Show the score on the page | DOM (Topic 14) |
| Remember the score after a refresh | localStorage (Topic 17) |
| Buy an upgrade: more points per click | if / else, functions (Topics 6, 8) |
| An auto-clicker that scores every second | setInterval (Topic 16) |
| Reset button and a best score | localStorage, functions |

```quiz
--- kind
choice
--- question
Why plan a game in small steps?
--- right
So you can test each step before adding the next
--- wrong
Because big games can't be made
Planning makes the code run faster
```

```quiz
--- kind
choice
--- question
What should step 1 of a clicker game be?
--- right
A simple page with a button and a score
--- wrong
A full shop of upgrades
Saving to the internet
```

## Step 1: the page

Every game needs a screen. The HTML gives us a button to click and a place for the score. The `id`s let JavaScript find them:

```page
--- html
<h1>🍪 Cookie Clicker</h1>
<button id="btn">Click Me!</button>
<p>Score: <strong id="score">0</strong></p>
--- js
console.log("The page is ready!");
```

```quiz
--- kind
choice
--- question
Which element should show the score so JavaScript can update it?
--- right
An element with an id, like `<p id="score">0</p>`
--- wrong
A comment in the HTML
The page's `<title>` only
```

```quiz
--- kind
choice
--- question
Which is the right tag for the thing players click?
--- right
`<button>`
--- wrong
`<div>`
`<span>`
```

## Step 2: click to score

Keep the score in a variable. When the button is clicked, add 1 and show the new score:

```page
--- html
<button id="btn">Click Me!</button>
<p>Score: <strong id="score">0</strong></p>
--- js
let score = 0;
const btn = document.querySelector("#btn");
const display = document.querySelector("#score");

btn.addEventListener("click", () => {
  score++;
  display.innerText = score;
});
```

```try
--- title
Your own clicker
--- steps
1. Make `let stars = 0;`.
2. When `#starBtn` is clicked, add 1 to `stars` and show it in `#stars`.
--- starter

--- tests
test("Clicking 3 times shows 3", () => { const b = document.querySelector("#starBtn"); b.click(); b.click(); b.click(); expect(document.querySelector("#stars").innerText).toBe("3"); });
--- hint
Same shape as Step 2, with different names.
--- solution
let stars = 0;
const starBtn = document.querySelector("#starBtn");
const display = document.querySelector("#stars");

starBtn.addEventListener("click", () => {
  stars++;
  display.innerText = stars;
});
--- html
<button id="starBtn">⭐ Catch a star</button>
<p>Stars: <strong id="stars">0</strong></p>
```

```quiz
--- kind
choice
--- question
What should the click listener do?
--- right
Add 1 to the score variable and show the new score
--- wrong
Make a new button
Reload the page
```

## Step 3: save the score

Right now, a refresh wipes the score. Save it to localStorage after every click, and load it when the game starts. This is the card's example. Click a few times, then press **Run example** again: the score is still there!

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

`Number(null)` is `0`, and `|| 0` is a backup in case the saved text isn't a number at all. Either way, a new player starts from 0.

```quiz
--- kind
choice
--- question
Where does the game keep the score between visits?
--- right
`localStorage`
--- wrong
In a `const`
In the CSS
```

```quiz
--- kind
choice
--- question
When the game starts, what should it do first?
--- right
Load the saved score, or start at 0 if there is none
--- wrong
Delete the saved score
Click the button by itself
```

## Step 4: tidy up with a function

The score is shown in two places now: at the start and after each click. When the same lines appear twice, make a **function** (Topic 8). Then any change only needs making once:

```
function update() {
  display.innerText = score;
  localStorage.setItem("score", score);
}
```

Now the click handler is just `score++; update();`. As the game grows, `update()` will show more things.

```quiz
--- kind
choice
--- question
Why put "show the score" in its own function?
--- right
Several places need it, so you write it once and call it
--- wrong
Functions make numbers bigger
It stops the score from saving
```

```quiz
--- kind
choice
--- question
What is a good name for that function?
--- right
`showScore`
--- wrong
`x`
`function1`
```

## Step 5: an upgrade

Games are fun when you can **spend** points. Add an upgrade: pay 10 points to earn 1 more point per click. We need a new variable, `perClick`:

```page
--- html
<button id="btn">Click Me!</button>
<p>Score: <strong id="score">0</strong> · Per click: <strong id="per">1</strong></p>
<button id="upgrade">Upgrade (costs 10)</button>
<p id="msg"></p>
--- js
let score = 0;
let perClick = 1;
const display = document.querySelector("#score");
const per = document.querySelector("#per");
const msg = document.querySelector("#msg");

function update() {
  display.innerText = score;
  per.innerText = perClick;
}

document.querySelector("#btn").addEventListener("click", () => {
  score += perClick;
  update();
});

document.querySelector("#upgrade").addEventListener("click", () => {
  if (score >= 10) {
    score -= 10;
    perClick++;
    msg.innerText = "Upgraded! 💪";
  } else {
    msg.innerText = "You need 10 points.";
  }
  update();
});
```

```try
--- title
Double power
--- steps
1. `#btn` adds `perClick` to `score` (start: `score` 0, `perClick` 1). Show the score in `#score`.
2. `#upgrade` costs `5`: if `score` is at least 5, take 5 away and **double** `perClick` (`perClick *= 2`).
3. If there aren't enough points, change nothing.
--- starter
let score = 0;
let perClick = 1;

--- tests
test("Upgrading with too few points does nothing", () => { const before = document.querySelector("#score").innerText; document.querySelector("#upgrade").click(); expect(document.querySelector("#score").innerText).toBe(before); });
test("5 clicks, upgrade, then 1 click gives 2", () => { const b = document.querySelector("#btn"); for (let i = 0; i < 5; i++) b.click(); document.querySelector("#upgrade").click(); b.click(); expect(document.querySelector("#score").innerText).toBe("2"); });
--- hint
In the upgrade handler: `if (score >= 5) { score -= 5; perClick *= 2; }`, then show the score.
--- solution
let score = 0;
let perClick = 1;
const display = document.querySelector("#score");

document.querySelector("#btn").addEventListener("click", () => {
  score += perClick;
  display.innerText = score;
});

document.querySelector("#upgrade").addEventListener("click", () => {
  if (score >= 5) {
    score -= 5;
    perClick *= 2;
  }
  display.innerText = score;
});
--- html
<button id="btn">Click!</button>
<p>Score: <strong id="score">0</strong></p>
<button id="upgrade">Double power (costs 5)</button>
```

```quiz
--- kind
output
--- question
Each click is worth `perClick` points. What is the score after 3 clicks?
--- code
let score = 0;
let perClick = 2;
for (let i = 0; i < 3; i++) {
  score += perClick;
}
console.log(score);
--- right
`6`
--- wrong
`3`
`5`
```

## Step 6: an auto-clicker

An auto-clicker adds points by itself, using `setInterval` (Topic 16). Buy it once, and it scores every second:

```page
--- html
<button id="btn">Click Me!</button>
<p>Score: <strong id="score">0</strong></p>
<button id="auto">Buy auto-clicker (costs 15)</button>
--- js
let score = 0;
let hasAuto = false;
const display = document.querySelector("#score");
const autoBtn = document.querySelector("#auto");

function update() {
  display.innerText = score;
}

document.querySelector("#btn").addEventListener("click", () => {
  score++;
  update();
});

autoBtn.addEventListener("click", () => {
  if (score >= 15 && !hasAuto) {
    score -= 15;
    hasAuto = true;
    autoBtn.disabled = true;
    autoBtn.innerText = "Auto-clicker running 🤖";
    setInterval(() => {
      score++;
      update();
    }, 1000);
  }
  update();
});
```

`hasAuto` stops the player buying it twice, which would start two intervals. `autoBtn.disabled = true` greys the button out.

```quiz
--- kind
choice
--- question
What makes points come in by themselves every second?
--- right
`setInterval`
--- wrong
`setTimeout` with no time
A `for` loop that never ends
```

```quiz
--- kind
choice
--- question
Why must the auto-clicker also call the "show score" function?
--- right
So the page shows the new score
--- wrong
Otherwise the timer stops
It saves memory
```

## Step 7: reset and best score

Players like to start again and beat their best. Keep a `best` score in localStorage too:

```page
--- html
<button id="btn">Click Me!</button>
<p>Score: <strong id="score">0</strong> · Best: <strong id="best">0</strong></p>
<button id="reset">Start again</button>
--- js
let score = Number(localStorage.getItem("demoScore")) || 0;
let best = Number(localStorage.getItem("demoBest")) || 0;
const display = document.querySelector("#score");
const bestDisplay = document.querySelector("#best");

function update() {
  if (score > best) {
    best = score;
  }
  display.innerText = score;
  bestDisplay.innerText = best;
  localStorage.setItem("demoScore", score);
  localStorage.setItem("demoBest", best);
}

document.querySelector("#btn").addEventListener("click", () => {
  score++;
  update();
});

document.querySelector("#reset").addEventListener("click", () => {
  score = 0;
  update();
});

update();
```

```quiz
--- kind
choice
--- question
When should the best score be updated?
--- right
When the current score is bigger than the best
--- wrong
On every click, whatever the score
Only when the page loads
```

```quiz
--- kind
choice
--- question
What should a Reset button do?
--- right
Set the score back to 0, save it and show it
--- wrong
Delete the whole page
Set the best score to 0 only
```

## Sharing your game

When your game is ready, build it in the **Playground**, and copy your code into a file on your computer: an `index.html` with your HTML, and your JavaScript inside a `<script>` tag at the end of the `<body>`. Open the file in a browser and it works! To put it online for friends, ask a parent or teacher to help you use a free service like GitHub Pages.

```quiz
--- kind
choice
--- question
What is a free way to put your game online?
--- right
GitHub Pages
--- wrong
Emailing the HTML file to everyone
Printing the code
```

## Ideas to make it yours

- Change the theme: cookies, coins, stars, slime…
- Make upgrades cost more each time you buy one (`cost = cost * 2`).
- Add a goal: "Reach 100 points to win!"
- Add sound with an `<audio>` element (HTML Topic 13).
- Show a message every 50 points, using `%` (Topic 4).

```quiz
--- kind
choice
--- question
Which is a good next feature for your clicker?
--- right
A second upgrade that costs more and gives more
--- wrong
Making the button invisible
Removing the score
```

```quiz
--- kind
choice
--- question
Before adding a big new feature, what is a good idea?
--- right
Save a working version (for example, commit it with Git)
--- wrong
Delete the old code first
Turn off the browser
```

## Common mistakes

**1. Score is a string.** `localStorage` gives back text: `"5" + 1` is `"51"`. Use `Number(...)`.

**2. Forgetting to update the screen.** Changing `score` doesn't change the page. Call `update()`.

**3. Buying with too few points.** Always check `if (score >= cost)` before taking points away.

**4. Starting two intervals.** Use a flag like `hasAuto`, or disable the button.

**5. Using the same storage key in two games.** Give each game its own key, like `"cookieScore"`.

```quiz
--- kind
choice
--- question
The score doubles every time you click. What is a likely cause?
--- right
The click listener was added twice
--- wrong
The button is too big
`localStorage` is full
```

## Recap

- Plan the features first, then build one at a time, testing each one.
- A variable holds the game's state; `update()` shows it and saves it.
- Events react to clicks; `if` checks the player can afford things.
- `setInterval` adds automatic points; `localStorage` remembers them.

```exercise
--- title
Step 1: count clicks
--- case
Start the clicker game: keep a count in `let clicks = 0;`, and every time `#btn` is clicked, add 1 and show `clicks` in `#count`.
--- steps
1. Make `let clicks = 0;`.
2. When `#btn` is clicked, add 1 and show `clicks` in `#count`.
--- starter

--- tests
test("Two clicks show 2", () => { const b = document.querySelector("#btn"); b.click(); b.click(); expect(document.querySelector("#count").innerText).toBe("2"); });
--- hint
`clicks++;` then `document.querySelector("#count").innerText = clicks;`
--- solution
let clicks = 0;
document.querySelector("#btn").addEventListener("click", () => {
  clicks++;
  document.querySelector("#count").innerText = clicks;
});
--- html
<button id="btn">🍪</button>
<p>Clicks: <span id="count">0</span></p>
```

```exercise
--- title
Step 2: an update function
--- case
The game shows coins in several places, so it needs one function for it. Make `let coins = 0;` and a function `update()` that shows `coins` in `#coins`. When `#mine` is clicked, add `5` to `coins` and call `update()`.
--- steps
1. Make `let coins = 0;` and a function `update()` that shows `coins` in `#coins`.
2. When `#mine` is clicked, add `5` to `coins` and call `update()`.
--- starter

--- tests
test("One click shows 5", () => { document.querySelector("#mine").click(); expect(document.querySelector("#coins").innerText).toBe("5"); });
test("You made an update function", () => check(typeof update === "function", "Write function update() { ... }"));
--- hint
`function update() { document.querySelector("#coins").innerText = coins; }`
--- solution
let coins = 0;

function update() {
  document.querySelector("#coins").innerText = coins;
}

document.querySelector("#mine").addEventListener("click", () => {
  coins += 5;
  update();
});
--- html
<button id="mine">⛏️ Mine</button>
<p>Coins: <span id="coins">0</span></p>
```

```exercise
--- title
Step 3: save it
--- case
Players hate losing progress. Load `"gems"` from localStorage into `gems` (use `Number(...) || 0`) and show it in `#gems`. Every click on `#btn` adds 1, shows it, and saves it under `"gems"`.
--- steps
1. Load `"gems"` from localStorage into `gems` (use `Number(...) || 0`), and show it in `#gems`.
2. When `#btn` is clicked, add 1, show it, and save it under `"gems"`.
--- starter

--- tests
test("A click adds 1 to the score on the page", () => { const before = Number(document.querySelector("#gems").innerText); document.querySelector("#btn").click(); expect(Number(document.querySelector("#gems").innerText)).toBe(before + 1); });
test("The score is saved under gems", () => expect(localStorage.getItem("gems")).toBe(document.querySelector("#gems").innerText));
--- hint
Copy the shape of Step 3 in the lesson, with the key `"gems"`.
--- solution
let gems = Number(localStorage.getItem("gems")) || 0;
const display = document.querySelector("#gems");
display.innerText = gems;

document.querySelector("#btn").addEventListener("click", () => {
  gems++;
  display.innerText = gems;
  localStorage.setItem("gems", gems);
});
--- html
<button id="btn">💎</button>
<p>Gems: <span id="gems">0</span></p>
```

```exercise
--- title
Fix the string score
--- case
After a refresh, the score goes `"5"`, then `"51"`, then `"511"`: the saved score is treated as text. Fix the first line so the loaded score is a number.
--- prompt
After a refresh, clicking makes the score go `"5"` → `"51"` → `"511"`. The saved score is being treated as text.
--- steps
1. Fix the first line so the loaded score is a number.
--- starter
localStorage.setItem("pts", "5");
let pts = localStorage.getItem("pts");
document.querySelector("#btn").addEventListener("click", () => {
  pts += 1;
  document.querySelector("#pts").innerText = pts;
});
--- tests
test("One click after loading 5 shows 6", () => { document.querySelector("#btn").click(); expect(document.querySelector("#pts").innerText).toBe("6"); });
--- hint
Wrap it: `Number(localStorage.getItem("pts"))`.
--- solution
localStorage.setItem("pts", "5");
let pts = Number(localStorage.getItem("pts"));
document.querySelector("#btn").addEventListener("click", () => {
  pts += 1;
  document.querySelector("#pts").innerText = pts;
});
--- html
<button id="btn">+1</button>
<p>Points: <span id="pts">5</span></p>
```

```exercise
--- title
Step 4: buy an upgrade
--- case
Add a shop. `score` starts at `0` and `perClick` at `1`; `#btn` adds `perClick` and shows the score in `#score`. The upgrade `#buy` costs `10`: if the player can afford it, take 10 away, add 1 to `perClick` and show `"Bought!"` in `#msg`; if not, show `"Not enough points"` in `#msg`.
--- steps
1. `score` starts at `0`, `perClick` at `1`. `#btn` adds `perClick` and shows the score in `#score`.
2. `#buy` costs `10`: if affordable, take 10 away, add 1 to `perClick`, and show `"Bought!"` in `#msg`.
3. If not, show `"Not enough points"` in `#msg`.
--- starter
let score = 0;
let perClick = 1;

--- tests
test('Buying with 0 points says "Not enough points"', () => { document.querySelector("#buy").click(); expect(document.querySelector("#msg").innerText).toBe("Not enough points"); });
test("10 clicks, buy, then 1 click gives 2", () => { const b = document.querySelector("#btn"); for (let i = 0; i < 10; i++) b.click(); document.querySelector("#buy").click(); expect(document.querySelector("#msg").innerText).toBe("Bought!"); b.click(); expect(document.querySelector("#score").innerText).toBe("2"); });
--- hint
Look at Step 5 in the lesson.
--- solution
let score = 0;
let perClick = 1;
const display = document.querySelector("#score");
const msg = document.querySelector("#msg");

document.querySelector("#btn").addEventListener("click", () => {
  score += perClick;
  display.innerText = score;
});

document.querySelector("#buy").addEventListener("click", () => {
  if (score >= 10) {
    score -= 10;
    perClick++;
    msg.innerText = "Bought!";
  } else {
    msg.innerText = "Not enough points";
  }
  display.innerText = score;
});
--- html
<button id="btn">Click!</button>
<p>Score: <span id="score">0</span></p>
<button id="buy">Upgrade (10)</button>
<p id="msg"></p>
```

```exercise
--- title
Rising prices
--- case
Upgrades should get more expensive. `score` starts at `100` and `cost` at `10`, both shown on the page in `#score` and `#cost`. When `#buy` is clicked and `score >= cost`, take `cost` away, then **double** `cost`, and show both again.
--- steps
1. `score` starts at `100` and `cost` at `10`. Show both on the page: `#score` and `#cost`.
2. When `#buy` is clicked and `score >= cost`: take `cost` away, then **double** `cost`. Show both again.
--- starter
let score = 100;
let cost = 10;

--- tests
test("Buying three times leaves 30 and a cost of 80", () => { const b = document.querySelector("#buy"); b.click(); b.click(); b.click(); expect(document.querySelector("#score").innerText).toBe("30"); expect(document.querySelector("#cost").innerText).toBe("80"); });
test("A fourth buy is too expensive and changes nothing", () => { document.querySelector("#buy").click(); expect(document.querySelector("#score").innerText).toBe("30"); });
--- hint
Inside the `if`: `score -= cost;` then `cost *= 2;`.
--- solution
let score = 100;
let cost = 10;

function update() {
  document.querySelector("#score").innerText = score;
  document.querySelector("#cost").innerText = cost;
}

document.querySelector("#buy").addEventListener("click", () => {
  if (score >= cost) {
    score -= cost;
    cost *= 2;
  }
  update();
});

update();
--- html
<p>Score: <span id="score">100</span></p>
<button id="buy">Buy (costs <span id="cost">10</span>)</button>
```

```exercise
--- title
Step 5: auto-clicker
--- case
Sell an auto-clicker. `score` starts at `0` and is shown in `#score`. When `#auto` is clicked, start a `setInterval` that adds 1 every `100` ms and shows it, and disable the button so it can only be bought once.
--- steps
1. `score` starts at `0`. Show it in `#score`.
2. When `#auto` is clicked, start a `setInterval` that adds 1 to `score` every `100` ms and shows it.
3. Disable the button so it can only be bought once.
--- starter
let score = 0;

--- tests
test("After buying, the score goes up by itself", async () => { document.querySelector("#auto").click(); check(document.querySelector("#auto").disabled, "Disable the button after it's clicked."); await new Promise((r) => setTimeout(r, 450)); check(Number(document.querySelector("#score").innerText) >= 3, "The score should go up every 100 ms."); });
--- hint
`autoBtn.disabled = true;` then `setInterval(() => { score++; ... }, 100);`
--- solution
let score = 0;
const display = document.querySelector("#score");
const autoBtn = document.querySelector("#auto");

autoBtn.addEventListener("click", () => {
  autoBtn.disabled = true;
  setInterval(() => {
    score++;
    display.innerText = score;
  }, 100);
});
--- html
<p>Score: <span id="score">0</span></p>
<button id="auto">🤖 Start auto-clicker</button>
```

```exercise
--- title
Step 6: reset
--- case
Players want to start again. `score` starts at `0`; `#btn` adds 1 and shows it in `#score`, and `#reset` sets `score` back to `0` and shows it.
--- steps
1. `score` starts at `0`. `#btn` adds 1 and shows it in `#score`.
2. `#reset` sets `score` back to `0` and shows it.
--- starter
let score = 0;

--- tests
test("Click, click, reset shows 0", () => { const b = document.querySelector("#btn"); b.click(); b.click(); check(document.querySelector("#score").innerText === "2", "The click button should add 1 each time."); document.querySelector("#reset").click(); expect(document.querySelector("#score").innerText).toBe("0"); });
--- hint
Make an `update()` function and call it from both handlers.
--- solution
let score = 0;

function update() {
  document.querySelector("#score").innerText = score;
}

document.querySelector("#btn").addEventListener("click", () => {
  score++;
  update();
});

document.querySelector("#reset").addEventListener("click", () => {
  score = 0;
  update();
});
--- html
<button id="btn">Click!</button>
<p>Score: <span id="score">0</span></p>
<button id="reset">Reset</button>
```

```exercise
--- title
Step 7: best score
--- case
Keep a best score. `score` and `best` both start at `0`. `#btn` adds 1 to `score`, and when `score` is bigger than `best`, `best` becomes `score`. `#reset` sets `score` to `0` but keeps `best`. Always show both, in `#score` and `#best`.
--- steps
1. `score` and `best` both start at `0`.
2. `#btn` adds 1 to `score`. If `score` is bigger than `best`, set `best` to `score`.
3. `#reset` sets `score` to `0` (but not `best`).
4. Always show both: `#score` and `#best`.
--- starter
let score = 0;
let best = 0;

--- tests
test("3 clicks, reset, 1 click: score 1, best 3", () => { const b = document.querySelector("#btn"); b.click(); b.click(); b.click(); document.querySelector("#reset").click(); b.click(); expect(document.querySelector("#score").innerText).toBe("1"); expect(document.querySelector("#best").innerText).toBe("3"); });
--- hint
Inside `update()`: `if (score > best) { best = score; }`
--- solution
let score = 0;
let best = 0;

function update() {
  if (score > best) {
    best = score;
  }
  document.querySelector("#score").innerText = score;
  document.querySelector("#best").innerText = best;
}

document.querySelector("#btn").addEventListener("click", () => {
  score++;
  update();
});

document.querySelector("#reset").addEventListener("click", () => {
  score = 0;
  update();
});
--- html
<button id="btn">Click!</button>
<p>Score: <span id="score">0</span> · Best: <span id="best">0</span></p>
<button id="reset">Reset</button>
```

```exercise
--- title
Challenge: the full game
--- case
Put the whole game together. Load `score` from the localStorage key `"fullScore"` (default `0`); `perClick` starts at `1`. `update()` shows `score` in `#score` and `perClick` in `#per`, and saves `score` under `"fullScore"`. `#btn` adds `perClick` to `score`. `#upgrade` costs `10`: if affordable, take 10 away and add 1 to `perClick`. `#reset` sets `score` to `0` and `perClick` to `1`. Call `update()` once at the start.
--- steps
1. Load `score` from localStorage key `"fullScore"` (default `0`). `perClick` starts at `1`.
2. `update()` shows `score` in `#score` and `perClick` in `#per`, and saves `score` under `"fullScore"`.
3. `#btn` adds `perClick` to `score`.
4. `#upgrade` costs `10`: if affordable, take 10 away and add 1 to `perClick`.
5. `#reset` sets `score` to `0` and `perClick` to `1`.
6. Call `update()` once at the start.
--- starter

--- tests
test("Reset, then 10 clicks, upgrade, 2 clicks gives 4", () => { document.querySelector("#reset").click(); const b = document.querySelector("#btn"); for (let i = 0; i < 10; i++) b.click(); document.querySelector("#upgrade").click(); b.click(); b.click(); expect(document.querySelector("#score").innerText).toBe("4"); expect(document.querySelector("#per").innerText).toBe("2"); });
test("The score is saved under fullScore", () => expect(localStorage.getItem("fullScore")).toBe("4"));
test("Reset puts everything back", () => { document.querySelector("#reset").click(); expect(document.querySelector("#score").innerText).toBe("0"); expect(document.querySelector("#per").innerText).toBe("1"); });
--- hint
Build it one step at a time, and press **Run** after each step to try it.
--- solution
let score = Number(localStorage.getItem("fullScore")) || 0;
let perClick = 1;

function update() {
  document.querySelector("#score").innerText = score;
  document.querySelector("#per").innerText = perClick;
  localStorage.setItem("fullScore", score);
}

document.querySelector("#btn").addEventListener("click", () => {
  score += perClick;
  update();
});

document.querySelector("#upgrade").addEventListener("click", () => {
  if (score >= 10) {
    score -= 10;
    perClick++;
  }
  update();
});

document.querySelector("#reset").addEventListener("click", () => {
  score = 0;
  perClick = 1;
  update();
});

update();
--- html
<h1>🍪 Cookie Clicker</h1>
<button id="btn">Click Me!</button>
<p>Score: <strong id="score">0</strong> · Per click: <strong id="per">1</strong></p>
<button id="upgrade">Upgrade (costs 10)</button>
<button id="reset">Start again</button>
```
