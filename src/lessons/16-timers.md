---
number: 16
title: Timers & Intervals
tagline: Controlling time and countdowns in your code.
status: starter
---

## The big idea

`setTimeout()` runs code once after a delay, and `setInterval()` runs it again and again. Times are in milliseconds, so 1000 is one second. Save the ID that `setInterval()` gives you so you can stop it later with `clearInterval()`.

## The card's example

```js run
let seconds = 3;

const timerId = setInterval(() => {
  console.log(seconds);
  seconds--;
  if (seconds === 0) {
    console.log("GO!");
    clearInterval(timerId);
  }
}, 1000);
// Output: 3, then 2, then 1, then "GO!"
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
test("The countdown prints 3, 2, 1, GO! (this check waits 4 seconds)", async () => { await new Promise((r) => setTimeout(r, 3600)); expect(logged()).toEqual(["3", "2", "1", "GO!"]); });
--- hint
Compare your code with the example one line at a time. Check the spelling, capital letters, quotes, brackets and semicolons.
--- solution
let seconds = 3;

const timerId = setInterval(() => {
  console.log(seconds);
  seconds--;
  if (seconds === 0) {
    console.log("GO!");
    clearInterval(timerId);
  }
}, 1000);
// Output: 3, then 2, then 1, then "GO!"
```

## Coming in the full lesson

- Why the code after setTimeout runs first
- clearTimeout and cancelling plans
- Showing a countdown on the page
- Simple animations with intervals
- Practice: a stopwatch and a reaction-time game

[Open the playground](#playground)
