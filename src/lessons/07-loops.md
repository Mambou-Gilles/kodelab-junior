---
number: 7
title: Loops
tagline: Repeat code over and over without rewriting it.
status: starter
---

## The big idea

Loops run the same code many times. A `for` loop is best when you know how many times to repeat, and a `while` loop keeps going as long as a condition stays true. `break` jumps out of a loop early.

This site stops any loop that runs more than a million times, so a mistake can't freeze your page.

## The card's example

```js run
let count = 1;

while (count <= 3) {
  console.log("Lap " + count);
  count++;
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
test("Your console prints the same as the example", () => expect(logged()).toEqual(["Lap 1", "Lap 2", "Lap 3"]));
--- hint
Compare your code with the example one line at a time. Check the spelling, capital letters, quotes, brackets and semicolons.
--- solution
let count = 1;

while (count <= 3) {
  console.log("Lap " + count);
  count++;
}
```

## Coming in the full lesson

- The three parts of a for loop, step by step
- Counting down, counting in twos, and nested loops
- Infinite loops: how they happen and how to avoid them
- break and continue
- Practice: times tables, FizzBuzz and a countdown

[Open the playground](#playground)
