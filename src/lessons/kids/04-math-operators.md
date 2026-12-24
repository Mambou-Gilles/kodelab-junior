---
number: 4
title: Math & Operators
tagline: Do sums, find leftovers and roll dice.
status: full
minutes: 15
---

Games use maths all the time: scores, coins, timers. Let's turn JavaScript into a calculator!

## The four sums

| Sign | Means | Example | Answer |
| --- | --- | --- | --- |
| `+` | add | `10 + 5` | `15` |
| `-` | take away | `10 - 3` | `7` |
| `*` | times | `4 * 2` | `8` |
| `/` | divide | `20 / 4` | `5` |

```js run
const width = 8;
const height = 5;
console.log(width * height);
```

```try
--- title
Pocket money
--- steps
1. Make `weekly` with `50` inside.
2. Make `weeks` with `6` inside.
3. Show `weekly * weeks`. It should be `300`.
--- starter

--- tests
test("The console shows 300", () => expect(logged()).toEqual(["300"]));
test("You used weekly * weeks", () => check(/weekly\s*\*\s*weeks/.test(source()), "Multiply the two boxes: weekly * weeks"));
--- hint
`console.log(weekly * weeks);`
--- solution
const weekly = 50;
const weeks = 6;
console.log(weekly * weeks);
```

```quiz
--- kind
output
--- question
What does this show?
--- code
console.log(3 * 5);
--- right
`15`
--- wrong
`8`
`35`
```

## Brackets go first

Times and divide happen **before** plus and minus. Use brackets `( )` to do something first.

```js run
console.log(2 + 3 * 4);
console.log((2 + 3) * 4);
```

```quiz
--- kind
output
--- question
What does this show?
--- code
console.log((1 + 2) * 3);
--- right
`9`
--- wrong
`7`
`6`
```

```quiz
--- kind
output
--- question
What does this show?
--- code
console.log(1 + 2 * 3);
--- right
`7`
--- wrong
`9`
`6`
```

## Leftovers: `%`

`%` gives the **leftover** after dividing. 10 sweets for 3 friends: each gets 3, and **1** is left over.

```js run
console.log(10 % 3);
```

Tip: if `number % 2` is `0`, the number is **even**!

```try
--- title
Share the sweets
--- steps
1. There are `23` sweets and `5` friends.
2. Show how many sweets are left over. Use `%`.
--- starter

--- tests
test("The console shows 3", () => expect(logged()).toEqual(["3"]));
test("You used %", () => check(source().includes("%"), "Use 23 % 5"));
--- hint
`console.log(23 % 5);`
--- solution
console.log(23 % 5);
```

```quiz
--- kind
output
--- question
What does this show?
--- code
console.log(7 % 2);
--- right
`1`
--- wrong
`3`
`3.5`
```

## Shortcuts

| Shortcut | Means |
| --- | --- |
| `score += 10` | add 10 |
| `score -= 10` | take away 10 |
| `score++` | add 1 |
| `score--` | take away 1 |

```js run
let score = 0;
score += 50;
score++;
console.log(score);
```

```try
--- title
Power-ups
--- steps
1. `health` starts at `100`.
2. Use `-=` to take away `30`.
3. Use `+=` to add `10`.
4. Show `health`. It should be `80`.
--- starter
let health = 100;

--- tests
test("health ends up as 80", () => expect(health).toBe(80));
test("You used -= and +=", () => check(source().includes("-=") && source().includes("+="), "Use health -= 30; and health += 10;"));
--- hint
`health -= 30;` then `health += 10;`
--- solution
let health = 100;
health -= 30;
health += 10;
console.log(health);
```

```quiz
--- kind
output
--- question
What does this show?
--- code
let coins = 5;
coins += 3;
console.log(coins);
--- right
`8`
--- wrong
`5`
`3`
```

## Glue words together

`+` with words **glues** them. Add spaces yourself!

```js run
const name = "Kai";
console.log("Hello " + name);
console.log("Level " + 5);
```

```quiz
--- kind
output
--- question
What does this show?
--- code
console.log("Hi " + "Sam");
--- right
`Hi Sam`
--- wrong
`HiSam`
`Hi + Sam`
```

## Roll a dice 🎲

`Math.random()` makes a random number. This recipe gives a dice roll from 1 to 6:

```js run
const roll = Math.floor(Math.random() * 6) + 1;
console.log("You rolled", roll);
```

Press **Run example** a few times. You get a different number each time!

```quiz
--- kind
choice
--- question
Which gives a dice number from 1 to 6?
--- right
`Math.floor(Math.random() * 6) + 1`
--- wrong
`Math.random(6)`
`6 + 1`
```

```quiz
--- kind
choice
--- question
Does `Math.random()` give the same number every time?
--- right
No, a new number each time
--- wrong
Yes, always the same
Only on Mondays
```

## What you learned

- `+ - * /` do sums. Brackets go first.
- `%` finds the leftover.
- `+=`, `-=`, `++`, `--` are shortcuts.
- `+` glues words together.
- `Math.floor(Math.random() * 6) + 1` rolls a dice.

```exercise
--- title
Add it up
--- case
Two classes go on a trip: 15 kids and 27 kids. Put `15 + 27` in `total` and show it.
--- steps
1. Make `total` with `15 + 27` inside.
2. Show `total`.
--- starter

--- tests
test("total is 42", () => expect(total).toBe(42));
test("You wrote 15 + 27", () => check(/15\s*\+\s*27/.test(source()), "Write 15 + 27, not the answer."));
--- hint
`const total = 15 + 27;`
--- solution
const total = 15 + 27;
console.log(total);
```

```exercise
--- title
Brackets first
--- case
You get 10 points plus 5 bonus points, and then it all doubles! Put it in `result`: it should be `30`. Brackets help!
--- steps
1. Make `result`: add `10 + 5` first, then times `2`.
2. `result` should be `30`.
--- starter

--- tests
test("result is 30", () => expect(result).toBe(30));
test("You used brackets", () => check(source().includes("("), "Put brackets around 10 + 5."));
--- hint
`const result = (10 + 5) * 2;`
--- solution
const result = (10 + 5) * 2;
```

```exercise
--- title
Even or odd?
--- case
Is a number odd or even? Check the leftovers: show `14 % 2`, then `9 % 2`. You'll see `0` and `1`.
--- steps
1. Show `14 % 2`.
2. Show `9 % 2`.
3. You'll see `0` (even) and `1` (odd).
--- starter

--- tests
test("The console shows 0, then 1", () => expect(logged()).toEqual(["0", "1"]));
test("You used %", () => check((source().match(/%/g) || []).length >= 2, "Use % two times."));
--- hint
`console.log(14 % 2);` and `console.log(9 % 2);`
--- solution
console.log(14 % 2);
console.log(9 % 2);
```

```exercise
--- title
Shortcut fun
--- case
Your `points` start at `10`. Add `5` with `+=`, then add `1` with `++`. `points` should be `16`.
--- steps
1. `points` starts at `10`.
2. Add `5` with `+=`.
3. Add `1` with `++`.
4. `points` should be `16`.
--- starter
let points = 10;

--- tests
test("points ends up as 16", () => expect(points).toBe(16));
test("You used += and ++", () => check(source().includes("+=") && source().includes("++"), "Use points += 5; and points++;"));
--- hint
`points += 5;` then `points++;`
--- solution
let points = 10;
points += 5;
points++;
```

```exercise
--- title
Name tag
--- case
Make a name tag! Keep `"Ada"` in `name`, then make `tag` say `Hi, I am Ada` by gluing words and `name` together. Show `tag`.
--- steps
1. Make `name` with `"Ada"` inside.
2. Make `tag` that says `Hi, I am Ada`. Glue `"Hi, I am "` and `name` with `+`.
3. Show `tag`.
--- starter

--- tests
test('tag says "Hi, I am Ada"', () => expect(tag).toBe("Hi, I am Ada"));
test("You glued with +", () => check(/\+\s*name/.test(source()), 'Use "Hi, I am " + name'));
test("The console shows the tag", () => expect(logged()).toEqual(["Hi, I am Ada"]));
--- hint
`const tag = "Hi, I am " + name;` Don't forget the space before the last quote.
--- solution
const name = "Ada";
const tag = "Hi, I am " + name;
console.log(tag);
```

```exercise
--- title
Challenge: roll the dice
--- case
Make a dice for a board game! Put a random number from **1 to 6** in `roll`, using `Math.random()` and `Math.floor`, and show `roll`.
--- steps
1. Make `roll` with a random number from **1 to 6**.
2. Use the dice recipe from the lesson.
3. Show `roll`.
--- starter

--- tests
test("roll is a whole number from 1 to 6", () => check(Number.isInteger(roll) && roll >= 1 && roll <= 6, "roll must be a whole number from 1 to 6."));
test("You used the dice recipe", () => check(source().includes("Math.random()") && source().includes("Math.floor("), "Use Math.floor(Math.random() * 6) + 1"));
--- hint
`const roll = Math.floor(Math.random() * 6) + 1;`
--- solution
const roll = Math.floor(Math.random() * 6) + 1;
console.log(roll);
```
