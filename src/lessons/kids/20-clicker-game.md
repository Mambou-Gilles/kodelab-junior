---
number: 20
title: "Mini Project: Clicker Game"
tagline: Build your own game, step by step!
status: full
minutes: 15
---

Let's build a **real game**! Click the button, and your score goes up. It even remembers your score!

## Step 1: the page

The game needs a button and a score.

```page
--- html
<h1>🍪 Cookie Clicker</h1>
<button id="btn">Click Me!</button>
<p>Score: <strong id="score">0</strong></p>
--- js
console.log("Ready to play!");
```

```quiz
--- kind
choice
--- question
Which two things does the clicker page need first?
--- right
A button and a score to show
--- wrong
A shop and a map
Ten pictures
```

```quiz
--- kind
choice
--- question
Which tag is best for the thing you click?
--- right
`<button>`
--- wrong
`<p>`
`<h1>`
```

## Step 2: click to score

| Code | Job |
| --- | --- |
| `let score = 0;` | a box for the score |
| `addEventListener("click", ...)` | when clicked… |
| `score++;` | add 1 |
| `display.innerText = score;` | show it |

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
Star catcher
--- steps
1. Type `let stars = 0;`
2. Type `const display = document.querySelector("#stars");`
3. Type `document.querySelector("#starBtn").addEventListener("click", () => {`
4. Inside: `stars++;` and `display.innerText = stars;`
5. Close with `});`
--- starter

--- tests
test("Clicking 3 times shows 3", () => { const b = document.querySelector("#starBtn"); b.click(); b.click(); b.click(); expect(document.querySelector("#stars").innerText).toBe("3"); });
--- hint
It's just like Step 2, with stars instead of score.
--- solution
let stars = 0;
const display = document.querySelector("#stars");
document.querySelector("#starBtn").addEventListener("click", () => {
  stars++;
  display.innerText = stars;
});
--- html
<button id="starBtn">⭐ Catch a star</button>
<p>Stars: <strong id="stars">0</strong></p>
```

```quiz
--- kind
output
--- question
What is the score after 3 clicks?
--- code
let score = 0;
for (let i = 0; i < 3; i++) {
  score++;
}
console.log(score);
--- right
`3`
--- wrong
`0`
`1`
```

## Step 3: remember the score

Save the score in localStorage after every click. Load it when the game starts. Click a few times, then run it again: your score is still there!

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

```quiz
--- kind
choice
--- question
Where do we keep the score, so it's still there tomorrow?
--- right
`localStorage`
--- wrong
A `console.log`
A comment
```

```quiz
--- kind
choice
--- question
localStorage gives back `"5"` (text). How do we make it a number?
--- right
`Number("5")`
--- wrong
`"5" + 1`
`typeof "5"`
```

## Step 4: an upgrade

Spend 10 points to get **2 points** per click!

```page
--- html
<button id="btn">Click Me!</button>
<p>Score: <strong id="score">0</strong></p>
<button id="upgrade">Upgrade (costs 10)</button>
--- js
let score = 0;
let perClick = 1;
const display = document.querySelector("#score");

document.querySelector("#btn").addEventListener("click", () => {
  score += perClick;
  display.innerText = score;
});

document.querySelector("#upgrade").addEventListener("click", () => {
  if (score >= 10) {
    score -= 10;
    perClick = 2;
    display.innerText = score;
  }
});
```

```quiz
--- kind
choice
--- question
An upgrade makes each click worth 2. What changes?
--- right
The click adds 2 instead of 1
--- wrong
The button gets bigger
The score goes back to 0
```

```quiz
--- kind
choice
--- question
The upgrade costs 10 points. When can you buy it?
--- right
When your score is 10 or more
--- wrong
Any time, even with 0 points
Never
```

## What you learned

- A game keeps its score in a variable.
- Clicks change the score. `innerText` shows it.
- localStorage remembers it. `if` checks you can pay for upgrades.

```exercise
--- title
Cookie counter
--- case
Start a cookie game! `cookies` starts at `0`. Every click on `#btn` adds 1 and shows `cookies` in `#count`.
--- steps
1. Make `let cookies = 0;`
2. When `#btn` is clicked, add 1 and show `cookies` in `#count`.
--- starter

--- tests
test("Two clicks show 2", () => { const b = document.querySelector("#btn"); b.click(); b.click(); expect(document.querySelector("#count").innerText).toBe("2"); });
--- hint
Same as Star catcher!
--- solution
let cookies = 0;
document.querySelector("#btn").addEventListener("click", () => {
  cookies++;
  document.querySelector("#count").innerText = cookies;
});
--- html
<button id="btn">🍪</button>
<p>Cookies: <span id="count">0</span></p>
```

```exercise
--- title
Five at a time
--- case
Mine for gold! `coins` starts at `0`. Every click on `#mine` adds **5** and shows `coins` in `#coins`.
--- steps
1. Make `let coins = 0;`
2. When `#mine` is clicked, add **5**: `coins += 5;` and show `coins` in `#coins`.
--- starter

--- tests
test("One click shows 5", () => { document.querySelector("#mine").click(); expect(document.querySelector("#coins").innerText).toBe("5"); });
--- hint
`coins += 5;`
--- solution
let coins = 0;
document.querySelector("#mine").addEventListener("click", () => {
  coins += 5;
  document.querySelector("#coins").innerText = coins;
});
--- html
<button id="mine">⛏️ Mine</button>
<p>Coins: <span id="coins">0</span></p>
```

```exercise
--- title
Reset button
--- case
Start again! `score` starts at `0`; `#btn` adds 1 and shows it in `#score`. `#reset` puts `score` back to `0` and shows it.
--- steps
1. Make `let score = 0;`. `#btn` adds 1 and shows it in `#score`.
2. `#reset` sets `score = 0;` and shows it.
--- starter

--- tests
test("Click, click, reset shows 0", () => { const b = document.querySelector("#btn"); b.click(); b.click(); check(document.querySelector("#score").innerText === "2", "The click button should add 1 each time."); document.querySelector("#reset").click(); expect(document.querySelector("#score").innerText).toBe("0"); });
--- hint
Two `addEventListener`s: one for each button.
--- solution
let score = 0;
const display = document.querySelector("#score");
document.querySelector("#btn").addEventListener("click", () => {
  score++;
  display.innerText = score;
});
document.querySelector("#reset").addEventListener("click", () => {
  score = 0;
  display.innerText = score;
});
--- html
<button id="btn">Click!</button>
<p>Score: <span id="score">0</span></p>
<button id="reset">Reset</button>
```

```exercise
--- title
Save it
--- case
Don't lose your gems! Every click on `#btn` adds 1 to `gems`, shows it in `#gems`, and saves it with the label `"gems"`.
--- steps
1. When `#btn` is clicked, add 1 to `gems`, show it in `#gems`, and save it: `localStorage.setItem("gems", gems);`
--- starter
let gems = Number(localStorage.getItem("gems")) || 0;
document.querySelector("#gems").innerText = gems;

--- tests
test("A click adds 1 and saves it", () => { const before = Number(document.querySelector("#gems").innerText); document.querySelector("#btn").click(); const now = document.querySelector("#gems").innerText; expect(Number(now)).toBe(before + 1); expect(localStorage.getItem("gems")).toBe(now); });
--- hint
Inside the click: `gems++;` then show it, then save it.
--- solution
let gems = Number(localStorage.getItem("gems")) || 0;
document.querySelector("#gems").innerText = gems;
document.querySelector("#btn").addEventListener("click", () => {
  gems++;
  document.querySelector("#gems").innerText = gems;
  localStorage.setItem("gems", gems);
});
--- html
<button id="btn">💎</button>
<p>Gems: <span id="gems">0</span></p>
```

```exercise
--- title
Can I buy it?
--- case
The shop! `score` starts at `3`. When `#buy` is clicked: with `10` or more points, show `"Bought!"` in `#msg`; otherwise show `"Not enough points"`.
--- steps
1. `score` starts at `3`.
2. When `#buy` is clicked: if `score >= 10`, show `"Bought!"` in `#msg`. Else show `"Not enough points"`.
--- starter
let score = 3;

--- tests
test('Clicking shows "Not enough points"', () => { document.querySelector("#buy").click(); expect(document.querySelector("#msg").innerText).toBe("Not enough points"); });
--- hint
Use `if (score >= 10) { ... } else { ... }` inside the click.
--- solution
let score = 3;
document.querySelector("#buy").addEventListener("click", () => {
  if (score >= 10) {
    document.querySelector("#msg").innerText = "Bought!";
  } else {
    document.querySelector("#msg").innerText = "Not enough points";
  }
});
--- html
<button id="buy">Buy upgrade (10)</button>
<p id="msg"></p>
```

```exercise
--- title
Challenge: upgrade
--- case
Buy an upgrade! `score` starts at `0` and `perClick` at `1`; `#btn` adds `perClick` and shows `score` in `#score`. `#upgrade` costs 10: if you have `10` or more, take 10 away, make `perClick` `2`, and show the score.
--- steps
1. `score` starts at `0`, `perClick` at `1`. `#btn` adds `perClick` and shows `score` in `#score`.
2. `#upgrade`: if `score >= 10`, take 10 away, set `perClick = 2`, and show the score.
--- starter
let score = 0;
let perClick = 1;

--- tests
test("10 clicks, upgrade, 1 click shows 2", () => { const b = document.querySelector("#btn"); for (let i = 0; i < 10; i++) b.click(); document.querySelector("#upgrade").click(); b.click(); expect(document.querySelector("#score").innerText).toBe("2"); });
--- hint
Look at Step 4 in the lesson.
--- solution
let score = 0;
let perClick = 1;
const display = document.querySelector("#score");
document.querySelector("#btn").addEventListener("click", () => {
  score += perClick;
  display.innerText = score;
});
document.querySelector("#upgrade").addEventListener("click", () => {
  if (score >= 10) {
    score -= 10;
    perClick = 2;
    display.innerText = score;
  }
});
--- html
<button id="btn">Click!</button>
<p>Score: <span id="score">0</span></p>
<button id="upgrade">Upgrade (10)</button>
```
