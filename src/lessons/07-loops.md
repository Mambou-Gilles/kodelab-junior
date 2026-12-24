---
number: 7
title: Loops
tagline: Repeat code over and over without rewriting it.
status: full
minutes: 50
---

The card shows a robot running laps around a track. Each lap is the same, so the robot doesn't need new instructions for every lap: it just repeats. That's a **loop**. Loops let you print a times table, count down to a rocket launch, or check every player in a game, with only a few lines of code.

## Why loops?

Imagine printing the numbers 1 to 100. Without a loop you'd write 100 lines of `console.log`. With a loop, it's three lines, and changing 100 to 1000 is one small edit.

A loop has three jobs:

1. **Start** somewhere (count = 1).
2. **Keep going while** something is true (count is 100 or less).
3. **Change** something each time (count goes up by 1), so the loop eventually stops.

```quiz
--- kind
choice
--- question
Why use a loop?
--- right
To repeat code without writing it again and again
--- wrong
To make the code run faster than light
To stop the code from running
--- why
A loop repeats a block of code as many times as you need.
```

```quiz
--- kind
choice
--- question
You want to print the numbers 1 to 100. What's the best way?
--- right
A loop
--- wrong
100 lines of `console.log`
A comment
```

## The `while` loop

A `while` loop repeats its block **as long as** its condition is true. It checks the condition before every lap.

```js run
let count = 1;
while (count <= 3) {
  console.log("Lap " + count);
  count++;
}
console.log("Finished!");
```

This is the card's example. Let's follow it:

| Lap | `count` | `count <= 3`? | Prints |
| --- | --- | --- | --- |
| 1 | 1 | true | Lap 1 |
| 2 | 2 | true | Lap 2 |
| 3 | 3 | true | Lap 3 |
| – | 4 | **false** | (loop ends) |

`count++` adds 1 each time (you met `++` in Topic 4). Without it, `count` would stay 1 forever.

```try
--- title
Five jumps
--- steps
1. Create `jump` with `let`, starting at `1`.
2. Write a `while` loop that runs while `jump` is `5` or less.
3. Inside, print `"Jump " + jump`, then add 1 to `jump`.
--- starter

--- tests
test("The console prints Jump 1 to Jump 5", () => expect(logged()).toEqual(["Jump 1", "Jump 2", "Jump 3", "Jump 4", "Jump 5"]));
test("You used a while loop", () => check(/while\s*\(/.test(source()), "Use while (jump <= 5) { ... }"));
--- hint
Copy the shape of the lap example in Learn, but count to 5.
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
What does this print?
--- code
let n = 1;
while (n <= 3) {
  console.log(n);
  n++;
}
--- right
`1` then `2` then `3`
--- wrong
`1` then `2`
`0` then `1` then `2` then `3`
--- why
It keeps going while n is 3 or less.
```

## The `for` loop

When you know **how many times** to repeat, a `for` loop is neater. It puts all three jobs on one line, separated by semicolons:

```
for (start; keep going while; change) {
  // repeat this
}
```

```js run
for (let i = 1; i <= 3; i++) {
  console.log("Lap " + i);
}
```

| Part | Code | Job |
| --- | --- | --- |
| Start | `let i = 1` | runs once, before the first lap |
| Condition | `i <= 3` | checked before every lap |
| Change | `i++` | runs after every lap |

`i` is short for "index". Programmers use it so often it's almost a tradition, but you can use any name.

```try
--- title
Times table
--- steps
1. Write a `for` loop where `i` goes from `1` to `5`.
2. Each time, print `"3 x " + i + " = " + (3 * i)`.
--- starter

--- tests
test("The console prints the 3 times table up to 3 x 5", () => expect(logged()).toEqual(["3 x 1 = 3", "3 x 2 = 6", "3 x 3 = 9", "3 x 4 = 12", "3 x 5 = 15"]));
test("You used a for loop", () => check(/for\s*\(/.test(source()), "Use for (let i = 1; i <= 5; i++) { ... }"));
--- hint
Put brackets around `3 * i` so it's worked out before it's joined to the text.
--- solution
for (let i = 1; i <= 5; i++) {
  console.log("3 x " + i + " = " + (3 * i));
}
```

```quiz
--- kind
choice
--- question
How many times does this say hi?
--- code
for (let i = 0; i < 4; i++) {
  console.log("hi");
}
--- right
`4`
--- wrong
`3`
`5`
--- why
i is 0, 1, 2 and 3: that is 4 times.
```

## Counting other ways

The change part doesn't have to be `i++`. You can count **down**, or in **steps**:

```js run
for (let i = 5; i >= 1; i--) {
  console.log(i);
}
console.log("Blast off! 🚀");
```

```js run
for (let i = 0; i <= 10; i += 2) {
  console.log(i); // 0, 2, 4, 6, 8, 10
}
```

```try
--- title
Countdown
--- steps
1. Write a `for` loop that counts down from `3` to `1`, printing each number.
2. After the loop, print `"Go!"`.
--- starter

--- tests
test("The console prints 3, 2, 1, Go!", () => expect(logged()).toEqual(["3", "2", "1", "Go!"]));
test("You used i--", () => check(source().includes("--"), "Count down with i--"));
--- hint
`for (let i = 3; i >= 1; i--)`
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
What does this print?
--- code
for (let i = 10; i > 0; i -= 4) {
  console.log(i);
}
--- right
`10` then `6` then `2`
--- wrong
`10` then `6` then `2` then `-2`
`10` then `6`
--- why
It starts at 10 and takes away 4 each time. -2 is not more than 0, so it stops.
```

## Adding things up in a loop

A common pattern: make a variable **before** the loop, and add to it **inside** the loop.

```js run
let total = 0;
for (let i = 1; i <= 4; i++) {
  total += i;
}
console.log(total); // 10, because 1 + 2 + 3 + 4
```

```quiz
--- kind
output
--- question
What does this print?
--- code
let total = 0;
for (let i = 1; i <= 4; i++) {
  total += i;
}
console.log(total);
--- right
`10`
--- wrong
`4`
`5`
--- why
1 + 2 + 3 + 4 = 10.
```

```quiz
--- kind
choice
--- question
Where should `let total = 0;` go?
--- right
Before the loop
--- wrong
Inside the loop
After the loop
--- why
Inside the loop, it would go back to 0 every time.
```

## Loops with decisions

You can put an `if` inside a loop. This is how the famous **FizzBuzz** puzzle works:

```js run
for (let i = 1; i <= 6; i++) {
  if (i % 2 === 0) {
    console.log(i + " is even");
  } else {
    console.log(i + " is odd");
  }
}
```

```quiz
--- kind
output
--- question
What does this print?
--- code
for (let i = 1; i <= 6; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
}
--- right
`2` then `4` then `6`
--- wrong
`1` then `3` then `5`
`6`
--- why
`i % 2 === 0` is true for even numbers.
```

```quiz
--- kind
output
--- question
How many numbers from 1 to 10 does this count?
--- code
let count = 0;
for (let i = 1; i <= 10; i++) {
  if (i > 7) count++;
}
console.log(count);
--- right
`3`
--- wrong
`7`
`4`
```

## `break` and `continue`

| Keyword | Does |
| --- | --- |
| `break` | stops the whole loop right now |
| `continue` | skips the rest of **this** lap and jumps to the next one |

```js run
for (let i = 1; i <= 10; i++) {
  if (i === 4) {
    break; // stop at 4
  }
  console.log(i); // 1, 2, 3
}
```

```js run
for (let i = 1; i <= 5; i++) {
  if (i === 3) {
    continue; // skip 3
  }
  console.log(i); // 1, 2, 4, 5
}
```

```quiz
--- kind
output
--- question
What does this print?
--- code
for (let i = 1; i <= 5; i++) {
  if (i === 3) continue;
  if (i === 5) break;
  console.log(i);
}
--- right
`1` then `2` then `4`
--- wrong
`1` then `2`
`1` then `2` then `4` then `5`
--- why
`continue` skips 3. `break` stops the loop at 5, before it prints.
```

```quiz
--- kind
choice
--- question
What does `break` do?
--- right
Stops the loop completely
--- wrong
Skips to the next round
Restarts the loop from the beginning
```

## Infinite loops

If the condition never becomes false, the loop never stops. That's an **infinite loop**, and it can freeze a web page:

```
let n = 1;
while (n <= 5) {
  console.log(n);
  // oops: no n++, so n is always 1
}
```

This site stops any loop after a million laps, so a mistake can't freeze your page. In other places, it might! Always check that something inside the loop moves it towards the end.

```quiz
--- kind
choice
--- question
Why does this loop never stop?
--- code
let i = 0;
while (i < 5) {
  console.log(i);
}
--- right
`i` never changes, so `i < 5` stays true
--- wrong
`while` loops always run forever
`console.log` stops loops
--- why
Add `i++` inside the loop.
```

```quiz
--- kind
choice
--- question
Which change fixes the loop above?
--- right
Add `i++;` inside the loop
--- wrong
Change `<` to `>`
Remove the `console.log`
```

## Loops inside loops

A loop can sit inside another loop. The inside loop runs **completely** for each lap of the outside loop:

```js run
for (let row = 1; row <= 3; row++) {
  let line = "";
  for (let col = 1; col <= 4; col++) {
    line += "⭐";
  }
  console.log(line);
}
```

```quiz
--- kind
output
--- question
How many stars does this print?
--- code
let stars = 0;
for (let row = 0; row < 3; row++) {
  for (let col = 0; col < 4; col++) {
    stars++;
  }
}
console.log(stars);
--- right
`12`
--- wrong
`7`
`3`
--- why
The inner loop runs 4 times for each of the 3 rows: 3 × 4 = 12.
```

```quiz
--- kind
choice
--- question
In a loop inside a loop, which loop finishes all its rounds first?
--- right
The inner loop, for each round of the outer loop
--- wrong
The outer loop
They take turns one step each
```

## Common mistakes

**1. Forgetting to change the counter.** No `i++` means an infinite loop.

**2. Commas instead of semicolons.** `for (let i = 0, i < 5, i++)` is an error. The three parts are separated by `;`.

**3. Off by one.** `i < 5` stops at 4. `i <= 5` includes 5. Check where you want to stop.

**4. Making the total inside the loop.** `let total = 0;` inside the loop resets it every lap. Make it before the loop.

**5. Wrong direction.** `for (let i = 5; i >= 1; i++)` counts up from 5 and never reaches 1. Counting down needs `i--`.

```quiz
--- kind
choice
--- question
How many times does this run?
--- code
for (let i = 1; i < 5; i++) {
  console.log(i);
}
--- right
`4`
--- wrong
`5`
`6`
--- why
It prints 1, 2, 3, 4. Use `<=` to include 5.
```

## Recap

- Loops repeat code. Each loop needs a start, a condition and a change.
- `while (condition) { }` repeats while the condition is true.
- `for (let i = 1; i <= 5; i++) { }` is perfect when you know how many times.
- Count down with `i--`, or in steps with `i += 2`.
- `break` stops the loop. `continue` skips to the next lap.
- Make sure every loop can end.

```exercise
--- title
Count to ten
--- case
A teacher wants the numbers `1` to `10` printed for a counting game. Use a `for` loop, not ten lines of code.
--- steps
1. Use a `for` loop to print the numbers `1` to `10`.
--- starter

--- tests
test("The console prints 1 to 10", () => expect(logged()).toEqual(["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"]));
test("You used a loop", () => check(/for\s*\(|while\s*\(/.test(source()), "Use a for loop."));
--- hint
`for (let i = 1; i <= 10; i++) { console.log(i); }`
--- solution
for (let i = 1; i <= 10; i++) {
  console.log(i);
}
```

```exercise
--- title
Say it three times
--- case
The team just won! Make the console cheer `"Hip hip hooray!"` exactly three times, using a loop.
--- steps
1. Use a loop to print `"Hip hip hooray!"` exactly three times.
--- starter

--- tests
test("The console prints it three times", () => expect(logged()).toEqual(["Hip hip hooray!", "Hip hip hooray!", "Hip hip hooray!"]));
test("You used a loop", () => check(/for\s*\(|while\s*\(/.test(source()), "Use a loop instead of three console.log lines."));
--- hint
The loop body doesn't have to use `i`.
--- solution
for (let i = 1; i <= 3; i++) {
  console.log("Hip hip hooray!");
}
```

```exercise
--- title
Fix the infinite loop
--- case
This loop never ends, so the site stops it with an error. Something that makes the loop move forward is missing. Fix it so it prints `1`, `2`, `3` and stops.
--- prompt
This loop never ends: the site stops it and shows an error. Something is missing.
--- steps
1. Make it print `1`, `2`, `3` and stop.
--- starter
let n = 1;
while (n <= 3) {
  console.log(n);
}
--- tests
test("The console prints 1, 2, 3", () => expect(logged()).toEqual(["1", "2", "3"]));
--- hint
`n` never changes. Add `n++` inside the loop.
--- solution
let n = 1;
while (n <= 3) {
  console.log(n);
  n++;
}
```

```exercise
--- title
Even numbers
--- case
A robot only steps on even tiles. Print the even numbers from `2` to `12`, counting up with `i += 2`.
--- steps
1. Print the even numbers from `2` to `12`, using `i += 2`.
--- starter

--- tests
test("The console prints 2, 4, 6, 8, 10, 12", () => expect(logged()).toEqual(["2", "4", "6", "8", "10", "12"]));
test("You counted in twos", () => check(source().includes("+= 2"), "Use i += 2 as the change part."));
--- hint
`for (let i = 2; i <= 12; i += 2)`
--- solution
for (let i = 2; i <= 12; i += 2) {
  console.log(i);
}
```

```exercise
--- title
Fix the commas
--- case
The `for` loop in the editor uses the wrong separators between its three parts. Fix it so it prints `0`, `1`, `2`.
--- prompt
This loop has the wrong separators.
--- steps
1. Fix it so it prints `0`, `1`, `2`.
--- starter
for (let i = 0, i < 3, i++) {
  console.log(i);
}
--- tests
test("The console prints 0, 1, 2", () => expect(logged()).toEqual(["0", "1", "2"]));
--- hint
The three parts of a `for` loop are separated by semicolons `;`.
--- solution
for (let i = 0; i < 3; i++) {
  console.log(i);
}
```

```exercise
--- title
Add them up
--- case
A savings challenge: you save 1 coin on day 1, 2 on day 2, and so on up to day 10. Use a `total` that starts at `0` and a loop that adds every number from `1` to `10`, then print `total` after the loop. It should be `55`.
--- steps
1. Create `total` starting at `0`.
2. Use a loop to add every number from `1` to `10` to `total`.
3. After the loop, print `total`. It should be `55`.
--- starter

--- tests
test("total is 55", () => expect(total).toBe(55));
test("The console prints 55 once", () => expect(logged()).toEqual(["55"]));
--- hint
Make `total` before the loop with `let`, and use `total += i;` inside it. Print after the loop.
--- solution
let total = 0;
for (let i = 1; i <= 10; i++) {
  total += i;
}
console.log(total);
```

```exercise
--- title
Stop at the treasure
--- case
A treasure hunter digs in spots `1` to `10`. At each spot, print `"Digging " + i`. At spot `6` they find it: print `"Treasure!"` and stop digging straight away with `break`.
--- steps
1. Loop `i` from `1` to `10`.
2. If `i` is `6`, print `"Treasure!"` and `break`.
3. Otherwise print `"Digging " + i`.
--- starter

--- tests
test("It digs 5 times, then finds the treasure", () => expect(logged()).toEqual(["Digging 1", "Digging 2", "Digging 3", "Digging 4", "Digging 5", "Treasure!"]));
test("You used break", () => check(source().includes("break"), "Stop the loop with break."));
--- hint
Inside the loop: `if (i === 6) { console.log("Treasure!"); break; }`
--- solution
for (let i = 1; i <= 10; i++) {
  if (i === 6) {
    console.log("Treasure!");
    break;
  }
  console.log("Digging " + i);
}
```

```exercise
--- title
Skip the unlucky number
--- case
The hotel has no room 13. Print the room numbers from `10` to `15`, using `continue` to skip `13`.
--- steps
1. Loop `i` from `10` to `15` and print each number.
2. Use `continue` to skip `13`.
--- starter

--- tests
test("The console prints 10, 11, 12, 14, 15", () => expect(logged()).toEqual(["10", "11", "12", "14", "15"]));
test("You used continue", () => check(source().includes("continue"), "Skip 13 with continue."));
--- hint
`if (i === 13) { continue; }` before the `console.log`.
--- solution
for (let i = 10; i <= 15; i++) {
  if (i === 13) {
    continue;
  }
  console.log(i);
}
```

```exercise
--- title
FizzBuzz
--- case
Play FizzBuzz for the numbers `1` to `15`: a number that divides by both 3 and 5 says `"FizzBuzz"`, one that divides by 3 says `"Fizz"`, one that divides by 5 says `"Buzz"`, and every other number just says itself.
--- steps
1. Loop `i` from `1` to `15`.
2. If `i` divides by both 3 and 5, print `"FizzBuzz"`.
3. Else if it divides by 3, print `"Fizz"`. Else if it divides by 5, print `"Buzz"`.
4. Otherwise print the number.
--- starter

--- tests
test("The console prints the FizzBuzz pattern from 1 to 15", () => expect(logged()).toEqual(["1", "2", "Fizz", "4", "Buzz", "Fizz", "7", "8", "Fizz", "Buzz", "11", "Fizz", "13", "14", "FizzBuzz"]));
--- hint
"Divides by 3" means `i % 3 === 0`. Check the FizzBuzz case first!
--- solution
for (let i = 1; i <= 15; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log("FizzBuzz");
  } else if (i % 3 === 0) {
    console.log("Fizz");
  } else if (i % 5 === 0) {
    console.log("Buzz");
  } else {
    console.log(i);
  }
}
```

```exercise
--- title
Challenge: star triangle
--- case
Draw a star staircase in the console: `*`, then `**`, then `***`, then `****`, each row printed by one `console.log`. Use two loops, one inside the other.
--- steps
1. Use two loops, one inside the other, to print this triangle:
2. `*` then `**` then `***` then `****`
3. Each row is one `console.log`.
--- starter

--- tests
test("The console prints a triangle of 4 rows", () => expect(logged()).toEqual(["*", "**", "***", "****"]));
test("You used a loop inside a loop", () => check((source().match(/for\s*\(/g) || []).length >= 2, "Use one for loop inside another."));
--- hint
The outside loop counts rows 1 to 4. The inside loop adds `"*"` to `line` as many times as the row number: `col <= row`.
--- solution
for (let row = 1; row <= 4; row++) {
  let line = "";
  for (let col = 1; col <= row; col++) {
    line += "*";
  }
  console.log(line);
}
```
