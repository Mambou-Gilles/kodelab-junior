---
number: 3
title: Data Types
tagline: The different kinds of values you can store.
status: full
minutes: 40
---

The card shows three kinds of values: **strings** (text in quotes), **numbers** (for counting and maths) and **booleans** (`true` or `false`). These are called **data types**. Knowing a value's type matters, because JavaScript treats each type differently: `5 + 5` is `10`, but `"5" + "5"` is `"55"`!

## Strings: text

A **string** is any text wrapped in quotes. It can be a word, a sentence, a single letter, an emoji, or even empty. The name comes from a "string of characters", like beads on a string.

You can use double quotes `"..."` or single quotes `'...'`. Both work the same, as long as the start and end match.

```js run
const petName = "Sparky";
const greeting = 'Hello there';
const emoji = "🐉";
const empty = "";

console.log(petName);
console.log(greeting);
console.log(emoji);
console.log(empty); // prints an empty line
```

A string can contain digits too. `"42"` is a string, not a number, because it's in quotes. This becomes important later in this lesson.

### Quotes inside strings

What if your text contains a quote mark? If the string starts with `"`, a `"` in the middle would end it too early. The easy fix is to use the **other** kind of quote around the outside:

```js run
const sentence = "It's my turn!";       // ' inside " " is fine
const speech = 'She said "Hello!"';    // " inside ' ' is fine

console.log(sentence);
console.log(speech);
```

You can also put a backslash `\` before a quote to tell JavaScript "this quote is part of the text": `'It\'s my turn!'`.

```try
--- title
Quotes inside quotes
--- steps
1. Create a variable `motto` that holds the text `Don't give up!` (it has an apostrophe).
2. Create a variable `shout` that holds the text `He yelled "GO!"` (it has double quotes).
3. Print both.
--- starter

--- tests
test(`motto holds "Don't give up!"`, () => expect(motto).toBe("Don't give up!"));
test(`shout holds 'He yelled "GO!"'`, () => expect(shout).toBe('He yelled "GO!"'));
test("Both are printed", () => expect(logged()).toEqual(["Don't give up!", 'He yelled "GO!"']));
--- hint
Wrap the text with the apostrophe in double quotes, and the text with double quotes in single quotes.
--- solution
const motto = "Don't give up!";
const shout = 'He yelled "GO!"';

console.log(motto);
console.log(shout);
```

```quiz
--- kind
choice
--- question
Which of these is a string?
--- right
`"42"`
--- wrong
`42`
`true`
--- why
Anything inside quotes is text, even if it looks like a number.
```

## Numbers

**Numbers** are written without quotes. JavaScript uses the same type for whole numbers, decimals and negative numbers.

```js run
const age = 12;
const price = 9.99;
const temperature = -4;
const bigNumber = 1000000;

console.log(age, price, temperature, bigNumber);
console.log(price * 2);
```

Use a dot for decimals: `9.99`, never a comma. And don't put commas or spaces in big numbers: write `1000000`, not `1,000,000`.

```quiz
--- kind
output
--- question
What does this print?
--- code
console.log(7 - 2.5);
--- right
`4.5`
--- wrong
`4`
`"4.5"`
--- why
Numbers can have decimals. 7 - 2.5 is 4.5.
```

```quiz
--- kind
choice
--- question
Which of these is a number in JavaScript?
--- right
`3.14`
--- wrong
`"3.14"`
`three`
```

## Booleans: true or false

A **boolean** has only two possible values: `true` or `false`. It's like a light switch: on or off. Booleans answer yes/no questions in your program: Is the game over? Is the player online? Did they win?

```js run
const isGameOver = false;
const hasKey = true;

console.log("Game over?", isGameOver);
console.log("Has the key?", hasKey);
```

`true` and `false` have **no quotes**. `"true"` with quotes is just a string containing the letters t-r-u-e.

Booleans also come out of comparisons. Asking "is 10 bigger than 5?" gives you a boolean answer. You'll use this a lot in Topic 6.

```js run
console.log(10 > 5);
console.log(3 > 8);
```

```try
--- title
One of each
--- steps
1. Create `hero` holding the string `"Luna"`.
2. Create `power` holding the number `75`.
3. Create `canFly` holding the boolean `true`.
4. Print all three on one line, separated by commas.
--- starter

--- tests
test('hero is the string "Luna"', () => expect(hero).toBe("Luna"));
test("power is the number 75", () => { expect(typeof power).toBe("number"); expect(power).toBe(75); });
test("canFly is the boolean true", () => { expect(typeof canFly).toBe("boolean"); expect(canFly).toBe(true); });
test('The console prints "Luna 75 true"', () => expect(logged()).toEqual(["Luna 75 true"]));
--- hint
Only the string needs quotes: `const power = 75;` and `const canFly = true;`
--- solution
const hero = "Luna";
const power = 75;
const canFly = true;

console.log(hero, power, canFly);
```

```quiz
--- kind
output
--- question
What does this print?
--- code
console.log(10 > 3);
--- right
`true`
--- wrong
`false`
`10 > 3`
--- why
A comparison gives a boolean: `true` or `false`.
```

## `typeof`: what type is this?

`typeof` tells you the type of any value, as a string. It's a great detective tool when something isn't behaving the way you expect.

```js run
const pet = "Sparky";
const legs = 4;
const isHappy = true;

console.log(typeof pet);
console.log(typeof legs);
console.log(typeof isHappy);
console.log(typeof "42");
console.log(typeof 42);
```

Look at the last two lines: `"42"` in quotes is a `string`, but `42` without quotes is a `number`.

```try
--- title
Type detective
--- steps
1. Use `typeof` and `console.log` to print the type of `"hello"`.
2. Print the type of `3.14`.
3. Print the type of `false`.
--- starter

--- tests
test("The console prints string, number, boolean", () => expect(logged()).toEqual(["string", "number", "boolean"]));
test("You used typeof", () => check((source().match(/typeof/g) || []).length >= 3, "Use typeof three times, for example console.log(typeof \"hello\");"));
--- hint
`console.log(typeof "hello");` and the same shape for `3.14` and `false`.
--- solution
console.log(typeof "hello");
console.log(typeof 3.14);
console.log(typeof false);
```

```quiz
--- kind
output
--- question
What does this print?
--- code
console.log(typeof "7");
--- right
`string`
--- wrong
`number`
`7`
--- why
"7" has quotes, so it is a string.
```

## `undefined` and `null`: empty values

Two special values mean "nothing":

- **`undefined`** means *no value has been given yet*. JavaScript uses it automatically, for example for a `let` variable you haven't filled.
- **`null`** means *empty on purpose*. You set it yourself, like saying "this box is deliberately empty."

```js run
let nextLevel;
console.log(nextLevel);

let winner = null; // no winner yet, on purpose
console.log(winner);

winner = "Mia";
console.log(winner);
```

(A famous oddity: `typeof null` says `"object"`. That's an old mistake in JavaScript that can't be fixed now without breaking websites, so everyone just remembers it.)

```quiz
--- kind
choice
--- question
You want to say "there is deliberately no value here yet". Which do you write?
--- right
`null`
--- wrong
`undefined`
`"nothing"`
--- why
`null` is an empty value you set on purpose. `undefined` means nothing was ever set.
```

```quiz
--- kind
output
--- question
What does this print?
--- code
let gift = null;
console.log(gift);
--- right
`null`
--- wrong
`undefined`
`gift`
```

## When types mix: `"5"` vs `5`

This is where types really matter. The `+` sign does two different jobs:

- With two **numbers**, it adds: `5 + 5` is `10`.
- If either side is a **string**, it **joins** them into one string: `"5" + 5` is `"55"`.

```js run
console.log(5 + 5);
console.log("5" + 5);
console.log("5" + "5");
console.log("Level " + 3);
```

The other maths signs (`-`, `*`, `/`) only work with numbers, so JavaScript quietly turns a string into a number for them:

```js run
console.log("10" - 2);
console.log("10" * 2);
console.log("hello" * 2);
```

The last one prints `NaN`, which means **Not a Number**: JavaScript tried to do maths with something that isn't a number.

```quiz
--- kind
output
--- question
What does this print?
--- code
console.log("5" + 5);
--- right
`55`
--- wrong
`10`
`"5" + 5`
--- why
When one side is text, `+` joins them as text.
```

```quiz
--- kind
output
--- question
What does this print?
--- code
console.log("5" === 5);
--- right
`false`
--- wrong
`true`
`55`
--- why
`===` checks the type too: a string is never equal to a number.
```

## Converting between types

Values typed by a user (in a form, for example) always arrive as **strings**, even if they look like numbers. Before doing maths with them, convert them:

- `Number("42")` turns a string into a number.
- `String(42)` turns a number into a string.

```js run
const typedAge = "12";        // came from a form, so it's a string
console.log(typedAge + 1);    // joins: "121"

const age = Number(typedAge); // now it's a real number
console.log(age + 1);         // adds: 13

const scoreText = String(500);
console.log(typeof scoreText);
```

```try
--- title
Fix the sum
--- prompt
A shop form gave us two prices as strings. Adding them joins them together instead of adding. Run it to see `"1525"`.
--- steps
1. Use `Number()` to turn `price1` and `price2` into numbers before adding.
2. `total` should be the number `40`.
--- starter
const price1 = "15";
const price2 = "25";

const total = price1 + price2;
console.log(total);
--- tests
test("total is the number 40", () => { expect(typeof total).toBe("number"); expect(total).toBe(40); });
test("You used Number()", () => check(source().includes("Number("), "Wrap each price in Number( ) before adding."));
--- hint
`const total = Number(price1) + Number(price2);`
--- solution
const price1 = "15";
const price2 = "25";

const total = Number(price1) + Number(price2);
console.log(total);
```

```quiz
--- kind
output
--- question
What does this print?
--- code
console.log(Number("8") + 2);
--- right
`10`
--- wrong
`82`
`NaN`
--- why
`Number("8")` turns the text into the number 8.
```

## Common mistakes

**1. Numbers in quotes.** `const score = "10";` is a string. `score + 5` then gives `"105"`, not `15`. Leave the quotes off numbers.

**2. `true` in quotes.** `"true"` is a string, not a boolean. Booleans never have quotes.

**3. Mismatched quotes.** `"Hello'` is an error. Start and end with the same kind.

**4. Forgetting to convert.** Text from a user is always a string. Use `Number()` before doing maths.

**5. Commas in numbers.** `1,000` isn't one thousand in JavaScript. Write `1000`.

```js run
const score = "10";
console.log(score + 5);         // "105", oops!
console.log(Number(score) + 5); // 15, fixed
```

```quiz
--- kind
choice
--- question
Someone types their age into a box and gets `"12"`. What do you do before adding 1 to it?
--- right
Turn it into a number with `Number()`
--- wrong
Add quotes around the 1
Nothing: `"12" + 1` is 13
--- why
`"12" + 1` would give the text `"121"`.
```

## Recap

- **Strings** are text in quotes. Use the other kind of quote when the text contains one.
- **Numbers** have no quotes and include decimals and negatives.
- **Booleans** are `true` or `false`, with no quotes.
- `typeof` tells you a value's type.
- `undefined` means "not given yet"; `null` means "empty on purpose".
- `+` adds numbers but **joins** strings. Use `Number()` and `String()` to convert.

Next up is **Topic 4: Math & Operators**, where you'll do all kinds of calculations.

```exercise
--- title
Make a string
--- case
Your menu app needs today's favourite food. Store the text `"pizza"` in a variable called `food`, then print it.
--- steps
1. Create a variable `food` holding the string `"pizza"`.
2. Print it.
--- starter

--- tests
test('food is the string "pizza"', () => { expect(typeof food).toBe("string"); expect(food).toBe("pizza"); });
test("The console prints pizza", () => expect(logged()).toEqual(["pizza"]));
--- hint
`const food = "pizza";` then `console.log(food);`
--- solution
const food = "pizza";
console.log(food);
```

```exercise
--- title
Make a decimal number
--- case
The weather station measured `23.5` degrees. Store it in `temperature` as a real number, not as text, so the app can do maths with it.
--- steps
1. Create a variable `temperature` holding the number `23.5`.
2. Make sure it's a number, not a string.
--- starter

--- tests
test("temperature is a number", () => expect(typeof temperature).toBe("number"));
test("temperature is 23.5", () => expect(temperature).toBe(23.5));
--- hint
No quotes, and use a dot for the decimal: `const temperature = 23.5;`
--- solution
const temperature = 23.5;
```

```exercise
--- title
Yes or no
--- case
The weather app asks two yes-or-no questions. Is it raining? No, so `isRaining` holds the boolean `false`. Do you have an umbrella? Yes, so `hasUmbrella` holds the boolean `true`.
--- steps
1. Create `isRaining` holding the boolean `false`.
2. Create `hasUmbrella` holding the boolean `true`.
--- starter

--- tests
test("isRaining is the boolean false", () => { expect(typeof isRaining).toBe("boolean"); expect(isRaining).toBe(false); });
test("hasUmbrella is the boolean true", () => { expect(typeof hasUmbrella).toBe("boolean"); expect(hasUmbrella).toBe(true); });
--- hint
Booleans have no quotes: `const isRaining = false;`
--- solution
const isRaining = false;
const hasUmbrella = true;
```

```exercise
--- title
Print the types
--- case
Three values are already in the editor, and they look alike. Find out what type each one really is: print the `typeof` of each, one per line.
--- steps
1. The three variables are already made for you.
2. Print the `typeof` each one, one per line.
--- starter
const a = "42";
const b = 42;
const c = true;

--- tests
test("The console prints string, number, boolean", () => expect(logged()).toEqual(["string", "number", "boolean"]));
test("You used typeof", () => check((source().match(/typeof/g) || []).length >= 3, "Use typeof on each variable: console.log(typeof a);"));
--- hint
`console.log(typeof a);` and the same for `b` and `c`.
--- solution
const a = "42";
const b = 42;
const c = true;

console.log(typeof a);
console.log(typeof b);
console.log(typeof c);
```

```exercise
--- title
Speech marks
--- case
Your comic needs the robot's line stored in a variable called `quote`. It must hold exactly: `The robot said "Beep!"`, quotation marks included. Then print it.
--- steps
1. Create a variable `quote` that holds exactly: `The robot said "Beep!"`
2. Print it.
--- starter

--- tests
test("quote holds the right text", () => expect(quote).toBe('The robot said "Beep!"'));
test("It is printed", () => expect(logged()).toEqual(['The robot said "Beep!"']));
--- hint
Wrap it in single quotes on the outside: `'The robot said "Beep!"'`
--- solution
const quote = 'The robot said "Beep!"';
console.log(quote);
```

```exercise
--- title
Text to number
--- case
A form gave you `input`, but forms always give text. Make `total` hold `input` turned into a real number, plus `8`, so `total` is the number `50`.
--- steps
1. `input` is a string that came from a form.
2. Create `total` that holds `input` turned into a number, plus `8`.
3. `total` should be the number `50`.
--- starter
const input = "42";

--- tests
test("total is the number 50", () => { expect(typeof total).toBe("number"); expect(total).toBe(50); });
test("You used Number()", () => check(source().includes("Number("), "Convert input with Number(input)."));
--- hint
`const total = Number(input) + 8;`
--- solution
const input = "42";
const total = Number(input) + 8;
```

```exercise
--- title
Number to text
--- case
A badge printer only accepts text. `age` is a number, so make `ageText` hold `age` turned into a string, then print the type of `ageText` to prove it worked.
--- steps
1. `age` is a number.
2. Create `ageText` that holds `age` turned into a string.
3. Print the type of `ageText`.
--- starter
const age = 12;

--- tests
test('ageText is the string "12"', () => { expect(typeof ageText).toBe("string"); expect(ageText).toBe("12"); });
test("The console prints string", () => expect(logged()).toEqual(["string"]));
--- hint
`const ageText = String(age);` then `console.log(typeof ageText);`
--- solution
const age = 12;
const ageText = String(age);
console.log(typeof ageText);
```

```exercise
--- title
Predict the answer
--- case
Think before you run! Without running anything, decide what JavaScript gives for each line and fill in the answers: `answer1` is what `"5" + 5` gives, `answer2` is what `"5" * 2` gives, and `answer3` is what `typeof "10"` gives. Then run the code to check your thinking.
--- prompt
Think before you run! For each line, write what JavaScript will give. Then run the code to check your thinking.
--- steps
1. Set `answer1` to what `"5" + 5` gives. (Hint: is it a string or a number?)
2. Set `answer2` to what `"5" * 2` gives.
3. Set `answer3` to what `typeof "10"` gives.
--- starter
const answer1 = ; // what does "5" + 5 give?
const answer2 = ; // what does "5" * 2 give?
const answer3 = ; // what does typeof "10" give?
--- tests
test('answer1 matches "5" + 5', () => expect(answer1).toBe("5" + 5));
test('answer2 matches "5" * 2', () => expect(answer2).toBe("5" * 2));
test('answer3 matches typeof "10"', () => expect(answer3).toBe(typeof "10"));
--- hint
`+` with a string joins, so the answer is a string. `*` always does maths, so the answer is a number. `typeof` always gives back a string.
--- solution
const answer1 = "55";
const answer2 = 10;
const answer3 = "string";
```

```exercise
--- title
Empty boxes
--- case
A quiz hasn't picked a `prize` yet, so make it with `let` and give it no value at all. There is also no `winner` yet, and you want to say so on purpose, so make `winner` with `let`, set to `null`. Print `prize` and `winner` on one line: `undefined null`.
--- steps
1. Create `prize` with `let` and don't give it a value.
2. Create `winner` with `let`, set to `null` on purpose.
3. Print `prize` and `winner` on one line. It should print `undefined null`.
--- starter

--- tests
test("prize is undefined", () => expect(prize).toBe(undefined));
test("winner is null", () => expect(winner).toBe(null));
test('The console prints "undefined null"', () => expect(logged()).toEqual(["undefined null"]));
--- hint
`let prize;` (no `=`) and `let winner = null;`
--- solution
let prize;
let winner = null;
console.log(prize, winner);
```

```exercise
--- title
Challenge: fix the game profile
--- case
This player profile was saved with the wrong types, so the maths goes wrong. Run it to see `"1005"` and `"true"`. `coins` should be a number so adding works, `isOnline` should be a boolean, and `playerId` must stay a string even though it is made of digits. When it's fixed, the console shows `105`, then `number boolean string`.
--- prompt
This player profile was saved with the wrong types, so the maths goes wrong. Run it to see `"1005"` and `"true"`.
--- steps
1. `coins` should be a **number**, so adding works.
2. `isOnline` should be a **boolean**, not a string.
3. `playerId` should stay a **string**, even though it's made of digits.
4. The console should print `105`, then `number boolean string`.
--- starter
const playerId = "00731";
const coins = "100";
const isOnline = "true";

console.log(coins + 5);
console.log(typeof coins, typeof isOnline, typeof playerId);
--- tests
test("coins is the number 100", () => expect(coins).toBe(100));
test("isOnline is the boolean true", () => expect(isOnline).toBe(true));
test('playerId is still the string "00731"', () => expect(playerId).toBe("00731"));
test("The console prints 105, then number boolean string", () => expect(logged()).toEqual(["105", "number boolean string"]));
--- hint
Remove the quotes around `100` and around `true`. Keep the quotes on `playerId`: as a number, `00731` would lose its zeros.
--- solution
const playerId = "00731";
const coins = 100;
const isOnline = true;

console.log(coins + 5);
console.log(typeof coins, typeof isOnline, typeof playerId);
```
