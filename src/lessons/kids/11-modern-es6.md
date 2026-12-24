---
number: 11
title: Modern ES6+ Tricks
tagline: Cool shortcuts for shorter code.
status: full
minutes: 15
---

Modern JavaScript has **shortcuts**. They make your code shorter and easier to read!

## Backticks and `${ }`

Use **backticks** `` ` `` instead of quotes. Put values inside with `${ }`.

```js run
const name = "Alex";
const coins = 15;
console.log(`Hi ${name}, you have ${coins} coins`);
```

No more lots of `+` signs!

```try
--- title
Say hi
--- steps
1. Make `name` with `"Lerato"` inside.
2. Show `` `Hi ${name}!` ``
--- starter

--- tests
test('The console shows "Hi Lerato!"', () => expect(logged()).toEqual(["Hi Lerato!"]));
test("You used ${name}", () => check(source().includes("${name}"), "Use backticks and ${name}"));
--- hint
The backtick key is usually under Esc.
--- solution
const name = "Lerato";
console.log(`Hi ${name}!`);
```

```quiz
--- kind
output
--- question
What does this show?
--- code
let pet = "cat";
console.log(`I love my ${pet}`);
--- right
`I love my cat`
--- wrong
`I love my ${pet}`
`I love my pet`
```

## The one-line if: `? :`

| Part | Means |
| --- | --- |
| `?` | if yes… |
| `:` | if no… |

```js run
const coins = 15;
const msg = coins >= 10 ? "Rich!" : "Save up!";
console.log(msg);
```

```quiz
--- kind
output
--- question
What does this show?
--- code
let age = 8;
console.log(age > 10 ? "big" : "small");
--- right
`small`
--- wrong
`big`
`age`
```

```quiz
--- kind
choice
--- question
In `a ? b : c`, which part runs when `a` is true?
--- right
`b`
--- wrong
`c`
`a`
```

## Arrow functions `=>`

A short way to write a function.

```js run
const add = (a, b) => a + b;
console.log(add(2, 3));
```

```try
--- title
Double it
--- steps
1. Type `const double = n => n * 2;`
2. Show `double(7)`.
--- starter

--- tests
test("The console shows 14", () => expect(logged()).toEqual(["14"]));
test("You used =>", () => check(source().includes("=>"), "Write const double = n => n * 2;"));
--- hint
`console.log(double(7));`
--- solution
const double = n => n * 2;
console.log(double(7));
```

```quiz
--- kind
output
--- question
What does this show?
--- code
const double = (n) => n * 2;
console.log(double(6));
--- right
`12`
--- wrong
`8`
`6`
```

## Spread `...`

Three dots spill out a list. Great for joining lists!

```try
--- title
Fill the bag
--- steps
1. Type `const items = ["Sword", "Shield"];`
2. Type `const bag = [...items, "Potion"];`
3. Show `bag.length`.
--- starter

--- tests
test("The console shows 3", () => expect(logged()).toEqual(["3"]));
test("You used ...", () => check(source().includes("..."), "Use [...items, \"Potion\"]"));
--- hint
`console.log(bag.length);`
--- solution
const items = ["Sword", "Shield"];
const bag = [...items, "Potion"];
console.log(bag.length);
```

```quiz
--- kind
output
--- question
What does this show?
--- code
let a = [1, 2];
console.log([...a, 3]);
--- right
`[1, 2, 3]`
--- wrong
`[1, 2]`
`[3]`
```

## What you learned

- `` `Hi ${name}` `` puts values in text.
- `a ? b : c` is a one-line if.
- `(a, b) => a + b` is a short function.
- `...` spills out a list.

```exercise
--- title
Pet greeting
--- case
Praise the dog! Keep `"Milo"` in `pet`, and show `Good boy, Milo!` using backticks and `${pet}`.
--- steps
1. Make `pet` with `"Milo"` inside.
2. Show `` `Good boy, ${pet}!` ``
--- starter

--- tests
test('The console shows "Good boy, Milo!"', () => expect(logged()).toEqual(["Good boy, Milo!"]));
--- hint
Use backticks, not quotes.
--- solution
const pet = "Milo";
console.log(`Good boy, ${pet}!`);
```

```exercise
--- title
Fix the quotes
--- case
This shows `Score: ${score}` instead of the number, because of the quotes. Fix it so it shows `Score: 90`.
--- steps
1. Change the quotes to backticks so it shows `Score: 90`.
--- starter
const score = 90;
console.log("Score: ${score}");
--- tests
test('The console shows "Score: 90"', () => expect(logged()).toEqual(["Score: 90"]));
--- hint
`` `Score: ${score}` ``
--- solution
const score = 90;
console.log(`Score: ${score}`);
```

```exercise
--- title
Day or night
--- case
Day or night? Keep `21` in `hour`. Using a one-line if (`? :`), show `"Day"` before `18` and `"Night"` otherwise.
--- steps
1. Make `hour` with `21` inside.
2. Show `hour < 18 ? "Day" : "Night"`.
--- starter

--- tests
test("The console shows Night", () => expect(logged()).toEqual(["Night"]));
--- hint
`console.log(hour < 18 ? "Day" : "Night");`
--- solution
const hour = 21;
console.log(hour < 18 ? "Day" : "Night");
```

```exercise
--- title
Triple it
--- case
Make an arrow function (`=>`) `triple` that takes `n` and gives back `n * 3`. Show `triple(5)`.
--- steps
1. Make an arrow function `triple` that takes `n` and gives `n * 3`.
2. Show `triple(5)`.
--- starter

--- tests
test("The console shows 15", () => expect(logged()).toEqual(["15"]));
test("You used =>", () => check(source().includes("=>"), "const triple = n => n * 3;"));
--- hint
`const triple = n => n * 3;`
--- solution
const triple = n => n * 3;
console.log(triple(5));
```

```exercise
--- title
Join the teams
--- case
Two teams join up! `red` is a list with `"Ana"` and `blue` is a list with `"Ben"`. Make `all` with both, using spread, and show how many are in `all`.
--- steps
1. Make `red` with `"Ana"` and `blue` with `"Ben"` (each a list).
2. Make `all` with `[...red, ...blue]`.
3. Show `all.length`.
--- starter

--- tests
test("The console shows 2", () => expect(logged()).toEqual(["2"]));
test("You used ...", () => check(source().includes("..."), "Use [...red, ...blue]"));
--- hint
`const red = ["Ana"];`
--- solution
const red = ["Ana"];
const blue = ["Ben"];
const all = [...red, ...blue];
console.log(all.length);
```

```exercise
--- title
Challenge: shop message
--- case
Can you buy it? Keep `5` in `coins`. Make `msg` say `"Buy!"` if you have `10` or more, otherwise `"Save up!"`, then show `Status:` and the message using backticks.
--- steps
1. Make `coins` with `5` inside.
2. Make `msg` with `coins >= 10 ? "Buy!" : "Save up!"`.
3. Show `` `Status: ${msg}` ``
--- starter

--- tests
test('The console shows "Status: Save up!"', () => expect(logged()).toEqual(["Status: Save up!"]));
--- hint
Two shortcuts in one: `? :` and backticks.
--- solution
const coins = 5;
const msg = coins >= 10 ? "Buy!" : "Save up!";
console.log(`Status: ${msg}`);
```
