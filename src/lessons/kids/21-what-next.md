---
number: 21
title: What Next: Your Coding Journey
tagline: You did it! What's next?
status: full
minutes: 15
---

You finished the JavaScript course! 🎉 You know the same basics that real developers use every day.

## Look what you learned

```js run
const skills = ["Variables", "Loops", "DOM", "APIs"];
const nextStep = "Build Something Awesome!";

console.log(`Mastered: ${skills.length} topics`);
console.log(nextStep);
```

```try
--- title
My skills
--- steps
1. Make `skills` with 3 things you learned, like `["Loops", "Arrays", "Functions"]`.
2. Show `` `I know ${skills.length} skills!` ``
--- starter

--- tests
test("The console shows how many skills you know", () => { check(Array.isArray(skills) && skills.length >= 3, "Put 3 or more skills in the list."); expect(logged()).toEqual([`I know ${skills.length} skills!`]); });
--- hint
Use backticks and `${skills.length}`.
--- solution
const skills = ["Loops", "Arrays", "Functions"];
console.log(`I know ${skills.length} skills!`);
```

```quiz
--- kind
choice
--- question
Which did you learn in this course?
--- right
Variables, loops, functions and clicks
--- wrong
How to fly a plane
Only maths
```

## Bugs are normal!

Every coder makes mistakes. Here's how to fix them:

| Step | Do this |
| --- | --- |
| 1 | **Read** the red error message. It tells you the line! |
| 2 | **Print** your boxes with `console.log` to see what's inside. |
| 3 | **Change one thing**, then run again. |
| 4 | Stuck? Take a break and come back. |

| Error says… | Usually means… |
| --- | --- |
| `is not defined` | a spelling mistake in a name |
| `is not a function` | a wrong method name, like `toUppercase` |
| `Unexpected token` | a missing bracket `}` or quote `"` |

```quiz
--- kind
choice
--- question
Your code has a bug. What helps you find it?
--- right
`console.log` to see what is in your boxes
--- wrong
Shouting at the screen
Deleting everything
```

```quiz
--- kind
choice
--- question
Do real programmers make mistakes?
--- right
Yes, all the time. Fixing them is part of the job
--- wrong
Never
Only on their first day
```

## Build your own things!

The best way to learn now is to **make stuff**:

- A button that tells jokes
- A quiz about your favourite animal
- A rock, paper, scissors game
- A to-do list that remembers
- A website about your hobby

```quiz
--- kind
choice
--- question
What is a good first project?
--- right
A small quiz or game about something you love
--- wrong
A copy of a giant game
Nothing until you know everything
```

```quiz
--- kind
choice
--- question
Your project feels too big. What do you do?
--- right
Do one small step at a time
--- wrong
Stop forever
Start ten new projects
```

## What to learn next

| Next | It's for… |
| --- | --- |
| **HTML & CSS** | making pages look awesome |
| **React** | building big apps |
| **Games** | making your own games |

Keep coding a little bit every day. You've got this! 💪

```exercise
--- title
Fix the spelling
--- case
The console says it can't find a name: there's a typo! Fix it so it shows `Hello, Sam`.
--- steps
1. The name has a typo. Fix `playername` so it shows `Hello, Sam`.
--- starter
const playerName = "Sam";
console.log("Hello, " + playername);
--- tests
test('The console shows "Hello, Sam"', () => expect(logged()).toEqual(["Hello, Sam"]));
--- hint
Capital N: `playerName`.
--- solution
const playerName = "Sam";
console.log("Hello, " + playerName);
```

```exercise
--- title
Fix the method
--- case
The console says something "is not a function". Check the capital letters in the method name and fix it.
--- steps
1. Change `toUppercase` to `toUpperCase` (capital C).
--- starter
console.log("winner".toUppercase());
--- tests
test("The console shows WINNER", () => expect(logged()).toEqual(["WINNER"]));
--- hint
`toUpperCase()`
--- solution
console.log("winner".toUpperCase());
```

```exercise
--- title
Fix the bracket
--- case
This code won't start, because a closing bracket is missing. Fix it so it shows `1`, `2`, `3`.
--- steps
1. Add the missing `}` at the end.
--- starter
for (let i = 1; i <= 3; i++) {
  console.log(i);
--- tests
test("The console shows 1, 2, 3", () => expect(logged()).toEqual(["1", "2", "3"]));
--- hint
Every `{` needs a `}`.
--- solution
for (let i = 1; i <= 3; i++) {
  console.log(i);
}
```

```exercise
--- title
Fix the last one
--- case
This should show the last player, `Cleo`, but it shows `undefined`. Lists start counting at 0. Fix it!
--- steps
1. This shows `undefined`. Change `players.length` to `players.length - 1` so it shows `Cleo`.
--- starter
const players = ["Ana", "Ben", "Cleo"];
console.log(players[players.length]);
--- tests
test("The console shows Cleo", () => expect(logged()).toEqual(["Cleo"]));
--- hint
`players[players.length - 1]`
--- solution
const players = ["Ana", "Ben", "Cleo"];
console.log(players[players.length - 1]);
```

```exercise
--- title
Nice words button
--- case
A nice-words button! Put 3 nice messages in `words`. When `#btn` is clicked, show the first one in `#out`.
--- steps
1. Make `words` with 3 nice messages.
2. When `#btn` is clicked, show `words[0]` in `#out`.
--- starter

--- tests
test("Clicking shows the first message", () => { document.querySelector("#btn").click(); expect(document.querySelector("#out").innerText).toBe(words[0]); });
--- hint
`document.querySelector("#out").innerText = words[0];` inside the click.
--- solution
const words = ["You're awesome!", "Great job!", "Keep going!"];
document.querySelector("#btn").addEventListener("click", () => {
  document.querySelector("#out").innerText = words[0];
});
--- html
<button id="btn">💖</button>
<p id="out"></p>
```

```exercise
--- title
Challenge: random nice words
--- case
A random nice-words button! Put 3 nice messages in `words`. When `#btn` is clicked, use `Math.random` to show a **random** one in `#out`.
--- steps
1. Make `words` with 3 nice messages.
2. When `#btn` is clicked, pick a **random** one:
3. `const i = Math.floor(Math.random() * words.length);`
4. Show `words[i]` in `#out`.
--- starter

--- tests
test("Clicking shows one of your messages", () => { document.querySelector("#btn").click(); check(Array.isArray(words) && words.includes(document.querySelector("#out").innerText), "Show one of the messages from words in #out."); });
test("You used Math.random", () => check(source().includes("Math.random"), "Pick a random index with Math.random()."));
--- hint
Put step 3 and step 4 **inside** the click.
--- solution
const words = ["You're awesome!", "Great job!", "Keep going!"];
document.querySelector("#btn").addEventListener("click", () => {
  const i = Math.floor(Math.random() * words.length);
  document.querySelector("#out").innerText = words[i];
});
--- html
<button id="btn">💖</button>
<p id="out"></p>
```

```quiz
--- kind
choice
--- question
Which helps you save your code and share it online?
--- right
Git and GitHub
--- wrong
A calculator
A printer
```

```quiz
--- kind
choice
--- question
Where can you look up JavaScript words?
--- right
MDN Web Docs
--- wrong
A cookbook
Your bookmarks
```
