---
number: 6
title: If / Else Decisions
tagline: Teach your code to choose.
status: full
minutes: 15
---

Your code can **choose**! `if` something is true, do this. `else`, do that.

## The `if` statement

`if` runs code **only when** the question is true.

```js run
const coins = 12;
if (coins >= 10) {
  console.log("You can buy a potion!");
}
```

| Sign | Means |
| --- | --- |
| `>` | bigger than |
| `<` | smaller than |
| `>=` | bigger or the same |
| `===` | exactly the same |

```try
--- title
Can I ride?
--- steps
1. Make `height` with `130` inside.
2. Type: `if (height >= 120) {`
3. Inside, show `"You can ride!"`. Close with `}`.
--- starter

--- tests
test('The console shows "You can ride!"', () => expect(logged()).toEqual(["You can ride!"]));
test("You used if", () => check(/if\s*\(/.test(source()), "Use if (height >= 120) { ... }"));
--- hint
`if (height >= 120) { console.log("You can ride!"); }`
--- solution
const height = 130;
if (height >= 120) {
  console.log("You can ride!");
}
```

```quiz
--- kind
output
--- question
What does this show?
--- code
let age = 12;
if (age > 10) {
  console.log("Big kid!");
}
--- right
`Big kid!`
--- wrong
Nothing
`age > 10`
```

## `else`: plan B

`else` runs when the question is **false**.

```js run
const coins = 5;
if (coins >= 10) {
  console.log("Buy Potion! 🧪");
} else {
  console.log("Not enough coins!");
}
```

```try
--- title
Pass or try again
--- steps
1. Make `score` with `45` inside.
2. If `score >= 50`, show `"Pass"`.
3. `else`, show `"Try again"`.
--- starter

--- tests
test('The console shows "Try again"', () => expect(logged()).toEqual(["Try again"]));
test("You used else", () => check(source().includes("else"), "Add else { ... }"));
--- hint
`if (score >= 50) { ... } else { ... }`
--- solution
const score = 45;
if (score >= 50) {
  console.log("Pass");
} else {
  console.log("Try again");
}
```

```quiz
--- kind
output
--- question
What does this show?
--- code
let sunny = false;
if (sunny) {
  console.log("Park");
} else {
  console.log("Movies");
}
--- right
`Movies`
--- wrong
`Park`
`Park` then `Movies`
```

## `else if`: more choices

Need 3 choices? Add `else if` in the middle. The **first** true one wins.

```js run
const score = 72;
if (score >= 80) {
  console.log("Gold");
} else if (score >= 60) {
  console.log("Silver");
} else {
  console.log("Bronze");
}
```

```quiz
--- kind
output
--- question
What does this show?
--- code
let score = 50;
if (score > 80) {
  console.log("Gold");
} else if (score > 40) {
  console.log("Silver");
} else {
  console.log("Bronze");
}
--- right
`Silver`
--- wrong
`Gold`
`Bronze`
```

```quiz
--- kind
choice
--- question
In an `if ... else if ... else`, how many blocks run?
--- right
Only one
--- wrong
All of them
Two
```

## And, or

| Sign | Means |
| --- | --- |
| `&&` | **and**: both must be true |
| `\|\|` | **or**: one is enough |

```try
--- title
Weekend!
--- steps
1. Make `day` with `"Sunday"` inside.
2. If `day === "Saturday" || day === "Sunday"`, show `"Weekend"`.
--- starter

--- tests
test('The console shows "Weekend"', () => expect(logged()).toEqual(["Weekend"]));
test("You used ||", () => check(source().includes("||"), "Use || between the two checks."));
--- hint
`if (day === "Saturday" || day === "Sunday") { console.log("Weekend"); }`
--- solution
const day = "Sunday";
if (day === "Saturday" || day === "Sunday") {
  console.log("Weekend");
}
```

```quiz
--- kind
output
--- question
What does this show?
--- code
let hungry = true;
let tired = false;
console.log(hungry && tired);
--- right
`false`
--- wrong
`true`
`hungry`
--- why
`&&` needs both to be true.
```

## What you learned

- `if` runs code when something is true.
- `else` runs when it's false.
- `===` asks "the same?". One `=` puts a value in a box!

```exercise
--- title
Big number
--- case
A number game says "Big" for big numbers. Keep `42` in `number`, and if it's more than `10`, show `"Big"`.
--- steps
1. Make `number` with `42` inside.
2. If `number > 10`, show `"Big"`.
--- starter

--- tests
test('The console shows "Big"', () => expect(logged()).toEqual(["Big"]));
test("You used if", () => check(/if\s*\(/.test(source()), "Use if (number > 10) { ... }"));
--- hint
`if (number > 10) { console.log("Big"); }`
--- solution
const number = 42;
if (number > 10) {
  console.log("Big");
}
```

```exercise
--- title
Password
--- case
The secret door has a password. Keep `"open123"` in `password`. If it's exactly right, show `"Welcome"`; if not, show `"Locked"`.
--- steps
1. Make `password` with `"open123"` inside.
2. If `password === "open123"`, show `"Welcome"`. Else show `"Locked"`.
--- starter

--- tests
test('The console shows "Welcome"', () => expect(logged()).toEqual(["Welcome"]));
--- hint
`if (password === "open123") { ... } else { ... }`
--- solution
const password = "open123";
if (password === "open123") {
  console.log("Welcome");
} else {
  console.log("Locked");
}
```

```exercise
--- title
Too cold
--- case
What should you wear? Keep `5` in `temp`. If it's below `10`, show `"Wear a jacket"`; otherwise show `"T-shirt time"`.
--- steps
1. Make `temp` with `5` inside.
2. If `temp < 10`, show `"Wear a jacket"`. Else show `"T-shirt time"`.
--- starter

--- tests
test('The console shows "Wear a jacket"', () => expect(logged()).toEqual(["Wear a jacket"]));
--- hint
`if (temp < 10) { ... } else { ... }`
--- solution
const temp = 5;
if (temp < 10) {
  console.log("Wear a jacket");
} else {
  console.log("T-shirt time");
}
```

```exercise
--- title
Fix the equals
--- case
This quiz always says correct, because it uses one `=` (which puts a value in a box) instead of comparing. Fix it so it shows `"Wrong"`.
--- steps
1. This code uses one `=`. Change it to `===` so it shows `"Wrong"`.
--- starter
let answer = 5;
if (answer = 4) {
  console.log("Correct!");
} else {
  console.log("Wrong");
}
--- tests
test('The console shows "Wrong"', () => expect(logged()).toEqual(["Wrong"]));
--- hint
Write `answer === 4`.
--- solution
let answer = 5;
if (answer === 4) {
  console.log("Correct!");
} else {
  console.log("Wrong");
}
```

```exercise
--- title
Medals
--- case
Hand out the medals! Keep `65` in `score`. `80` or more wins `"Gold"`, `60` or more wins `"Silver"` (use `else if`), and anything else wins `"Bronze"`.
--- steps
1. Make `score` with `65` inside.
2. If `score >= 80` show `"Gold"`, `else if (score >= 60)` show `"Silver"`, else show `"Bronze"`.
--- starter

--- tests
test('The console shows "Silver"', () => expect(logged()).toEqual(["Silver"]));
test("You used else if", () => check(source().includes("else if"), "Add else if (score >= 60)"));
--- hint
Copy the shape of the medal example above.
--- solution
const score = 65;
if (score >= 80) {
  console.log("Gold");
} else if (score >= 60) {
  console.log("Silver");
} else {
  console.log("Bronze");
}
```

```exercise
--- title
Challenge: film time
--- case
The cinema lets you in if you are at least 10 **and** have a ticket. Keep `12` in `age` and `true` in `hasTicket`. If both are OK (use `&&`), show `"Enjoy the film!"`; otherwise show `"Sorry"`.
--- steps
1. Make `age` with `12` inside and `hasTicket` with `true` inside.
2. If `age >= 10 && hasTicket`, show `"Enjoy the film!"`. Else show `"Sorry"`.
--- starter

--- tests
test('The console shows "Enjoy the film!"', () => expect(logged()).toEqual(["Enjoy the film!"]));
test("You used &&", () => check(source().includes("&&"), "Use && between the two checks."));
--- hint
`if (age >= 10 && hasTicket) { ... } else { ... }`
--- solution
const age = 12;
const hasTicket = true;
if (age >= 10 && hasTicket) {
  console.log("Enjoy the film!");
} else {
  console.log("Sorry");
}
```
