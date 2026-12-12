---
number: 17
title: Local Storage & JSON
tagline: Saving game scores and data in the browser.
status: starter
---

## The big idea

`localStorage` saves data in the browser, so it's still there after a refresh. It can only store text, so JSON is used to pack objects into text (`JSON.stringify`) and unpack them again (`JSON.parse`).

In this sandbox, saved data is kept between runs. Whatever the example saves is still there the next time it runs, just like a real browser.

## The card's example

```js run
const player = { name: "Alex", score: 500 };
localStorage.setItem("saveData", JSON.stringify(player));

const loaded = JSON.parse(localStorage.getItem("saveData"));
console.log(loaded.score); // 500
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
test("Your console prints 500", () => expect(logged()).toEqual(["500"]));
test("The player is saved under \"saveData\"", () => expect(JSON.parse(localStorage.getItem("saveData")).name).toBe("Alex"));
--- hint
Compare your code with the example one line at a time. Check the spelling, capital letters, quotes, brackets and semicolons.
--- solution
const player = { name: "Alex", score: 500 };
localStorage.setItem("saveData", JSON.stringify(player));

const loaded = JSON.parse(localStorage.getItem("saveData"));
console.log(loaded.score); // 500
```

## Coming in the full lesson

- getItem returns null when nothing is saved, and how to handle it
- Saving arrays, like a list of high scores
- removeItem and clear
- JSON rules: quotes, and what can't be saved
- Practice: a notes app that remembers

[Open the playground](#playground)
