---
number: 7
title: Loops
tagline: Do it again and again!
status: full
minutes: 15
---

A **loop** repeats code. Like a robot running laps: same thing, many times!

## The `while` loop

`while` repeats **as long as** the question is true.

```js run
let count = 1;
while (count <= 3) {
  console.log("Lap " + count);
  count++;
}
```

`count++` adds 1 each lap. Without it, the loop never stops!

```try
--- title
Five jumps
--- steps
1. Type `let jump = 1;`
2. Type `while (jump <= 5) {`
3. Inside, show `"Jump " + jump`, then `jump++;`
4. Close with `}`.
--- starter

--- tests
test("The console shows Jump 1 to Jump 5", () => expect(logged()).toEqual(["Jump 1", "Jump 2", "Jump 3", "Jump 4", "Jump 5"]));
--- hint
Copy the lap example in Learn, but use `jump` and `5`.
--- solution
let jump = 1;
while (jump <= 5) {
  console.log("Jump " + jump);
  jump++;
}
```

```quiz
--- kind
output
--- question
What does this show?
--- code
let n = 1;
while (n <= 2) {
  console.log(n);
  n++;
}
--- right
`1` then `2`
--- wrong
`1`
`2`
```

## The `for` loop

`for` puts the 3 parts on one line:

| Part | Code |
| --- | --- |
| Start | `let i = 1` |
| Keep going while | `i <= 3` |
| Change | `i++` |

```js run
for (let i = 1; i <= 3; i++) {
  console.log("Lap " + i);
}
```

Use semicolons `;` between the parts.

```try
--- title
Count to five
--- steps
1. Type `for (let i = 1; i <= 5; i++) {`
2. Inside, show `i`.
3. Close with `}`.
--- starter

--- tests
test("The console shows 1 to 5", () => expect(logged()).toEqual(["1", "2", "3", "4", "5"]));
test("You used a for loop", () => check(/for\s*\(/.test(source()), "Use for (let i = 1; i <= 5; i++)"));
--- hint
`console.log(i);` goes inside the `{ }`.
--- solution
for (let i = 1; i <= 5; i++) {
  console.log(i);
}
```

```quiz
--- kind
choice
--- question
How many times does this say hi?
--- code
for (let i = 0; i < 3; i++) {
  console.log("hi");
}
--- right
3 times
--- wrong
2 times
4 times
```

## Count down

Use `i--` to count **down**.

```try
--- title
Blast off
--- steps
1. Type `for (let i = 3; i >= 1; i--) {`
2. Inside, show `i`. Close with `}`.
3. After the loop, show `"Go!"`.
--- starter

--- tests
test("The console shows 3, 2, 1, Go!", () => expect(logged()).toEqual(["3", "2", "1", "Go!"]));
--- hint
The `console.log("Go!")` goes **after** the `}`.
--- solution
for (let i = 3; i >= 1; i--) {
  console.log(i);
}
console.log("Go!");
```

```quiz
--- kind
output
--- question
What does this show?
--- code
for (let i = 3; i > 0; i--) {
  console.log(i);
}
--- right
`3` then `2` then `1`
--- wrong
`1` then `2` then `3`
`3` then `2` then `1` then `0`
```

## What you learned

- Loops repeat code.
- `while` keeps going while something is true.
- `for (let i = 1; i <= 5; i++)` counts from 1 to 5.
- Always change the counter, or the loop never ends!

```exercise
--- title
Count to ten
--- case
Count with a loop! Use a `for` loop to show `1` to `10`.
--- steps
1. Use a `for` loop to show `1` to `10`.
--- starter

--- tests
test("The console shows 1 to 10", () => expect(logged()).toEqual(["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"]));
--- hint
`for (let i = 1; i <= 10; i++) { console.log(i); }`
--- solution
for (let i = 1; i <= 10; i++) {
  console.log(i);
}
```

```exercise
--- title
Hooray
--- case
Your team won! Use a loop to show `"Hooray!"` 3 times.
--- steps
1. Use a loop to show `"Hooray!"` 3 times.
--- starter

--- tests
test("The console shows Hooray! three times", () => expect(logged()).toEqual(["Hooray!", "Hooray!", "Hooray!"]));
test("You used a loop", () => check(/for\s*\(|while\s*\(/.test(source()), "Use a loop."));
--- hint
`for (let i = 1; i <= 3; i++) { console.log("Hooray!"); }`
--- solution
for (let i = 1; i <= 3; i++) {
  console.log("Hooray!");
}
```

```exercise
--- title
Fix the loop
--- case
This loop never stops, because `n` never gets bigger. Fix it so it shows `1`, `2`, `3` and stops.
--- steps
1. This loop never stops. Add `n++;` inside it.
--- starter
let n = 1;
while (n <= 3) {
  console.log(n);
}
--- tests
test("The console shows 1, 2, 3", () => expect(logged()).toEqual(["1", "2", "3"]));
--- hint
Put `n++;` under the `console.log`.
--- solution
let n = 1;
while (n <= 3) {
  console.log(n);
  n++;
}
```

```exercise
--- title
Countdown
--- case
Rocket launch! Count down from `5` to `1` with a loop.
--- steps
1. Count down from `5` to `1` with `i--`.
--- starter

--- tests
test("The console shows 5, 4, 3, 2, 1", () => expect(logged()).toEqual(["5", "4", "3", "2", "1"]));
--- hint
`for (let i = 5; i >= 1; i--)`
--- solution
for (let i = 5; i >= 1; i--) {
  console.log(i);
}
```

```exercise
--- title
Times two
--- case
The two times table! Loop `i` from `1` to `4`, and each time show `i * 2`.
--- steps
1. Loop `i` from `1` to `4`.
2. Each time, show `i * 2`.
--- starter

--- tests
test("The console shows 2, 4, 6, 8", () => expect(logged()).toEqual(["2", "4", "6", "8"]));
--- hint
`console.log(i * 2);` inside the loop.
--- solution
for (let i = 1; i <= 4; i++) {
  console.log(i * 2);
}
```

```exercise
--- title
Challenge: stars
--- case
Grow a line of stars! Start `line` as `""` (empty, with `let`). Loop 4 times: each time add a star and show `line`.
--- steps
1. Make `line` with `""` inside, using `let`.
2. Loop 4 times. Each time, do `line += "⭐";` and show `line`.
--- starter

--- tests
test("The stars grow from 1 to 4", () => expect(logged()).toEqual(["⭐", "⭐⭐", "⭐⭐⭐", "⭐⭐⭐⭐"]));
--- hint
`let line = "";` goes before the loop.
--- solution
let line = "";
for (let i = 1; i <= 4; i++) {
  line += "⭐";
  console.log(line);
}
```
