---
number: 3
title: Data Types
tagline: Words, numbers, and yes or no.
status: full
minutes: 15
---

There are different **kinds** of values. JavaScript treats each kind in its own way. These kinds are called **data types**.

## Words: strings

Words go inside **quotes**. JavaScript calls them **strings**.

```js run
const pet = "Sparky";
const food = 'pizza';
console.log(pet);
console.log(food);
```

You can use `"double"` or `'single'` quotes. Just start and end with the same kind.

```quiz
--- kind
choice
--- question
Which one is a string (words)?
--- right
`"hello"`
--- wrong
`hello`
`5`
--- why
Strings have quotes.
```

## Numbers

Numbers have **no quotes**. They can be whole, have a dot, or be negative.

```js run
const age = 12;
const price = 9.99;
const cold = -4;
console.log(age, price, cold);
```

```quiz
--- kind
choice
--- question
Which one is a number?
--- right
`12`
--- wrong
`"12"`
`twelve`
```

## Yes or no: booleans

A **boolean** is `true` or `false`. Like a light switch: on or off. No quotes!

```js run
const isGameOver = false;
const hasKey = true;
console.log(hasKey);
```

```try
--- title
One of each
--- steps
1. Make `hero` with the string `"Luna"`.
2. Make `power` with the number `75`.
3. Make `canFly` with the boolean `true`.
--- starter

--- tests
test('hero is the string "Luna"', () => expect(hero).toBe("Luna"));
test("power is the number 75", () => expect(power).toBe(75));
test("canFly is the boolean true", () => expect(canFly).toBe(true));
--- hint
Only the string needs quotes: `const power = 75;` and `const canFly = true;`
--- solution
const hero = "Luna";
const power = 75;
const canFly = true;
```

```quiz
--- kind
output
--- question
What does this show?
--- code
console.log(5 > 2);
--- right
`true`
--- wrong
`false`
`5 > 2`
```

## What kind is it?

`typeof` tells you the kind of a value.

```js run
console.log(typeof "hello");
console.log(typeof 42);
console.log(typeof true);
```

```try
--- title
Type detective
--- steps
1. Show the type of `"cat"`.
2. Show the type of `7`.
--- starter

--- tests
test("The console shows string, then number", () => expect(logged()).toEqual(["string", "number"]));
test("You used typeof", () => check((source().match(/typeof/g) || []).length >= 2, 'Use typeof twice, like console.log(typeof "cat");'));
--- hint
`console.log(typeof "cat");` and `console.log(typeof 7);`
--- solution
console.log(typeof "cat");
console.log(typeof 7);
```

```quiz
--- kind
output
--- question
What does this show?
--- code
console.log(typeof 7);
--- right
`number`
--- wrong
`string`
`7`
```

## Watch out: "5" is not 5

`"5"` with quotes is a **string**. `5` without quotes is a **number**.

When you use `+` with a string, JavaScript **glues** them together instead of adding!

```js run
console.log(5 + 5);
console.log("5" + 5);
```

To turn a string into a number, use `Number()`:

```js run
const text = "5";
console.log(Number(text) + 5);
```

```try
--- title
Fix the sum
--- steps
1. `a` and `b` are strings, so `a + b` glues them: `"1525"`.
2. Use `Number()` so `total` is the number `40`.
--- starter
const a = "15";
const b = "25";
const total = a + b;
console.log(total);
--- tests
test("total is the number 40", () => expect(total).toBe(40));
--- hint
`const total = Number(a) + Number(b);`
--- solution
const a = "15";
const b = "25";
const total = Number(a) + Number(b);
console.log(total);
```

```quiz
--- kind
output
--- question
What does this show?
--- code
console.log("5" + 5);
--- right
`55`
--- wrong
`10`
`5`
--- why
With words, `+` glues them together.
```

## What you learned

- **Strings** are words in quotes.
- **Numbers** have no quotes.
- **Booleans** are `true` or `false`.
- `typeof` tells you the kind.
- `"5" + 5` glues: `"55"`. Use `Number()` to fix it.

```exercise
--- title
A string
--- case
What's for lunch? Keep the word `"pizza"` in a box called `food`.
--- steps
1. Make `food` with the string `"pizza"`.
--- starter

--- tests
test('food is the string "pizza"', () => expect(food).toBe("pizza"));
--- hint
`const food = "pizza";`
--- solution
const food = "pizza";
```

```exercise
--- title
A number
--- case
It's `23.5` degrees today. Keep that number in `temperature` (a real number, not words).
--- steps
1. Make `temperature` with the number `23.5`.
--- starter

--- tests
test("temperature is the number 23.5", () => { expect(typeof temperature).toBe("number"); expect(temperature).toBe(23.5); });
--- hint
No quotes, and use a dot: `const temperature = 23.5;`
--- solution
const temperature = 23.5;
```

```exercise
--- title
Yes or no
--- case
Is it raining? No, so `isRaining` is `false`. Do you have an umbrella? Yes, so `hasUmbrella` is `true`.
--- steps
1. Make `isRaining` with `false`.
2. Make `hasUmbrella` with `true`.
--- starter

--- tests
test("isRaining is false", () => { expect(typeof isRaining).toBe("boolean"); expect(isRaining).toBe(false); });
test("hasUmbrella is true", () => { expect(typeof hasUmbrella).toBe("boolean"); expect(hasUmbrella).toBe(true); });
--- hint
No quotes: `const isRaining = false;`
--- solution
const isRaining = false;
const hasUmbrella = true;
```

```exercise
--- title
Show the types
--- case
Three boxes `a`, `b` and `c` are ready. What kind of thing is in each? Show the type of `a`, then `b`, then `c`.
--- steps
1. Show the type of `a`, then `b`, then `c`.
--- starter
const a = "hi";
const b = 10;
const c = false;

--- tests
test("The console shows string, number, boolean", () => expect(logged()).toEqual(["string", "number", "boolean"]));
--- hint
`console.log(typeof a);` and the same for `b` and `c`.
--- solution
const a = "hi";
const b = 10;
const c = false;
console.log(typeof a);
console.log(typeof b);
console.log(typeof c);
```

```exercise
--- title
Words to number
--- case
A form gave you `input`, but it's words, not a number. Make `total`: turn `input` into a number, then add `8`. `total` should be `50`.
--- steps
1. `input` is the string `"42"`.
2. Make `total`: turn `input` into a number, then add `8`.
3. `total` should be `50`.
--- starter
const input = "42";

--- tests
test("total is the number 50", () => expect(total).toBe(50));
test("You used Number()", () => check(source().includes("Number("), "Use Number(input)."));
--- hint
`const total = Number(input) + 8;`
--- solution
const input = "42";
const total = Number(input) + 8;
```

```exercise
--- title
Challenge: fix the player
--- case
This player profile is broken! `coins` must be a **number** so the maths works, and `isOnline` must be a **boolean**. When it's fixed, the console shows `105`.
--- steps
1. `coins` should be a **number**, so the maths works.
2. `isOnline` should be a **boolean**.
3. The console should show `105`.
--- starter
const coins = "100";
const isOnline = "true";
console.log(coins + 5);
--- tests
test("coins is the number 100", () => expect(coins).toBe(100));
test("isOnline is the boolean true", () => expect(isOnline).toBe(true));
test("The console shows 105", () => expect(logged()).toEqual(["105"]));
--- hint
Take away the quotes around `100` and around `true`.
--- solution
const coins = 100;
const isOnline = true;
console.log(coins + 5);
```
