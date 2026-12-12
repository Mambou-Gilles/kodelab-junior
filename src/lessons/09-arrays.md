---
number: 9
title: Arrays
tagline: Lists of items stored in one place.
status: starter
---

## The big idea

An array holds a list of values in square brackets. Each item has a position number called an index, and counting starts at 0, not 1. `.push()` adds an item to the end and `.length` tells you how many items there are.

## The card's example

```js run
const pets = ["Dog", "Cat", "Fish"];

console.log(pets[0]); // "Dog"
pets.push("Bird");
console.log(pets.length); // 4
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
test("Your console prints the same as the example", () => expect(logged()).toEqual(["Dog", "4"]));
--- hint
Compare your code with the example one line at a time. Check the spelling, capital letters, quotes, brackets and semicolons.
--- solution
const pets = ["Dog", "Cat", "Fish"];

console.log(pets[0]); // "Dog"
pets.push("Bird");
console.log(pets.length); // 4
```

## Coming in the full lesson

- Changing items by index, and getting the last item
- .pop(), .shift(), .unshift(), .includes() and .indexOf()
- Looping over an array with for and for...of
- Why a const array can still change
- Practice: an inventory system and a high-score list

[Open the playground](#playground)
