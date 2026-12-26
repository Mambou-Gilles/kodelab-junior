---
number: 16
title: Timers & Intervals
tagline: Run code later, or again and again on a schedule.
status: full
minutes: 45
---

The card shows a robot with a stopwatch counting down 3, 2, 1, GO! Until now, all your code ran straight away, as fast as possible. **Timers** let you say "do this in 2 seconds" or "do this every second". Countdowns, clocks, animations, quiz timers and reaction games all use them.

## Milliseconds

JavaScript measures time in **milliseconds** (ms). There are **1000** milliseconds in one second:

| Milliseconds | Time |
| --- | --- |
| `1000` | 1 second |
| `500` | half a second |
| `3000` | 3 seconds |
| `60000` | 1 minute |

```quiz
--- kind
choice
--- question
How many milliseconds are in 3 seconds?
--- right
`3000`
--- wrong
`300`
`30`
--- why
1 second is 1000 milliseconds.
```

```quiz
--- kind
choice
--- question
What does `setTimeout(go, 500)` wait for?
--- right
Half a second
--- wrong
5 seconds
500 seconds
```

## `setTimeout`: do it once, later

```video
--- src
callbacks.mp4
--- title
A callback is a function you hand over
--- length
1 min 22 s
```

`setTimeout` runs a function **once**, after a delay:

```
setTimeout(function, delay)
```

```js run
console.log("Ready...");
setTimeout(() => {
  console.log("Boo! 👻");
}, 2000);
```

Press **Run example** and watch: "Boo!" appears two seconds later.

```quiz
--- kind
output
--- question
What does this print, in the end?
--- code
setTimeout(() => console.log("later"), 0);
console.log("now");
--- right
`now` then `later`
--- wrong
`later` then `now`
`now`
--- why
Even with 0 ms, the timer waits until the rest of the code has finished.
```

```quiz
--- kind
fill
--- question
Fill in the gap so "Boo!" shows after 2 seconds.
--- code
setTimeout(() => console.log("Boo!"), ___);
--- right
`2000`
--- wrong
`2`
`"2s"`
```

## The code after a timer runs first

Here's something surprising. What order do you think this prints in?

```js run
console.log("1. Order a pizza");
setTimeout(() => {
  console.log("3. Pizza arrives! 🍕");
}, 1000);
console.log("2. Watch TV while waiting");
```

`setTimeout` doesn't **wait**. It's like ordering a pizza: you place the order, then carry on with your evening. JavaScript schedules the function for later and moves straight on to the next line. This is true even with a delay of `0`.

```try
--- title
Delayed message
--- steps
1. Print `"Starting..."`.
2. Use `setTimeout` to print `"Done!"` after `500` milliseconds.
--- starter

--- tests
test('It prints "Starting..." straight away, then "Done!" later', async () => { expect(logged()).toEqual(["Starting..."]); await new Promise((r) => setTimeout(r, 700)); expect(logged()).toEqual(["Starting...", "Done!"]); });
test("You used setTimeout with 500", () => check(/setTimeout\([\s\S]*,\s*500\s*\)/.test(source()), "Use setTimeout(() => { ... }, 500);"));
--- hint
`setTimeout(() => { console.log("Done!"); }, 500);`
--- solution
console.log("Starting...");
setTimeout(() => {
  console.log("Done!");
}, 500);
```

```quiz
--- kind
output
--- question
What does this print?
--- code
console.log("A");
setTimeout(() => console.log("B"), 100);
console.log("C");
--- right
`A` then `C` then `B`
--- wrong
`A` then `B` then `C`
`B` then `A` then `C`
```

## `setInterval`: again and again

`setInterval` runs a function **repeatedly**, waiting the delay between each run. It keeps going forever, until you stop it.

When you start an interval, it gives you back an **id** number. Save it! You pass that id to `clearInterval` to stop the interval. This is the card's example:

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

| Time | `seconds` before | Prints |
| --- | --- | --- |
| 1s | 3 | 3 |
| 2s | 2 | 2 |
| 3s | 1 | 1, then GO! (and stops) |

```try
--- title
Tick, tick
--- steps
1. Make `ticks` with `let`, starting at `0`.
2. Use `setInterval` every `100` milliseconds: add 1 to `ticks` and print `"Tick " + ticks`.
3. When `ticks` reaches `3`, stop the interval with `clearInterval`.
--- starter

--- tests
test("It prints Tick 1, Tick 2, Tick 3 and then stops", async () => { await new Promise((r) => setTimeout(r, 700)); expect(logged()).toEqual(["Tick 1", "Tick 2", "Tick 3"]); });
test("You used clearInterval", () => check(source().includes("clearInterval"), "Stop it with clearInterval(id)"));
--- hint
Save the id: `const id = setInterval(() => { ... }, 100);` and inside, `if (ticks === 3) { clearInterval(id); }`.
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
What does `setInterval(tick, 1000)` do?
--- right
Runs `tick` every second until it is stopped
--- wrong
Runs `tick` once after one second
Waits 1000 seconds
```

## Cancelling a timeout

`setTimeout` gives back an id too. `clearTimeout(id)` cancels it before it happens:

```js run
const alarm = setTimeout(() => {
  console.log("⏰ WAKE UP!");
}, 2000);

console.log("Snooze pressed");
clearTimeout(alarm); // the alarm never rings
```

```quiz
--- kind
choice
--- question
How do you stop a timer started with `let t = setTimeout(...)`?
--- right
`clearTimeout(t)`
--- wrong
`t.stop()`
`setTimeout(t, 0)`
```

```quiz
--- kind
choice
--- question
Which stops a timer started with `setInterval`?
--- right
`clearInterval(id)`
--- wrong
`clearTimeout()` with no input
Refreshing the console
```

## Timers on the page

Timers and the DOM (Topic 14) work great together. This countdown shows on the page instead of the console:

```page
--- html
<h1 id="count">10</h1>
<button id="start">Start countdown</button>
--- js
const count = document.getElementById("count");
let n = 10;

document.getElementById("start").addEventListener("click", () => {
  const id = setInterval(() => {
    n--;
    count.innerText = n;
    if (n === 0) {
      count.innerText = "🚀 Lift off!";
      clearInterval(id);
    }
  }, 1000);
});
```

```quiz
--- kind
choice
--- question
A countdown shows 10, 9, 8... on the page. What should each tick do?
--- right
Take 1 away and update the element's `textContent`
--- wrong
Make a new `setInterval`
Reload the page
```

```quiz
--- kind
choice
--- question
Why should the countdown call `clearInterval` at 0?
--- right
Otherwise it keeps going: -1, -2, -3...
--- wrong
Because 0 is not a number
It makes the timer faster
```

## A simple animation

Move something a little bit, many times a second, and it looks like it's sliding:

```page
--- html
<div id="ball" style="width:40px;height:40px;border-radius:50%;background:tomato;position:relative;left:0"></div>
--- js
const ball = document.getElementById("ball");
let x = 0;

const id = setInterval(() => {
  x += 4;
  ball.style.left = x + "px";
  if (x >= 240) {
    clearInterval(id);
  }
}, 20);
```

Every 20 ms the ball moves 4 pixels. 50 small moves a second look smooth to your eyes.

```quiz
--- kind
choice
--- question
How does a simple JavaScript animation move a box?
--- right
A timer changes its position a little bit, many times a second
--- wrong
One `setTimeout` moves it all the way at once
CSS can't be changed by JavaScript
```

```quiz
--- kind
choice
--- question
Which is smoother for moving things: a step every 16 ms or every 1000 ms?
--- right
Every 16 ms (about 60 times a second)
--- wrong
Every 1000 ms
Both look exactly the same
```

## Common mistakes

**1. Seconds instead of milliseconds.** `setTimeout(fn, 2)` is 2 **milliseconds**, not 2 seconds. Write `2000`.

**2. Calling the function too early.** `setTimeout(sayHi(), 1000)` runs `sayHi` right now. Pass the function: `setTimeout(sayHi, 1000)`.

**3. Not saving the id.** Without it, you can't stop an interval.

**4. Forgetting to stop an interval.** It will run forever, even after the countdown reaches zero (and go negative!).

**5. Expecting `setTimeout` to pause.** The lines after it run first. Put the "later" code **inside** the function.

```quiz
--- kind
choice
--- question
Why does this show "Done" straight away?
--- code
setTimeout(showDone(), 3000);
--- right
`showDone()` runs now. Pass `showDone` without brackets
--- wrong
3000 is too small
`setTimeout` only takes numbers
```

## Recap

- Time is in milliseconds: `1000` = 1 second.
- `setTimeout(fn, ms)` runs once, later. `setInterval(fn, ms)` runs again and again.
- Both give back an id. Stop them with `clearTimeout(id)` / `clearInterval(id)`.
- JavaScript doesn't wait for a timer: the next lines run first.

```exercise
--- title
Surprise in a second
--- case
A magic trick needs a little suspense. Use `setTimeout` to make `"Surprise!"` appear in the console after `300` milliseconds.
--- steps
1. Use `setTimeout` to print `"Surprise!"` after `300` milliseconds.
--- starter

--- tests
test('It prints "Surprise!" after a short wait', async () => { expect(logged()).toEqual([]); await new Promise((r) => setTimeout(r, 500)); expect(logged()).toEqual(["Surprise!"]); });
--- hint
`setTimeout(() => { console.log("Surprise!"); }, 300);`
--- solution
setTimeout(() => {
  console.log("Surprise!");
}, 300);
```

```exercise
--- title
Fix the delay
--- case
The doorbell should ring after half a second, but it rings straight away: the function is being called now instead of being handed to the timer. Fix the `setTimeout` so the function runs later.
--- prompt
This message should appear after half a second, but it appears straight away.
--- steps
1. Fix the `setTimeout` so the function runs later, not now.
--- starter
function ring() {
  console.log("Ring ring!");
}
setTimeout(ring(), 500);
--- tests
test("Nothing is printed straight away", () => expect(logged()).toEqual([]));
test('"Ring ring!" is printed after half a second', async () => { await new Promise((r) => setTimeout(r, 700)); expect(logged()).toEqual(["Ring ring!"]); });
--- hint
Pass the function itself: `ring`, not `ring()`.
--- solution
function ring() {
  console.log("Ring ring!");
}
setTimeout(ring, 500);
```

```exercise
--- title
Which comes first?
--- case
Show your friend that timers wait their turn. Use `setTimeout` with a delay of `0` to print `"B"`, and on the line after it print `"A"`. Run it and notice which prints first!
--- steps
1. Use `setTimeout` with a delay of `0` to print `"B"`.
2. On the next line (after the timeout), print `"A"`.
3. Notice that A prints first!
--- starter

--- tests
test("The console prints A, then B", async () => { await new Promise((r) => setTimeout(r, 100)); expect(logged()).toEqual(["A", "B"]); });
test("You used setTimeout", () => check(source().includes("setTimeout"), "Print B inside setTimeout(() => { ... }, 0);"));
--- hint
The `console.log("A")` goes after the `setTimeout(...)` line.
--- solution
setTimeout(() => {
  console.log("B");
}, 0);
console.log("A");
```

```exercise
--- title
Count to five
--- case
A countdown light blinks numbers. Use `setInterval` every `100` ms to print `1`, `2`, `3`, `4`, `5`, and stop it after `5`.
--- steps
1. Use `setInterval` every `100` ms to print `1`, `2`, `3`, `4`, `5`.
2. Stop after `5`.
--- starter

--- tests
test("It prints 1 to 5 and stops", async () => { await new Promise((r) => setTimeout(r, 900)); expect(logged()).toEqual(["1", "2", "3", "4", "5"]); });
--- hint
Keep a counter with `let n = 0;`, add 1 each time, and `clearInterval(id)` when it's 5.
--- solution
let n = 0;
const id = setInterval(() => {
  n++;
  console.log(n);
  if (n === 5) {
    clearInterval(id);
  }
}, 100);
```

```exercise
--- title
Fix the runaway timer
--- case
This countdown never stops: it keeps going into negative numbers. Save the interval's id when you start it, and stop the interval when the countdown reaches `0`.
--- prompt
This countdown never stops: it goes into negative numbers.
--- steps
1. Save the interval's id and stop it when the countdown reaches `0`.
--- starter
let n = 3;
setInterval(() => {
  console.log(n);
  n--;
}, 100);
--- tests
test("It prints 3, 2, 1 and stops", async () => { await new Promise((r) => setTimeout(r, 700)); expect(logged()).toEqual(["3", "2", "1"]); });
--- hint
`const id = setInterval(...)` and inside: `if (n === 0) { clearInterval(id); }`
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
Cancel the alarm
--- case
You set an alarm, then change your mind. Make an alarm with `setTimeout` that would print `"BEEP"` after `300` ms, saving its id in `alarm`. Straight after, print `"Cancelled"` and cancel it with `clearTimeout` so it never beeps.
--- steps
1. Make an alarm with `setTimeout` that would print `"BEEP"` after `300` ms. Save its id in `alarm`.
2. Straight after, print `"Cancelled"` and cancel the alarm with `clearTimeout`.
--- starter

--- tests
test('Only "Cancelled" is printed, never BEEP', async () => { await new Promise((r) => setTimeout(r, 500)); expect(logged()).toEqual(["Cancelled"]); });
test("You used clearTimeout", () => check(source().includes("clearTimeout"), "Cancel it with clearTimeout(alarm)"));
--- hint
`const alarm = setTimeout(() => { ... }, 300);` then `clearTimeout(alarm);`
--- solution
const alarm = setTimeout(() => {
  console.log("BEEP");
}, 300);
console.log("Cancelled");
clearTimeout(alarm);
```

```exercise
--- title
Message on the page
--- case
A page pretends to load. After `300` ms, change the text of `#msg` to `Loaded!`.
--- steps
1. After `300` ms, change the text of `#msg` to `Loaded!`.
--- starter

--- tests
test("At first the text hasn't changed", () => expect(document.getElementById("msg").innerText).toBe("Loading..."));
test('After a moment it says "Loaded!"', async () => { await new Promise((r) => setTimeout(r, 500)); expect(document.getElementById("msg").innerText).toBe("Loaded!"); });
--- hint
Put `document.getElementById("msg").innerText = "Loaded!";` inside a `setTimeout`.
--- solution
setTimeout(() => {
  document.getElementById("msg").innerText = "Loaded!";
}, 300);
--- html
<p id="msg">Loading...</p>
```

```exercise
--- title
Growing dots
--- case
A loading animation grows dots. Every `100` ms, add one `"."` to the text of `#dots`, and stop when the text is `"..."` (3 dots).
--- steps
1. Every `100` ms, add one `"."` to the text of `#dots`.
2. Stop when the text is `"..."` (3 dots).
--- starter

--- tests
test('The text becomes "..." and stops there', async () => { await new Promise((r) => setTimeout(r, 700)); expect(document.getElementById("dots").innerText).toBe("..."); });
--- hint
Inside the interval: `dots.innerText += ".";` then check `dots.innerText.length === 3`.
--- solution
const dots = document.getElementById("dots");
const id = setInterval(() => {
  dots.innerText += ".";
  if (dots.innerText.length === 3) {
    clearInterval(id);
  }
}, 100);
--- html
<p id="dots"></p>
```

```exercise
--- title
Stopwatch
--- case
Build a stopwatch. When `#start` is clicked, start an interval every `100` ms that adds 1 to `count` and shows it in `#time`. When `#stop` is clicked, stop it. Both buttons need the interval's id, so keep it in a `let` variable outside both handlers.
--- steps
1. When `#start` is clicked, start an interval every `100` ms that adds 1 to `count` and shows it in `#time`.
2. When `#stop` is clicked, stop the interval.
3. Keep the interval's id in a `let` variable outside both handlers.
--- starter
let count = 0;
let id;

--- tests
test("Start, wait, then stop: the time stops changing", async () => { document.getElementById("start").click(); await new Promise((r) => setTimeout(r, 350)); document.getElementById("stop").click(); const shown = Number(document.getElementById("time").innerText); check(shown >= 2, "The time should go up after clicking Start."); await new Promise((r) => setTimeout(r, 300)); expect(Number(document.getElementById("time").innerText)).toBe(shown); });
--- hint
In the start handler: `id = setInterval(...)`. In the stop handler: `clearInterval(id);`
--- solution
let count = 0;
let id;
const time = document.getElementById("time");

document.getElementById("start").addEventListener("click", () => {
  id = setInterval(() => {
    count++;
    time.innerText = count;
  }, 100);
});

document.getElementById("stop").addEventListener("click", () => {
  clearInterval(id);
});
--- html
<h1 id="time">0</h1>
<button id="start">Start</button>
<button id="stop">Stop</button>
```

```exercise
--- title
Challenge: rocket countdown
--- case
Launch a rocket! When `#launch` is clicked, count down on the page from `5` to `1`, changing `#count` every `100` ms. At `0`, show `"🚀 Lift off!"` and stop the interval. While counting, disable the button with `launch.disabled = true;` so nobody launches twice.
--- steps
1. When `#launch` is clicked, count down on the page from `5` to `1`, changing `#count` every `100` ms.
2. When it reaches `0`, show `"🚀 Lift off!"` and stop the interval.
3. Also disable the button while counting: `launch.disabled = true;`.
--- starter

--- tests
test("It counts down and lifts off", async () => { document.getElementById("launch").click(); check(document.getElementById("launch").disabled, "Disable the button when the countdown starts."); await new Promise((r) => setTimeout(r, 250)); const mid = document.getElementById("count").innerText; check(["4", "3", "2"].includes(mid), "The countdown should be on the page, going down."); await new Promise((r) => setTimeout(r, 600)); expect(document.getElementById("count").innerText).toBe("🚀 Lift off!"); });
--- hint
Start with `let n = 5;`. In the interval: `n--;` then show `n`, or the lift-off message when `n === 0`.
--- solution
const launch = document.getElementById("launch");
const count = document.getElementById("count");

launch.addEventListener("click", () => {
  launch.disabled = true;
  let n = 5;
  count.innerText = n;
  const id = setInterval(() => {
    n--;
    if (n === 0) {
      count.innerText = "🚀 Lift off!";
      clearInterval(id);
    } else {
      count.innerText = n;
    }
  }, 100);
});
--- html
<h1 id="count">5</h1>
<button id="launch">Launch</button>
```
