---
number: 5
title: String Methods
tagline: Built-in tools for editing and searching text.
status: starter
---

## The big idea

Strings come with built-in tools called methods. You use them with a dot: `text.toUpperCase()`. They can change case, check whether some text contains a word, cut out a piece, or swap one word for another. They never change the original string: they give you a new one.

## The card's example

```js run
const hero = "Super Alex";

console.log(hero.toUpperCase());          // "SUPER ALEX"
console.log(hero.includes("Super"));      // true
console.log(hero.replace("Alex", "Max")); // "Super Max"
console.log(hero.slice(0, 5));            // "Super"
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
test("Your console prints the same as the example", () => expect(logged()).toEqual(["SUPER ALEX", "true", "Super Max", "Super"]));
--- hint
Compare your code with the example one line at a time. Check the spelling, capital letters, quotes, brackets and semicolons.
--- solution
const hero = "Super Alex";

console.log(hero.toUpperCase());          // "SUPER ALEX"
console.log(hero.includes("Super"));      // true
console.log(hero.replace("Alex", "Max")); // "Super Max"
console.log(hero.slice(0, 5));            // "Super"
```

## Coming in the full lesson

- .length and getting single letters with [0]
- .trim(), .split(), .startsWith() and .indexOf()
- Why strings can't be changed in place
- Template literals as a preview of Topic 11
- Practice: a username checker and a secret-word finder

[Open the playground](#playground)
