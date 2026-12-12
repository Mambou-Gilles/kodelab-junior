---
number: 11
title: Modern ES6+ Tricks
tagline: Shortcuts that make your code cleaner.
status: starter
---

## The big idea

Modern JavaScript added shortcuts you'll see everywhere. Template literals use backticks and `${}` to put values inside text. Arrow functions are a short way to write functions. The spread operator `...` copies or merges arrays, and the ternary operator `? :` is a one-line if/else.

> The card's first box shows two backticks on each side. The correct form uses one: `` `Hello ${name}!` ``.

## The card's example

```js run
const items = ["Sword", "Shield"];
const bag = [...items, "Potion"];
const coins = 15;
const msg = coins >= 10 ? "Rich!" : "Save up!";

console.log(`Status: ${msg}`); // "Status: Rich!"
console.log(bag.length);       // 3

const add = (a, b) => a + b;
console.log(add(2, 3));        // 5
```

Press **Run example** to see what it prints. Now it's your turn: type it yourself below.

```try
--- title
Type it yourself
--- steps
1. Read the example above line by line.
2. Type the same code into the editor below. Try not to copy and paste: typing it yourself is what makes it stick.
3. Press **Run** to see your output, then **Check** to confirm it matches.
--- starter
// Type the example here

--- tests
test("Your console prints the same as the example", () => expect(logged()).toEqual(["Status: Rich!", "3", "5"]));
--- hint
Compare your code with the example one line at a time. Check the spelling, capital letters, quotes, brackets and semicolons.
--- solution
const items = ["Sword", "Shield"];
const bag = [...items, "Potion"];
const coins = 15;
const msg = coins >= 10 ? "Rich!" : "Save up!";

console.log(`Status: ${msg}`); // "Status: Rich!"
console.log(bag.length);       // 3

const add = (a, b) => a + b;
console.log(add(2, 3));        // 5
```

## Coming in the full lesson

- Template literals with expressions and multiple lines
- Arrow functions in every form, and when to use them
- Spread with objects, and rest parameters
- Optional chaining ?. and the ?? operator
- Practice: rewrite older code the modern way

[Open the playground](#playground)
