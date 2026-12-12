---
number: 12
title: Advanced Arrays
tagline: Power tools to transform and search lists.
status: starter
---

## The big idea

Arrays have methods that take a small function and apply it to every item. `.map()` builds a new array by changing each item, `.filter()` keeps only items that pass a test, and `.find()` returns the first item that matches.

## The card's example

```js run
const scores = [40, 80, 95];

const doubled = scores.map(s => s * 2);
const passed = scores.filter(s => s >= 50);
const topScore = scores.find(s => s > 90);

console.log(doubled);  // [80, 160, 190]
console.log(passed);   // [80, 95]
console.log(topScore); // 95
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
test("Your console prints the same as the example", () => expect(logged()).toEqual(["[80, 160, 190]", "[80, 95]", "95"]));
--- hint
Compare your code with the example one line at a time. Check the spelling, capital letters, quotes, brackets and semicolons.
--- solution
const scores = [40, 80, 95];

const doubled = scores.map(s => s * 2);
const passed = scores.filter(s => s >= 50);
const topScore = scores.find(s => s > 90);

console.log(doubled);  // [80, 160, 190]
console.log(passed);   // [80, 95]
console.log(topScore); // 95
```

## Coming in the full lesson

- .forEach(), .some(), .every() and .findIndex()
- .reduce() for totals and counts
- Sorting with .sort(), including the number trap
- Chaining methods together
- Practice: a leaderboard and a game-inventory filter

[Open the playground](#playground)
