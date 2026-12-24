---
number: 21
title: What Next: Your Coding Journey
tagline: Where to go from here, and how to keep getting better.
status: full
minutes: 40
---

The card shows a robot at the top of a mountain, looking out at many paths. You made it! You've learned the core of JavaScript: variables, decisions, loops, functions, arrays, objects, the DOM, timers, storage and APIs. That's the same foundation professional developers use every day. This last lesson is about **how to keep growing**: debugging like a pro, building your own projects, and choosing what to learn next.

## Look how far you've come

```js run
const skills = ["Variables", "Loops", "DOM", "APIs"];
const nextStep = "Build Something Awesome!";

console.log(`Mastered: ${skills.length} topics`); // Mastered: 4 topics
console.log(nextStep); // Build Something Awesome!
```

This is the card's example. Really, you've covered 20 topics:

| Stage | You learned |
| --- | --- |
| Basics | variables, data types, maths, string methods |
| Logic | if / else, loops, functions |
| Data | arrays, objects, modern shortcuts, array and object tools |
| The web | the DOM, events, timers, localStorage, APIs, async |
| Project | a full clicker game |

```try
--- title
Your skills list
--- steps
1. Create `skills`, an array with at least `5` things you learned.
2. Print `` `I know ${skills.length} skills!` ``.
3. Print each skill with a `✅` in front, using `forEach`.
--- starter

--- tests
test("skills has at least 5 items", () => check(Array.isArray(skills) && skills.length >= 5, "Put 5 or more skills in the array."));
test("The first line counts the skills", () => expect(logged()[0]).toBe(`I know ${skills.length} skills!`));
test("Each skill is printed with a tick", () => expect(logged().slice(1)).toEqual(skills.map((s) => "✅ " + s)));
--- hint
`skills.forEach((s) => console.log("✅ " + s));`
--- solution
const skills = ["Variables", "Loops", "Functions", "Arrays", "The DOM"];
console.log(`I know ${skills.length} skills!`);
skills.forEach((s) => console.log("✅ " + s));
```

```quiz
--- kind
choice
--- question
Which of these did you learn in this course?
--- right
Variables, loops, functions, arrays, objects and the DOM
--- wrong
Only HTML tags
How to build a phone
```

```quiz
--- kind
choice
--- question
What is the best way to keep your skills?
--- right
Keep building small projects
--- wrong
Read the course once and stop
Memorise every method name
```

## Debugging like a pro

Every developer writes bugs, every day. What makes someone good isn't avoiding bugs: it's **finding and fixing** them calmly. Here's a method that works:

1. **Read the error message.** It tells you *what* went wrong and *which line*. Don't skip it!
2. **Make it small.** Find the smallest piece of code that still shows the problem.
3. **Look inside with `console.log`.** Print your variables to see what they *really* hold, not what you think they hold.
4. **Check one thing at a time.** Change one thing, run, and see what happened.
5. **Take a break.** Seriously: many bugs are solved after a walk.

### Common error messages

| Error | Usually means |
| --- | --- |
| `ReferenceError: x is not defined` | a typo in a name, or using a variable before creating it |
| `TypeError: x is not a function` | calling something that isn't a function, like `name.toUppercase()` |
| `TypeError: Cannot read properties of undefined` | something you expected (an object, an element) isn't there |
| `SyntaxError: Unexpected token` | a missing or extra bracket, quote or comma |

### `console.log` detective work

When a result is wrong, print the values along the way:

```js run
const prices = [10, 20, 30];
let total = 0;
for (let i = 0; i < prices.length; i++) {
  total += prices[i];
  console.log("i:", i, "price:", prices[i], "total so far:", total);
}
console.log("Final total:", total);
```

Each line shows you exactly what the program did. If a number looks wrong, you know exactly where it went wrong.

### DevTools

Every browser has **Developer Tools** built in. Press **F12** (or right-click a page and choose **Inspect**). The **Console** tab shows `console.log` messages and errors from real websites, and you can type JavaScript straight into it. The **Elements** tab shows a page's HTML, live. Open it on any website and explore: it's how professionals see what's going on.

```try
--- title
Find the bug
--- prompt
This should print the average of the scores, `70`, but it prints `23.333333333333332`. Use `console.log` to investigate, then fix it.
--- steps
1. Find out why the answer is wrong.
2. Fix it so `average` is `70`.
--- starter
const scores = [60, 80, 70];
let total = 0;
for (const s of scores) {
  total = s;
}
const average = total / scores.length;
console.log(average);
--- tests
test("average is 70", () => expect(average).toBe(70));
test("The console prints 70", () => expect(logged()[logged().length - 1]).toBe("70"));
--- hint
Print `total` inside the loop. Is it adding up, or being replaced?
--- solution
const scores = [60, 80, 70];
let total = 0;
for (const s of scores) {
  total += s;
}
const average = total / scores.length;
console.log(average);
```

```quiz
--- kind
choice
--- question
Your code doesn't work and shows no error. What is a good first step?
--- right
Add `console.log` to see what your variables really hold
--- wrong
Delete random lines
Copy someone else's code without reading it
```

## Build your own projects

The best way to learn now is to **build things you care about**. Start small, finish it, then make it a bit bigger. Here are ten ideas, from easy to hard:

| # | Project | Uses |
| --- | --- | --- |
| 1 | A random compliment button | arrays, DOM, events |
| 2 | A tip or pocket-money calculator | inputs, maths |
| 3 | A quiz with a score | arrays of objects, if / else |
| 4 | A countdown timer to your birthday | timers, dates |
| 5 | A to-do list that remembers | DOM, localStorage |
| 6 | A rock, paper, scissors game | random numbers, if / else |
| 7 | A drawing pad with colours | events, `<canvas>` |
| 8 | A weather page using a real free API | fetch, async |
| 9 | A memory card-matching game | arrays, timers, classList |
| 10 | Your own website about your hobby | everything! |

**Tip:** before coding, write the steps in plain words (like the plan in Topic 20). Then turn each step into code, testing as you go.

```quiz
--- kind
choice
--- question
What makes a good first project of your own?
--- right
Something small you care about, like a quiz on your favourite topic
--- wrong
A copy of a huge website
A project with no plan at all
```

```quiz
--- kind
choice
--- question
You're stuck on a project. What helps most?
--- right
Break it into smaller steps and solve one at a time
--- wrong
Give up straight away
Start a different project every day
```

## Save and share: Git and GitHub

When your projects grow, you'll want to keep every version, so you can go back if something breaks, and share them with others.

- **Git** is a tool that saves "snapshots" of your project, called **commits**. Each one has a message, like *"Add a reset button"*.
- **GitHub** is a website that stores your Git projects online. It can even host your websites for free with **GitHub Pages**. (This very site is built and published that way!)

Ask a parent or teacher to help you set up a free account when you're ready.

```quiz
--- kind
choice
--- question
What does Git help you do?
--- right
Save versions of your code and go back if something breaks
--- wrong
Make your code run faster
Design pictures
```

```quiz
--- kind
choice
--- question
What is GitHub?
--- right
A website where you can store and share your Git projects
--- wrong
A JavaScript method
A type of loop
```

## Where to go next

| Path | What it is | Good if you like… |
| --- | --- | --- |
| **HTML & CSS** | structure and style of pages | making things look great |
| **React** | a library for building big apps from components | apps with lots of screens |
| **Node.js** | JavaScript that runs on servers, not in the browser | making your own APIs |
| **TypeScript** | JavaScript with types, which catches bugs early | bigger, careful projects |
| **Games** | canvas, game libraries like Phaser | making games |

There's no wrong choice. Many developers try a few before finding their favourite. Whatever you choose, the JavaScript you've learned here carries over.

```quiz
--- kind
choice
--- question
Which is a popular JavaScript library for building web apps?
--- right
React
--- wrong
Photoshop
Excel
```

```quiz
--- kind
choice
--- question
Where can you look up any JavaScript method?
--- right
MDN Web Docs
--- wrong
A dictionary
The browser's history
```

## Keep going

- **Code a little often.** 20 minutes a day beats 3 hours once a month.
- **Read other people's code.** Open DevTools on websites you like.
- **Ask for help** in good places, and explain what you tried.
- **Teach someone.** Explaining an idea is the best way to really understand it.
- **Be kind to yourself.** Feeling stuck is normal. It means you're learning.

```quiz
--- kind
choice
--- question
Which habit helps you learn coding the fastest?
--- right
A little practice often, like 20 minutes a day
--- wrong
One very long session a year
Only watching videos
```

## Recap

- You've learned the core of JavaScript: the same foundation pros use.
- Debug by reading errors, making the problem small, and using `console.log`.
- Learn by building projects you care about, one small step at a time.
- Git and GitHub save and share your work.
- Next paths: HTML & CSS, React, Node.js, TypeScript or games.

```exercise
--- title
Read the error: ReferenceError
--- case
Run this code and read the red error message: it's a ReferenceError, which means JavaScript can't find a name. Fix the typo so the console shows `Hello, Sam`.
--- prompt
Run this code and read the error message. Then fix it.
--- steps
1. Fix the typo so it prints `Hello, Sam`.
--- starter
const playerName = "Sam";
console.log("Hello, " + playername);
--- tests
test('The console prints "Hello, Sam"', () => expect(logged()).toEqual(["Hello, Sam"]));
--- hint
"is not defined" usually means a spelling mistake. Check the capital letters.
--- solution
const playerName = "Sam";
console.log("Hello, " + playerName);
```

```exercise
--- title
Read the error: not a function
--- case
Run this code: the error says something "is not a function". Method names must be spelled exactly right, capitals included. Fix it so the console shows `WINNER`.
--- prompt
Run this code. The error says something "is not a function".
--- steps
1. Fix the method name so it prints `WINNER`.
--- starter
const word = "winner";
console.log(word.toUppercase());
--- tests
test("The console prints WINNER", () => expect(logged()).toEqual(["WINNER"]));
--- hint
The method is `toUpperCase`, with a capital C.
--- solution
const word = "winner";
console.log(word.toUpperCase());
```

```exercise
--- title
Read the error: SyntaxError
--- case
This code won't even start: a SyntaxError means something is missing, here a bracket. Fix it so it prints `1`, `2`, `3`.
--- prompt
This code won't even start. A bracket is missing.
--- steps
1. Fix it so it prints `1`, `2`, `3`.
--- starter
for (let i = 1; i <= 3; i++) {
  console.log(i);
--- tests
test("The console prints 1, 2, 3", () => expect(logged()).toEqual(["1", "2", "3"]));
--- hint
Every `{` needs a matching `}`.
--- solution
for (let i = 1; i <= 3; i++) {
  console.log(i);
}
```

```exercise
--- title
Detective: wrong total
--- case
Be a detective. The cart should add up to `45`, but it prints `102015`. Use `console.log` to look at what's inside, find out why, and fix it so `total` is the number `45`.
--- prompt
This should add up the cart to `45`, but it prints `102015`. Investigate with `console.log`.
--- steps
1. Fix it so `total` is the number `45`.
--- starter
const cart = ["10", "20", "15"];
let total = 0;
for (const price of cart) {
  total += price;
}
console.log(total);
--- tests
test("total is the number 45", () => expect(total).toBe(45));
--- hint
The prices are strings. Turn each one into a number with `Number(price)`.
--- solution
const cart = ["10", "20", "15"];
let total = 0;
for (const price of cart) {
  total += Number(price);
}
console.log(total);
```

```exercise
--- title
Detective: off by one
--- case
This should show the last player, `Cleo`, but it shows `undefined`. Think about how arrays count, and fix the index.
--- prompt
This should print the last player, `Cleo`, but it prints `undefined`.
--- steps
1. Fix the index.
--- starter
const players = ["Ana", "Ben", "Cleo"];
console.log(players[players.length]);
--- tests
test("The console prints Cleo", () => expect(logged()).toEqual(["Cleo"]));
--- hint
Counting starts at 0, so the last index is `length - 1`.
--- solution
const players = ["Ana", "Ben", "Cleo"];
console.log(players[players.length - 1]);
```

```exercise
--- title
Project 1: compliment machine
--- case
Make a compliment machine. Create an array `compliments` with at least 3 kind messages, and when `#btn` is clicked, show a **random** one in `#out`.
--- steps
1. Make an array `compliments` with at least 3 kind messages.
2. When `#btn` is clicked, show a **random** compliment in `#out`.
--- starter

--- tests
test("You have at least 3 compliments", () => check(Array.isArray(compliments) && compliments.length >= 3, "Make an array with 3 or more compliments."));
test("Clicking shows one of your compliments", () => { document.querySelector("#btn").click(); check(compliments.includes(document.querySelector("#out").innerText), "Show one of the compliments in #out."); });
--- hint
A random index: `Math.floor(Math.random() * compliments.length)`.
--- solution
const compliments = ["You're a great coder!", "Your ideas are brilliant!", "You never give up!"];
document.querySelector("#btn").addEventListener("click", () => {
  const i = Math.floor(Math.random() * compliments.length);
  document.querySelector("#out").innerText = compliments[i];
});
--- html
<button id="btn">Say something nice 💖</button>
<p id="out"></p>
```

```exercise
--- title
Project 2: tip calculator
--- case
A restaurant wants a tip calculator. When `#calc` is clicked, read the bill typed in `#bill`, work out a 10% tip, and show `"Tip: R" + tip` in `#tip`.
--- steps
1. When `#calc` is clicked, read the bill from `#bill`.
2. Work out a 10% tip, and show `"Tip: R" + tip` in `#tip`.
--- starter

--- tests
test('A bill of 200 shows "Tip: R20"', () => { document.querySelector("#bill").value = "200"; document.querySelector("#calc").click(); expect(document.querySelector("#tip").innerText).toBe("Tip: R20"); });
test('A bill of 50 shows "Tip: R5"', () => { document.querySelector("#bill").value = "50"; document.querySelector("#calc").click(); expect(document.querySelector("#tip").innerText).toBe("Tip: R5"); });
--- hint
`const tip = Number(bill.value) * 0.1;`
--- solution
const bill = document.querySelector("#bill");
document.querySelector("#calc").addEventListener("click", () => {
  const tip = Number(bill.value) * 0.1;
  document.querySelector("#tip").innerText = "Tip: R" + tip;
});
--- html
<input id="bill" type="number" placeholder="Bill amount">
<button id="calc">Work out the tip</button>
<p id="tip"></p>
```

```exercise
--- title
Project 3: quiz checker
--- case
A quiz app marks answers. Create `quiz`, an array of objects with `q` and `a`: `{ q: "2 + 2", a: "4" }` and `{ q: "Capital of Kenya", a: "Nairobi" }`. Write `mark(answers)`, which takes an array of answers and returns how many are right, then print `mark(["4", "Lagos"])`. It should be `1`.
--- steps
1. Create `quiz`, an array of objects with `q` and `a`: `{ q: "2 + 2", a: "4" }`, `{ q: "Capital of Kenya", a: "Nairobi" }`.
2. Write a function `mark(answers)` that takes an array of answers and returns how many are right.
3. Print `mark(["4", "Lagos"])`. It should be `1`.
--- starter

--- tests
test("mark gives 1 for one right answer", () => expect(mark(["4", "Lagos"])).toBe(1));
test("mark gives 2 when both are right", () => expect(mark(["4", "Nairobi"])).toBe(2));
test("The console prints 1", () => expect(logged()).toEqual(["1"]));
--- hint
Loop with the index: `if (answers[i] === quiz[i].a) { right++; }`
--- solution
const quiz = [
  { q: "2 + 2", a: "4" },
  { q: "Capital of Kenya", a: "Nairobi" }
];

function mark(answers) {
  let right = 0;
  for (let i = 0; i < quiz.length; i++) {
    if (answers[i] === quiz[i].a) {
      right++;
    }
  }
  return right;
}

console.log(mark(["4", "Lagos"]));
```

```exercise
--- title
Project 4: rock, paper, scissors
--- case
Code the referee for rock, paper, scissors. Write `winner(me, them)`, which returns `"draw"`, `"win"` or `"lose"`, knowing that rock beats scissors, scissors beats paper and paper beats rock. Print `winner("rock", "scissors")`.
--- steps
1. Write a function `winner(me, them)` that returns `"draw"`, `"win"` or `"lose"`.
2. Rock beats scissors, scissors beats paper, paper beats rock.
3. Print `winner("rock", "scissors")`.
--- starter

--- tests
test("rock beats scissors", () => expect(winner("rock", "scissors")).toBe("win"));
test("rock loses to paper", () => expect(winner("rock", "paper")).toBe("lose"));
test("same is a draw", () => expect(winner("paper", "paper")).toBe("draw"));
test("scissors beats paper", () => expect(winner("scissors", "paper")).toBe("win"));
test("The console prints win", () => expect(logged()).toEqual(["win"]));
--- hint
Check the draw first. Then check the three ways to win with `||`. Anything else is a loss.
--- solution
function winner(me, them) {
  if (me === them) {
    return "draw";
  }
  if (
    (me === "rock" && them === "scissors") ||
    (me === "scissors" && them === "paper") ||
    (me === "paper" && them === "rock")
  ) {
    return "win";
  }
  return "lose";
}

console.log(winner("rock", "scissors"));
```

```exercise
--- title
Final challenge: notes that remember
--- case
Build a notes app that remembers. Load an array of notes from the localStorage key `"myNotes"` (default `[]`). `show()` empties `#notes` and adds an `li` for each note. When the form `#noteForm` is sent, stop the reload, add the input's text to the array if it isn't empty, save the array as JSON, empty the input and call `show()`. Call `show()` at the start too.
--- steps
1. Load an array of notes from localStorage key `"myNotes"` (default `[]`).
2. Write a function `show()` that empties `#notes` and adds an `li` for each note.
3. When the form `#noteForm` is sent: stop the reload, add the input's text to the array (if it isn't empty), save the array as JSON, empty the input, and call `show()`.
4. Call `show()` at the start.
--- starter

--- tests
test("Adding a note shows it and saves it", () => { const before = document.querySelectorAll("#notes li").length; document.querySelector("#text").value = "Learn React"; sendForm(document.querySelector("#noteForm")); const lis = document.querySelectorAll("#notes li"); expect(lis.length).toBe(before + 1); expect(lis[lis.length - 1].innerText).toBe("Learn React"); expect(JSON.parse(localStorage.getItem("myNotes")).slice(-1)).toEqual(["Learn React"]); expect(document.querySelector("#text").value).toBe(""); });
test("An empty note is not added", () => { const before = document.querySelectorAll("#notes li").length; document.querySelector("#text").value = "  "; sendForm(document.querySelector("#noteForm")); expect(document.querySelectorAll("#notes li").length).toBe(before); });
--- hint
In `show()`, set `notesList.innerHTML = "";` first, then loop and append. Load with `JSON.parse(localStorage.getItem("myNotes")) ?? []`.
--- solution
const notes = JSON.parse(localStorage.getItem("myNotes")) ?? [];
const notesList = document.querySelector("#notes");
const text = document.querySelector("#text");

function show() {
  notesList.innerHTML = "";
  for (const n of notes) {
    const li = document.createElement("li");
    li.innerText = n;
    notesList.appendChild(li);
  }
}

document.querySelector("#noteForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const value = text.value.trim();
  if (value === "") {
    return;
  }
  notes.push(value);
  localStorage.setItem("myNotes", JSON.stringify(notes));
  text.value = "";
  show();
});

show();
--- html
<h3>📝 My notes</h3>
<form id="noteForm">
  <input id="text" placeholder="Write a note">
  <button>Add</button>
</form>
<ul id="notes"></ul>
```
