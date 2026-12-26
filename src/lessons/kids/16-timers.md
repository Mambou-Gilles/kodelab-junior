---
number: 16
title: Timers & Intervals
tagline: Do things later, or again and again!
status: full
minutes: 15
---

Timers let your code wait. "Do this in 2 seconds!" or "Do this every second!"

## Milliseconds

Timers count in **milliseconds**. **1000** milliseconds = **1** second.

| Write | Means |
| --- | --- |
| `1000` | 1 second |
| `500` | half a second |
| `3000` | 3 seconds |

```quiz
--- kind
choice
--- question
How many milliseconds is 1 second?
--- right
`1000`
--- wrong
`100`
`60`
```

```quiz
--- kind
choice
--- question
How long is `setTimeout(go, 2000)`?
--- right
2 seconds
--- wrong
2000 seconds
20 seconds
```

## Do it later: `setTimeout`

```video
--- src
callbacks.mp4
--- title
A callback is a function you hand over
--- length
1 min 22 s
```

```js run
console.log("Ready...");
setTimeout(() => {
  console.log("Boo! 👻");
}, 2000);
```

Run it and wait 2 seconds!

```try
--- title
Wait for it
--- steps
1. Type `setTimeout(() => {`
2. Inside: `console.log("Done!");`
3. Close with `}, 500);`
--- starter

--- tests
test('"Done!" appears after half a second', async () => { expect(logged()).toEqual([]); await new Promise((r) => setTimeout(r, 700)); expect(logged()).toEqual(["Done!"]); });
--- hint
Copy the shape of the Boo! example in Learn, with `500`.
--- solution
setTimeout(() => {
  console.log("Done!");
}, 500);
```

```quiz
--- kind
output
--- question
What does this show, in order?
--- code
setTimeout(() => console.log("B"), 100);
console.log("A");
--- right
`A` then `B`
--- wrong
`B` then `A`
`B`
```

## Again and again: `setInterval`

`setInterval` repeats **forever**, until you stop it with `clearInterval`.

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
```

| Code | Job |
| --- | --- |
| `const timerId = setInterval(...)` | start, and keep its number |
| `clearInterval(timerId)` | stop! |

```try
--- title
Three ticks
--- steps
1. Type `let ticks = 0;`
2. Type `const id = setInterval(() => {`
3. Inside: `ticks++;` and `console.log("Tick " + ticks);`
4. Inside: `if (ticks === 3) { clearInterval(id); }`
5. Close with `}, 100);`
--- starter

--- tests
test("It ticks 3 times and stops", async () => { await new Promise((r) => setTimeout(r, 700)); expect(logged()).toEqual(["Tick 1", "Tick 2", "Tick 3"]); });
--- hint
The `if` goes **inside** the interval's `{ }`.
--- solution
let ticks = 0;
const id = setInterval(() => {
  ticks++;
  console.log("Tick " + ticks);
  if (ticks === 3) {
    clearInterval(id);
  }
}, 100);
```

```quiz
--- kind
choice
--- question
Which runs something again and again?
--- right
`setInterval`
--- wrong
`setTimeout`
`console.log`
```

## What you learned

- `1000` = 1 second.
- `setTimeout` does something **once**, later.
- `setInterval` does it **again and again**.
- `clearInterval(id)` stops it.

```exercise
--- title
Surprise
--- case
A magic trick! Use `setTimeout` to show `"Surprise!"` after `300` milliseconds.
--- steps
1. Use `setTimeout` to show `"Surprise!"` after `300` milliseconds.
--- starter

--- tests
test('"Surprise!" appears after a moment', async () => { await new Promise((r) => setTimeout(r, 500)); expect(logged()).toEqual(["Surprise!"]); });
test("You used setTimeout", () => check(source().includes("setTimeout"), "Use setTimeout(() => { ... }, 300);"));
--- hint
`setTimeout(() => { console.log("Surprise!"); }, 300);`
--- solution
setTimeout(() => {
  console.log("Surprise!");
}, 300);
```

```exercise
--- title
Hello later
--- case
Say `"Hi"` now, and use `setTimeout` to say `"Bye"` after `200` milliseconds.
--- steps
1. Show `"Hi"` now.
2. Use `setTimeout` to show `"Bye"` after `200` milliseconds.
--- starter

--- tests
test("Hi first, then Bye", async () => { await new Promise((r) => setTimeout(r, 400)); expect(logged()).toEqual(["Hi", "Bye"]); });
test("You used setTimeout", () => check(source().includes("setTimeout"), "Show Bye inside setTimeout."));
--- hint
`console.log("Hi");` then the `setTimeout`.
--- solution
console.log("Hi");
setTimeout(() => {
  console.log("Bye");
}, 200);
```

```exercise
--- title
Count to three
--- case
Blink numbers! Use `setInterval` to show the next number every `100` ms: `1`, `2`, `3`. Then stop.
--- steps
1. Use `setInterval` every `100` ms to show `1`, `2`, `3`.
2. Stop after `3`.
--- starter

--- tests
test("It shows 1, 2, 3 and stops", async () => { await new Promise((r) => setTimeout(r, 600)); expect(logged()).toEqual(["1", "2", "3"]); });
--- hint
Copy the Three ticks task, but show just the number.
--- solution
let n = 0;
const id = setInterval(() => {
  n++;
  console.log(n);
  if (n === 3) {
    clearInterval(id);
  }
}, 100);
```

```exercise
--- title
Fix the timer
--- case
This countdown never stops! Stop the timer with `clearInterval` when `n` gets to `0`.
--- steps
1. This timer never stops. Add `if (n === 0) { clearInterval(id); }` inside it.
--- starter
let n = 3;
const id = setInterval(() => {
  console.log(n);
  n--;
}, 100);
--- tests
test("It shows 3, 2, 1 and stops", async () => { await new Promise((r) => setTimeout(r, 700)); expect(logged()).toEqual(["3", "2", "1"]); });
--- hint
Put the `if` right after `n--;`
--- solution
let n = 3;
const id = setInterval(() => {
  console.log(n);
  n--;
  if (n === 0) {
    clearInterval(id);
  }
}, 100);
```

```exercise
--- title
Loading...
--- case
A page is getting ready. After `300` ms, change `#msg` to say `Ready!`.
--- steps
1. After `300` ms, change `#msg` to say `Ready!`.
--- starter

--- tests
test('After a moment it says "Ready!"', async () => { await new Promise((r) => setTimeout(r, 500)); expect(document.getElementById("msg").innerText).toBe("Ready!"); });
--- hint
Put `document.getElementById("msg").innerText = "Ready!";` inside a `setTimeout`.
--- solution
setTimeout(() => {
  document.getElementById("msg").innerText = "Ready!";
}, 300);
--- html
<p id="msg">Loading...</p>
```

```exercise
--- title
Challenge: countdown
--- case
Race start! Count down from `5` to `1` on the console, one number every `100` ms. At `0`, show `"GO!"` and stop.
--- steps
1. Count down from `5` to `1` on the console, every `100` ms.
2. When it gets to `0`, show `"GO!"` and stop.
--- starter

--- tests
test("It shows 5, 4, 3, 2, 1, GO!", async () => { await new Promise((r) => setTimeout(r, 900)); expect(logged()).toEqual(["5", "4", "3", "2", "1", "GO!"]); });
--- hint
Copy the card's example, but start at `5` and use `100`.
--- solution
let seconds = 5;
const timerId = setInterval(() => {
  console.log(seconds);
  seconds--;
  if (seconds === 0) {
    console.log("GO!");
    clearInterval(timerId);
  }
}, 100);
```
