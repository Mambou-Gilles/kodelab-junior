---
number: 6
title: If / Else Decisions
tagline: Teaching your code how to make choices.
status: starter
---

## The big idea

`if` runs code only when a condition is true, and `else` is the backup plan when it's false. Conditions use comparison operators like `>`, `<` and `>=`.

> **Use `===` and `!==`.** The card shows `==` and `!=`. They work, but they quietly convert types, so `"5" == 5` is `true`. The strict versions `===` and `!==` don't, which avoids surprise bugs. The full lesson explains why.

## The card's example

```js run
const coins = 12;

if (coins >= 10) {
  console.log("Buy Potion! 🧪");
} else {
  console.log("Not enough coins!");
}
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
test("Your console prints \"Buy Potion!\" (the emoji is optional)", () => expect(logged().length === 1 && logged()[0].startsWith("Buy Potion!")).toBe(true));
test("You used if and else with a coins variable", () => expect(typeof coins).toBe("number"));
--- hint
Compare your code with the example one line at a time. Check the spelling, capital letters, quotes, brackets and semicolons.
--- solution
const coins = 12;

if (coins >= 10) {
  console.log("Buy Potion! 🧪");
} else {
  console.log("Not enough coins!");
}
```

## Coming in the full lesson

- else if for three or more choices
- === vs == explained with examples
- Combining conditions with && (and), || (or) and ! (not)
- The switch statement
- Practice: a grade calculator and a game-over check

[Open the playground](#playground)
