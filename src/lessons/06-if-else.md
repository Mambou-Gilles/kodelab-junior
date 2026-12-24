---
number: 6
title: If / Else Decisions
tagline: Teaching your code how to make choices.
status: full
minutes: 50
---

The card shows a robot at a fork in the road. If something is true, it goes one way. If not, it goes the other. Until now, your code ran every line from top to bottom. With `if` and `else`, your code can **decide**: buy the potion or not, game over or keep playing, right answer or wrong. Almost every program makes decisions like this.

## The `if` statement

An `if` runs some code **only when a condition is true**. A condition is a question with a `true` or `false` answer, like "do I have at least 10 coins?"

```
if (condition) {
  // runs only when the condition is true
}
```

The condition goes in round brackets `( )`. The code to run goes in curly braces `{ }`. That code is called a **block**.

```js run
const coins = 12;

if (coins >= 10) {
  console.log("You can buy a potion!");
}
console.log("Shop closed."); // this always runs
```

Change `coins` to `5` and run it in your head: the first message is skipped, but `"Shop closed."` still prints, because it's outside the block.

```quiz
--- kind
output
--- question
What does this print?
--- code
let age = 15;
if (age >= 18) {
  console.log("Vote");
}
console.log("Done");
--- right
`Done`
--- wrong
`Vote` then `Done`
`Vote`
--- why
15 >= 18 is false, so the code inside the `if` is skipped.
```

```quiz
--- kind
fill
--- question
Fill in the missing word.
--- code
___ (score > 100) {
  console.log("New record!");
}
--- right
`if`
--- wrong
`when`
`else`
```

## Comparing values

Conditions usually compare two values. These operators always give `true` or `false`:

| Operator | Means | Example | Result |
| --- | --- | --- | --- |
| `>` | greater than | `8 > 3` | `true` |
| `<` | less than | `8 < 3` | `false` |
| `>=` | greater than or equal | `5 >= 5` | `true` |
| `<=` | less than or equal | `4 <= 3` | `false` |
| `===` | exactly equal | `"cat" === "cat"` | `true` |
| `!==` | not equal | `3 !== 4` | `true` |

`=` and `===` are different! One `=` **puts** a value in a variable. Three `===` **asks** whether two values are the same.

```try
--- title
Can I ride?
--- steps
1. Create `height` holding `130`.
2. Write an `if` that prints `"You can ride!"` when `height` is **at least** `120`.
--- starter

--- tests
test('The console prints "You can ride!"', () => expect(logged()).toEqual(["You can ride!"]));
test("You used if with >= 120", () => check(/if\s*\(\s*height\s*>=\s*120\s*\)/.test(source()), "Write if (height >= 120) { ... }"));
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
What does this print?
--- code
console.log(5 !== 5, 4 <= 4);
--- right
`false true`
--- wrong
`true true`
`false false`
--- why
`!==` means "not equal": 5 is equal to 5, so it's false. 4 is "less than or equal to" 4, so true.
```

## `else`: the backup plan

`else` runs when the condition is **false**. Exactly one of the two blocks runs, never both.

```js run
const coins = 12;

if (coins >= 10) {
  console.log("Buy Potion! 🧪");
} else {
  console.log("Not enough coins!");
}
```

This is the card's example.

```try
--- title
Pass or try again
--- steps
1. Create `score` holding `45`.
2. If `score` is `50` or more, print `"Pass"`.
3. Otherwise, print `"Try again"`.
--- starter

--- tests
test('The console prints "Try again"', () => expect(logged()).toEqual(["Try again"]));
test("You used if and else", () => check(source().includes("if") && source().includes("else"), "Use if (...) { } else { }"));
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
What does this print?
--- code
let time = "evening";
if (time === "morning") {
  console.log("good morning");
} else {
  console.log("hello");
}
--- right
`hello`
--- wrong
`good morning`
`good morning` then `hello`
--- why
The condition is false, so the `else` block runs.
```

## `else if`: more than two choices

Sometimes there are three or more paths. Add `else if` in the middle. JavaScript checks each condition **from top to bottom** and runs the **first** one that's true, then skips the rest.

```js run
const score = 72;

if (score >= 80) {
  console.log("Gold medal");
} else if (score >= 60) {
  console.log("Silver medal");
} else if (score >= 40) {
  console.log("Bronze medal");
} else {
  console.log("Keep practising");
}
```

72 isn't 80 or more, but it is 60 or more, so it prints `Silver medal` and stops. Order matters: if you checked `score >= 40` first, a score of 90 would get bronze!

```try
--- title
Weather words
--- steps
1. Create `temp` holding `18`.
2. If `temp` is above `25`, print `"Hot"`.
3. Else if `temp` is above `15`, print `"Warm"`.
4. Otherwise print `"Cold"`.
--- starter

--- tests
test('The console prints "Warm"', () => expect(logged()).toEqual(["Warm"]));
test("You used else if", () => check(source().includes("else if"), "Add an else if in the middle."));
--- hint
`if (temp > 25) { ... } else if (temp > 15) { ... } else { ... }`
--- solution
const temp = 18;
if (temp > 25) {
  console.log("Hot");
} else if (temp > 15) {
  console.log("Warm");
} else {
  console.log("Cold");
}
```

```quiz
--- kind
output
--- question
What does this print?
--- code
let score = 65;
if (score >= 90) {
  console.log("A");
} else if (score >= 60) {
  console.log("B");
} else if (score >= 30) {
  console.log("C");
} else {
  console.log("D");
}
--- right
`B`
--- wrong
`C`
`B` then `C`
--- why
Checks go in order. The first true one runs, and the rest are skipped.
```

## `===` or `==`?

The card shows `==` and `!=`. They work, but they quietly **convert** types before comparing. That causes surprises:

```js run
console.log("5" == 5);  // true, even though one is text!
console.log("5" === 5); // false: a string is not a number
console.log(0 == "");   // true, very confusing
console.log(0 === "");  // false
```

The strict versions, `===` and `!==`, compare the value **and** the type. Always use them. You'll avoid a whole family of sneaky bugs.

```quiz
--- kind
output
--- question
What does this print?
--- code
console.log(1 == "1", 1 === "1");
--- right
`true false`
--- wrong
`true true`
`false false`
--- why
`==` changes the types before comparing. `===` doesn't, which is safer.
```

```quiz
--- kind
choice
--- question
Which should you use to compare values in your code?
--- right
`===`
--- wrong
`==`
`=`
--- why
`=` puts a value in a variable. `===` compares, including the type.
```

## Combining conditions: and, or, not

| Operator | Name | True when… |
| --- | --- | --- |
| `&&` | and | **both** sides are true |
| `\|\|` | or | **at least one** side is true |
| `!` | not | flips true to false, and false to true |

```js run
const age = 12;
const hasTicket = true;

if (age >= 10 && hasTicket) {
  console.log("Enjoy the film!");
}

const day = "Saturday";
if (day === "Saturday" || day === "Sunday") {
  console.log("Weekend!");
}

const isRaining = false;
if (!isRaining) {
  console.log("Let's play outside");
}
```

```try
--- title
Level up
--- steps
1. Create `xp` holding `150` and `bossBeaten` holding `true`.
2. If `xp` is at least `100` **and** `bossBeaten` is true, print `"Level up!"`.
3. Otherwise print `"Keep going"`.
--- starter

--- tests
test('The console prints "Level up!"', () => expect(logged()).toEqual(["Level up!"]));
test("You used &&", () => check(source().includes("&&"), "Join the two conditions with &&"));
--- hint
`if (xp >= 100 && bossBeaten) { ... } else { ... }`
--- solution
const xp = 150;
const bossBeaten = true;
if (xp >= 100 && bossBeaten) {
  console.log("Level up!");
} else {
  console.log("Keep going");
}
```

```quiz
--- kind
output
--- question
What does this print?
--- code
let hours = 4;
if (hours > 2 && hours < 8) {
  console.log("sleep");
}
console.log("It's now " + hours);
--- right
`sleep` then `It's now 4`
--- wrong
`It's now 4`
`sleep`
--- why
4 is more than 2 **and** less than 8, so both parts are true.
```

```quiz
--- kind
output
--- question
What does this print?
--- code
let rainy = false;
let cold = true;
console.log(rainy || cold, !cold);
--- right
`true false`
--- wrong
`false false`
`true true`
--- why
`||` is true if either side is true. `!` flips true to false.
```

## `switch`: many exact matches

When you compare **one** value against many exact options, `switch` can be tidier than a long `else if` chain:

```js run
const choice = "b";

switch (choice) {
  case "a":
    console.log("You chose the sword");
    break;
  case "b":
    console.log("You chose the shield");
    break;
  default:
    console.log("Pick a, or b");
}
```

Each `case` is one possible value. `break` stops there; without it, JavaScript keeps running into the next case. `default` is like `else`: it runs when nothing matched.

```quiz
--- kind
output
--- question
What does this print?
--- code
let day = "Sat";
switch (day) {
  case "Sat":
  case "Sun":
    console.log("Weekend");
    break;
  default:
    console.log("School day");
}
--- right
`Weekend`
--- wrong
`School day`
`Weekend` then `School day`
--- why
"Sat" matches and runs until the `break`.
```

```quiz
--- kind
choice
--- question
What does this `switch` need so only one case runs?
--- code
switch (score) {
  case 1: status = "lose";
  case 2: status = "draw";
  default: status = "replay";
}
--- right
`break` after each case
--- wrong
An `else`
Another `switch`
--- why
Without `break`, the code falls through into the next cases.
```

## Common mistakes

**1. One `=` in a condition.** `if (score = 10)` puts 10 into score! Compare with `===`.

**2. A semicolon after the condition.** `if (x > 5); { ... }` ends the `if` right there, so the block always runs.

**3. Wrong `else if` order.** Check the biggest or most specific condition first.

**4. Forgetting `break` in a switch.** The next case runs too.

**5. Writing `else` with a condition.** `else (x < 5)` is an error. Use `else if (x < 5)`.

**6. `if (x > 5 && < 10)`.** Each side needs its own full comparison: `x > 5 && x < 10`.

```quiz
--- kind
choice
--- question
Why does this always say "Hi Sam"?
--- code
if (name = "Sam") { console.log("Hi Sam"); }
--- right
It uses `=` (put in) instead of `===` (compare)
--- wrong
`if` can't check text
The brackets should be square
--- why
`name = "Sam"` puts "Sam" into `name`, and that counts as true.
```

## Recap

- `if (condition) { }` runs a block only when the condition is true.
- `else` is the backup plan; `else if` adds more choices, checked top to bottom.
- Compare with `>`, `<`, `>=`, `<=`, `===` and `!==`. Prefer `===` over `==`.
- Combine with `&&` (and), `||` (or) and `!` (not).
- `switch` compares one value against many exact cases.

```exercise
--- title
Big number
--- case
A number game says "Big" for big numbers. Store `42` in `number`, and if `number` is greater than `10`, print `"Big"`.
--- steps
1. Create `number` holding `42`.
2. If `number` is greater than `10`, print `"Big"`.
--- starter

--- tests
test('The console prints "Big"', () => expect(logged()).toEqual(["Big"]));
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
Even or odd
--- case
A board game moves forward on even rolls and back on odd ones. Store `7` in `n`. If `n % 2` is exactly (`===`) `0`, print `"Even"`; otherwise print `"Odd"`.
--- steps
1. Create `n` holding `7`.
2. If `n % 2` is `0`, print `"Even"`. Otherwise print `"Odd"`.
--- starter

--- tests
test('The console prints "Odd"', () => expect(logged()).toEqual(["Odd"]));
test("You used % and ===", () => check(source().includes("%") && source().includes("==="), "Use if (n % 2 === 0)"));
--- hint
Remember `%` from Topic 4: `n % 2 === 0` means even.
--- solution
const n = 7;
if (n % 2 === 0) {
  console.log("Even");
} else {
  console.log("Odd");
}
```

```exercise
--- title
Fix the equals
--- case
This quiz code should print `"Correct!"` only when the answer is 4, but it always says correct because of one small mistake in the condition: it stores a value instead of comparing. Fix only that, so it checks `answer === 4`. With `answer` as 5, the console must show `"Wrong"`.
--- prompt
This code should print `"Correct!"` only when the answer is 4, but it has a mistake.
--- steps
1. Fix the condition so it compares, instead of storing a value.
2. Change nothing else. With `answer` as 5, it should print `"Wrong"`.
--- starter
let answer = 5;
if (answer = 4) {
  console.log("Correct!");
} else {
  console.log("Wrong");
}
--- tests
test('The console prints "Wrong"', () => expect(logged()).toEqual(["Wrong"]));
test("You compared with ===", () => check(source().includes("answer === 4"), "Write answer === 4"));
--- hint
One `=` stores a value. Three `===` compare.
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
Password check
--- case
A secret clubhouse door opens with a password. Store `"open123"` in `password`. If it is exactly (`===`) `"open123"`, print `"Welcome"`; otherwise print `"Locked"`.
--- steps
1. Create `password` holding `"open123"`.
2. If `password` is exactly `"open123"`, print `"Welcome"`. Otherwise print `"Locked"`.
--- starter

--- tests
test('The console prints "Welcome"', () => expect(logged()).toEqual(["Welcome"]));
test("You used ===", () => check(source().includes("==="), "Compare with ==="));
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
Grade calculator
--- case
A teacher needs a grade for a `mark` of `67`. The school's rules: 80 or more is `"A"`, 60 or more is `"B"`, 40 or more is `"C"`, and anything lower is `"F"`. Print the right grade.
--- steps
1. Create `mark` holding `67`.
2. Print `"A"` for 80 or more, `"B"` for 60 or more, `"C"` for 40 or more, and `"F"` for anything lower.
--- starter

--- tests
test('The console prints "B"', () => expect(logged()).toEqual(["B"]));
test("You used else if", () => check((source().match(/else if/g) || []).length >= 2, "Use else if for each middle grade."));
--- hint
Start with the highest grade: `if (mark >= 80) ... else if (mark >= 60) ...`
--- solution
const mark = 67;
if (mark >= 80) {
  console.log("A");
} else if (mark >= 60) {
  console.log("B");
} else if (mark >= 40) {
  console.log("C");
} else {
  console.log("F");
}
```

```exercise
--- title
Fix the order
--- case
A player scored 95, which should win `"Gold"`, but this code prints `"Bronze"`. Read the checks carefully: they are in the wrong order. Reorder them so the biggest check comes first and each score gets the right medal.
--- prompt
A score of 95 should get `"Gold"`, but this prints `"Bronze"`. The checks are in the wrong order.
--- steps
1. Reorder the checks so the biggest one comes first.
--- starter
const score = 95;
if (score >= 50) {
  console.log("Bronze");
} else if (score >= 70) {
  console.log("Silver");
} else if (score >= 90) {
  console.log("Gold");
}
--- tests
test('The console prints "Gold"', () => expect(logged()).toEqual(["Gold"]));
--- hint
Check `score >= 90` first, then 70, then 50.
--- solution
const score = 95;
if (score >= 90) {
  console.log("Gold");
} else if (score >= 70) {
  console.log("Silver");
} else if (score >= 50) {
  console.log("Bronze");
}
```

```exercise
--- title
Weekend checker
--- case
A family app decides if today is a school day. Store `"Sunday"` in `day`. If `day` is `"Saturday"` or (`||`) `"Sunday"`, print `"Weekend"`; otherwise print `"School day"`.
--- steps
1. Create `day` holding `"Sunday"`.
2. If `day` is `"Saturday"` **or** `"Sunday"`, print `"Weekend"`. Otherwise print `"School day"`.
--- starter

--- tests
test('The console prints "Weekend"', () => expect(logged()).toEqual(["Weekend"]));
test("You used ||", () => check(source().includes("||"), "Join the two checks with ||"));
--- hint
`if (day === "Saturday" || day === "Sunday")`
--- solution
const day = "Sunday";
if (day === "Saturday" || day === "Sunday") {
  console.log("Weekend");
} else {
  console.log("School day");
}
```

```exercise
--- title
Between two numbers
--- case
A youth club only lets teenagers in. Store `13` in `age`. If `age` is at least `13` and (`&&`) at most `19`, print `"Teenager"`; otherwise print `"Not a teenager"`.
--- steps
1. Create `age` holding `13`.
2. If `age` is at least `13` **and** at most `19`, print `"Teenager"`. Otherwise print `"Not a teenager"`.
--- starter

--- tests
test('The console prints "Teenager"', () => expect(logged()).toEqual(["Teenager"]));
test("You used &&", () => check(source().includes("&&"), "Use age >= 13 && age <= 19"));
--- hint
Each side needs its own comparison: `age >= 13 && age <= 19`.
--- solution
const age = 13;
if (age >= 13 && age <= 19) {
  console.log("Teenager");
} else {
  console.log("Not a teenager");
}
```

```exercise
--- title
Menu with switch
--- case
A canteen kiosk shows food by number. Store `2` in `pick` and use `switch`: `1` shows `"Pizza"`, `2` shows `"Pasta"`, and any other number shows `"Unknown"` (the `default`). Each choice must stop after printing, so remember `break`.
--- steps
1. Create `pick` holding `2`.
2. Use `switch`: case `1` prints `"Pizza"`, case `2` prints `"Pasta"`, and `default` prints `"Unknown"`.
3. Don't forget `break`.
--- starter

--- tests
test('The console prints "Pasta"', () => expect(logged()).toEqual(["Pasta"]));
test("You used switch and break", () => check(source().includes("switch") && source().includes("break"), "Use switch (pick) { case 1: ... break; }"));
--- hint
`case 2:` then `console.log("Pasta");` then `break;`
--- solution
const pick = 2;
switch (pick) {
  case 1:
    console.log("Pizza");
    break;
  case 2:
    console.log("Pasta");
    break;
  default:
    console.log("Unknown");
}
```

```exercise
--- title
Challenge: game over check
--- case
Your game's end screen depends on three things: `lives` is `0`, `score` is `1200` and `highScore` is `1000`. When the player has no lives left, show `"Game over"`, and if they also beat the high score, show `"New high score!"` as well. If they still have lives, show `"Keep playing"` instead.
--- steps
1. Create `lives` holding `0`, `score` holding `1200` and `highScore` holding `1000`.
2. If `lives` is `0`, print `"Game over"`. Then, inside that same block, if `score` beats `highScore`, also print `"New high score!"`.
3. Otherwise (lives left) print `"Keep playing"`.
--- starter

--- tests
test('The console prints "Game over", then "New high score!"', () => expect(logged()).toEqual(["Game over", "New high score!"]));
test("You put an if inside another if", () => check((source().match(/if\s*\(/g) || []).length >= 2, "Write a second if inside the first block."));
--- hint
An `if` can go inside another `if` block. Check `score > highScore` inside.
--- solution
const lives = 0;
const score = 1200;
const highScore = 1000;
if (lives === 0) {
  console.log("Game over");
  if (score > highScore) {
    console.log("New high score!");
  }
} else {
  console.log("Keep playing");
}
```
